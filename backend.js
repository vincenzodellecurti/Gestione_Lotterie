// Livello dati dell'app. Espone la stessa API "records.*" usata da app.js, con due motori:
//  - Firebase (Firestore + Authentication): dati condivisi e aggiornati in tempo reale per tutti.
//  - Locale (localStorage): usato finché firebase-config.js non è compilato.
import { firebaseConfig, adminEmail, localPasswordSha256 } from "./firebase-config.js";

const FIREBASE_VERSION = "10.14.1";
const PRIVATE_COLLECTIONS = ["lotteria_possessori"]; // visibili solo all'admin
const PUBLIC_COLLECTIONS = ["lotteria_tabelloni", "lotteria_ruote", "lotteria_impostazioni"];
const READY_TIMEOUT_MS = 8000;

const useFirebase = Boolean(firebaseConfig?.apiKey) && !String(firebaseConfig.apiKey).startsWith("INSERISCI");
const dataListeners = new Set();
const adminListeners = new Set();
const notifyData = () => dataListeners.forEach((cb) => { try { cb(); } catch {} });
const notifyAdmin = (v) => adminListeners.forEach((cb) => { try { cb(v); } catch {} });

const CONN_ERROR = "Connessione non riuscita. Controlla la connessione e riprova.";
function friendlyError(err) {
  const code = err?.code || "";
  const msg = err instanceof Error ? err.message : String(err);
  if (code === "permission-denied") return new Error("Operazione non consentita: accedi di nuovo a Gestione.");
  if (code === "unavailable" || /network|offline|failed to fetch/i.test(msg)) return new Error(CONN_ERROR);
  return err instanceof Error ? err : new Error(msg);
}

/* ---------------------------------------------------------------- Motore Firebase */
async function createFirebaseDriver() {
  const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
  const [appMod, authMod, fsMod] = await Promise.all([
    import(`${base}/firebase-app.js`),
    import(`${base}/firebase-auth.js`),
    import(`${base}/firebase-firestore.js`),
  ]);
  const app = appMod.initializeApp(firebaseConfig);
  const auth = authMod.getAuth(app);
  await authMod.setPersistence(auth, authMod.browserSessionPersistence); // la sessione admin finisce con la scheda
  const db = fsMod.getFirestore(app);

  const cache = {};
  const ready = {};
  const unsub = {};
  let admin = false;

  function listen(col) {
    if (unsub[col]) return;
    cache[col] = new Map();
    let resolve, reject;
    ready[col] = new Promise((res, rej) => { resolve = res; reject = rej; });
    ready[col].catch(() => {});
    unsub[col] = fsMod.onSnapshot(
      fsMod.collection(db, col),
      (snap) => {
        cache[col] = new Map(snap.docs.map((d) => [d.id, { id: d.id, value: d.data().value }]));
        resolve();
        // Le scritture locali sono già riflesse dall'interfaccia: si notifica solo a dato confermato dal server.
        if (!snap.metadata.hasPendingWrites) notifyData();
      },
      (err) => { reject(err); },
    );
  }
  function unlisten(col) {
    if (unsub[col]) { unsub[col](); delete unsub[col]; }
    delete cache[col]; delete ready[col];
  }

  PUBLIC_COLLECTIONS.forEach(listen);
  authMod.onAuthStateChanged(auth, (user) => {
    const was = admin;
    admin = Boolean(user);
    if (admin) PRIVATE_COLLECTIONS.forEach(listen); else PRIVATE_COLLECTIONS.forEach(unlisten);
    if (was !== admin) notifyAdmin(admin);
    notifyData();
  });

  const withTimeout = (p) => Promise.race([
    p,
    new Promise((_, rej) => setTimeout(() => rej(new Error(CONN_ERROR)), READY_TIMEOUT_MS)),
  ]);

  return {
    async list(col) {
      if (PRIVATE_COLLECTIONS.includes(col) && !admin) return [];
      if (!ready[col]) listen(col);
      await withTimeout(ready[col]);
      return [...cache[col].values()];
    },
    async create(col, value, key) {
      if (key) {
        await fsMod.setDoc(fsMod.doc(db, col, key), { value }); // chiave fissa = niente duplicati
        return { id: key, value };
      }
      const ref = await fsMod.addDoc(fsMod.collection(db, col), { value });
      return { id: ref.id, value };
    },
    async replace(col, id, value) {
      await fsMod.setDoc(fsMod.doc(db, col, id), { value });
      return { id, value };
    },
    async remove(col, id) {
      await fsMod.deleteDoc(fsMod.doc(db, col, id));
    },
    async login(password) {
      try {
        await authMod.signInWithEmailAndPassword(auth, adminEmail, password);
      } catch (err) {
        const c = err?.code || "";
        if (c === "auth/too-many-requests") throw new Error("Troppi tentativi. Riprova tra qualche minuto.");
        if (c === "auth/network-request-failed") throw new Error(CONN_ERROR);
        if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(c)) throw new Error("Password errata.");
        throw new Error("Accesso non riuscito. Riprova.");
      }
    },
    async logout() { await authMod.signOut(auth); },
    isAdmin: () => admin,
  };
}

/* ---------------------------------------------------------------- Motore locale */
function createLocalDriver() {
  const KEY = (c) => `lotteria:${c}`;
  const SESSION_KEY = "lotteria:admin";
  const read = (c) => { try { return JSON.parse(localStorage.getItem(KEY(c)) || "{}"); } catch { return {}; } };
  const write = (c, o) => { localStorage.setItem(KEY(c), JSON.stringify(o)); notifyData(); };
  let admin = (() => { try { return sessionStorage.getItem(SESSION_KEY) === "1"; } catch { return false; } })();
  window.addEventListener("storage", (e) => { if (e.key && e.key.startsWith("lotteria:")) notifyData(); }); // altre schede

  const sha256 = async (s) => {
    if (!crypto?.subtle) throw new Error("Il browser non supporta la verifica password (serve HTTPS).");
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  };
  return {
    async list(col) {
      if (PRIVATE_COLLECTIONS.includes(col) && !admin) return [];
      return Object.entries(read(col)).map(([id, value]) => ({ id, value }));
    },
    async create(col, value, key) {
      const o = read(col);
      const id = key || `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
      o[id] = value; write(col, o);
      return { id, value };
    },
    async replace(col, id, value) { const o = read(col); o[id] = value; write(col, o); return { id, value }; },
    async remove(col, id) { const o = read(col); delete o[id]; write(col, o); },
    async login(password) {
      if ((await sha256(password)) !== localPasswordSha256) throw new Error("Password errata.");
      admin = true;
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
      notifyAdmin(true);
    },
    async logout() {
      admin = false;
      try { sessionStorage.removeItem(SESSION_KEY); } catch {}
      notifyAdmin(false); notifyData();
    },
    isAdmin: () => admin,
  };
}

/* ---------------------------------------------------------------- API pubblica */
let driverPromise = null;
let driver = null;
const getDriver = () => {
  if (!driverPromise) {
    driverPromise = (useFirebase ? createFirebaseDriver() : Promise.resolve(createLocalDriver()))
      .then((d) => (driver = d))
      .catch((err) => { driverPromise = null; throw friendlyError(err); });
  }
  return driverPromise;
};
getDriver().catch(() => {}); // avvio anticipato

export const isLocalMode = !useFirebase;
export const subscribe = (cb) => { dataListeners.add(cb); return () => dataListeners.delete(cb); };
export const onAdminChange = (cb) => { adminListeners.add(cb); return () => adminListeners.delete(cb); };
export const isAdmin = () => Boolean(driver?.isAdmin());
export const adminLogin = async (password) => { const d = await getDriver(); await d.login(password); };
export const adminLogout = async () => { try { (await getDriver()).logout(); } catch {} };

// Stessa interfaccia del vecchio backend: M("records.list" | "records.create" | "records.replace" | "records.delete", args)
export async function M(action, args) {
  const d = await getDriver();
  try {
    switch (action) {
      case "records.list": return { records: await d.list(args.collection) };
      case "records.create": return await d.create(args.collection, args.value, args.idempotency_key);
      case "records.replace": return await d.replace(args.collection, args.id, args.value);
      case "records.delete": return await d.remove(args.collection, args.id);
      default: throw new Error(`Azione sconosciuta: ${action}`);
    }
  } catch (err) {
    throw friendlyError(err);
  }
}
