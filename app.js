// Lotteria di Natale - Club Napoli Marcianise
// Sorgente dell'app (React, senza build). I dati passano da backend.js (Firebase o modalità locale).
import * as x from "react";
import { jsx as y, jsxs as X } from "react/jsx-runtime";
import { createRoot } from "react-dom/client";
import { M, subscribe, adminLogin, adminLogout, isAdmin, onAdminChange } from "./backend.js";

var zn = (e, n) => `${e}:${n}`,
  bn = {
    title: "lotteria di natale",
    club: "CLUB NAPOLI MARCIANISE",
    date: "2026-12-19",
    time: "20:00",
    price1: 5,
    price3: 10,
    extra: "Al Club oppure su WhatsApp",
  },
  z0 = {
    title: bn.title,
    club: bn.club,
    date: bn.date,
    time: bn.time,
    price1: "5",
    price3: "10",
    extra: bn.extra,
  },
  L0 = {
    napoli: [
      13, 14, 31, 33, 34, 35, 36, 37, 38, 40, 41, 42, 43, 44, 49, 50, 51, 52, 53, 54, 59, 64, 68, 72, 73, 75,
      77, 79, 83, 84, 86,
    ],
    roma: [
      2, 9, 28, 33, 34, 35, 37, 38, 39, 40, 41, 42, 43, 44, 48, 49, 51, 52, 53, 54, 56, 57, 58, 59, 60, 61,
      62, 68, 70, 71, 72, 73, 75, 76, 77, 78, 84, 86, 87, 88, 89,
    ],
    nazionale: [
      12, 20, 21, 32, 33, 34, 35, 36, 40, 41, 42, 43, 44, 46, 48, 50, 51, 54, 57, 58, 61, 62, 63, 64, 65, 66,
      68, 70, 72, 73, 74, 75, 76, 77, 79, 80, 84, 85, 86, 88, 89,
    ],
  },
  V0 = [
    {
      id: "napoli",
      label: "RUOTA DI NAPOLI",
      short: "NAPOLI",
      gradient: "linear-gradient(160deg,#E9A900 0%,#C67F00 48%,#8A5A00 100%)",
      board: "rgba(58,32,0,.68)",
      accent: "#FFD84D",
    },
    {
      id: "roma",
      label: "RUOTA DI ROMA",
      short: "ROMA",
      gradient: "linear-gradient(155deg,#7B2FF7 0%,#FF4D8D 52%,#FF7A18 100%)",
      board: "rgba(46,8,80,.66)",
      accent: "#FF9EC6",
    },
    {
      id: "nazionale",
      label: "RUOTA NAZIONALE",
      short: "NAZIONALE",
      gradient: "linear-gradient(155deg,#A80000 0%,#5A1A1A 42%,#006400 100%)",
      board: "rgba(32,38,20,.68)",
      accent: "#FFD84D",
    },
  ],
  wA = [
    {
      name: "Oro",
      gradient: "linear-gradient(155deg,#E9A900 0%,#C67F00 55%,#8A5A00 100%)",
      board: "rgba(58,32,0,.68)",
      accent: "#FFD84D",
    },
    {
      name: "Viola-Rosa",
      gradient: "linear-gradient(155deg,#7B2FF7 0%,#FF4D8D 55%,#FF7A18 100%)",
      board: "rgba(46,8,80,.66)",
      accent: "#FF9EC6",
    },
    {
      name: "Rosso-Verde",
      gradient: "linear-gradient(155deg,#A80000 0%,#5A1A1A 42%,#006400 100%)",
      board: "rgba(32,38,20,.68)",
      accent: "#FFD84D",
    },
    {
      name: "Blu",
      gradient: "linear-gradient(155deg,#0B3D91 0%,#0A2A66 55%,#071F4D 100%)",
      board: "rgba(5,22,55,.68)",
      accent: "#FFD84D",
    },
    {
      name: "Verde",
      gradient: "linear-gradient(155deg,#0E7A3D 0%,#006400 55%,#013A00 100%)",
      board: "rgba(0,52,18,.68)",
      accent: "#FFD84D",
    },
    {
      name: "Rosso",
      gradient: "linear-gradient(155deg,#D10000 0%,#A80000 55%,#5A0000 100%)",
      board: "rgba(70,0,0,.68)",
      accent: "#FFD84D",
    },
  ],
  RA = Array.from({ length: 90 }, (e, n) => n + 1);
function W0(e) {
  return e.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
function Xf(e) {
  let n = e.split("-");
  if (n.length === 3 && n[0].length === 4) return `${n[2]}/${n[1]}/${n[0]}`;
  return e;
}
function U0(e, n) {
  return e.length === n.length && e.every((t, r) => t === n[r]);
}
function tl(e) {
  return Array.from(new Set(e.filter((n) => Number.isInteger(n) && n >= 1 && n <= 90))).sort((n, t) => n - t);
}
function q0(e) {
  return e
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30);
}
function ki() {
  let [e, n] = x.useState(V0),
    [t, r] = x.useState(L0),
    [l, A] = x.useState({}),
    [u, o] = x.useState({}),
    [i, s] = x.useState(!1),
    [d, m] = x.useState("napoli"),
    [v, V] = x.useState(!1),
    [W, q] = x.useState(""),
    [H, c] = x.useState(!1),
    [a, f] = x.useState(null),
    [k, N] = x.useState(""),
    [j, T] = x.useState([]),
    [J, Q] = x.useState(null),
    [R, $e] = x.useState(!0),
    [rl, hi] = x.useState(""),
    [Ue, Ln] = x.useState(!1),
    [ll, Z] = x.useState(""),
    [Al, zi] = x.useState(""),
    [CA, Li] = x.useState(""),
    [ul, Vi] = x.useState(0),
    [GA, pt] = x.useState(null),
    [on, EA] = x.useState(null),
    [Vn, ol] = x.useState({}),
    [Wi, il] = x.useState({}),
    [Ui, al] = x.useState(""),
    [qi, cl] = x.useState(""),
    [Ni, sl] = x.useState(""),
    [Xi, Wn] = x.useState(""),
    [FA, fl] = x.useState(!1),
    [Ti, xf] = x.useState(""),
    [Pi, dt] = x.useState(null),
    [MA, pl] = x.useState(""),
    [E, xi] = x.useState(bn),
    [ji, gi] = x.useState(null),
    [ve, an] = x.useState(z0),
    [Oi, Ji] = x.useState(!1),
    vt = x.useRef(t);
  vt.current = t;
  let yt = x.useRef(e);
  yt.current = e;
  let Qt = x.useRef(l);
  Qt.current = l;
  let dl = x.useRef(u);
  dl.current = u;
  let _t = x.useRef(i);
  _t.current = i;
  let HA = x.useRef(Vn);
  HA.current = Vn;
  let $t = x.useRef(Wi);
  $t.current = Wi;
  let YA = x.useRef(E);
  YA.current = E;
  let IA = x.useRef(ji);
  IA.current = ji;
  let Ki = x.useRef(!1),
    cn = x.useCallback(async (p = !1) => {
      try {
        let z = await M("records.list", { collection: "lotteria_tabelloni" }),
          h = await M("records.list", { collection: "lotteria_ruote" }),
          P = await M("records.list", { collection: "lotteria_possessori" }),
          L = await M("records.list", { collection: "lotteria_impostazioni" }),
          O = z?.records ?? [],
          G = h?.records ?? [],
          Je = P?.records ?? [],
          oe = L?.records ?? [],
          _ = { ...vt.current },
          w = { ...Qt.current },
          K = null;
        for (let I of O) {
          let g = typeof I.value?.wheel === "string" ? I.value.wheel : "";
          if (g && Array.isArray(I.value?.available)) {
            ((_[g] = tl(I.value.available)), (w[g] = I.id));
            let Me = typeof I.value?.updatedAt === "string" ? I.value.updatedAt : I.updated_at;
            if (Me) {
              let b = new Date(Me);
              if (!Number.isNaN(b.getTime()) && (!K || b > K)) K = b;
            }
          }
        }
        let Ke = yt.current,
          en = { ...dl.current },
          qn = _t.current;
        if (G.length > 0) {
          let I = [],
            g = {};
          for (let Me of G) {
            let b = Me.value;
            if (
              typeof b?.wheel === "string" &&
              typeof b?.label === "string" &&
              typeof b?.short === "string" &&
              typeof b?.gradient === "string" &&
              typeof b?.board === "string"
            )
              (I.push({
                id: b.wheel,
                label: b.label,
                short: b.short,
                gradient: b.gradient,
                board: b.board,
                accent: typeof b?.accent === "string" ? b.accent : "#FFD84D",
              }),
                (g[b.wheel] = Me.id));
          }
          if (I.length > 0) ((Ke = I), (en = g), (qn = !0));
        }
        let nr = {},
          Dn = {};
        for (let I of Je) {
          let g = I.value,
            Me = typeof g?.ruota === "string" ? g.ruota : typeof g?.wheel === "string" ? g.wheel : "",
            b =
              typeof g?.numero === "number"
                ? g.numero
                : typeof g?.number === "number"
                  ? g.number
                  : Number(g?.numero ?? g?.number),
            tr = typeof g?.nome === "string" ? g.nome : typeof g?.firstName === "string" ? g.firstName : "",
            rr =
              typeof g?.cognome === "string" ? g.cognome : typeof g?.lastName === "string" ? g.lastName : "",
            lr = typeof g?.nota === "string" ? g.nota : typeof g?.note === "string" ? g.note : "";
          if (Me && Number.isInteger(b) && b >= 1 && b <= 90 && tr && rr) {
            let St = zn(Me, b);
            ((nr[St] = { firstName: tr, lastName: rr, note: lr }), (Dn[St] = I.id));
            let vl = typeof g?.updatedAt === "string" ? g.updatedAt : I.updated_at;
            if (vl) {
              let kt = new Date(vl);
              if (!Number.isNaN(kt.getTime()) && (!K || kt > K)) K = kt;
            }
          }
        }
        let bA = YA.current,
          Ci = IA.current;
        if (oe.length > 0) {
          let I = oe[0],
            g = I.value,
            Me = typeof g?.titolo === "string" ? g.titolo : typeof g?.title === "string" ? g.title : "",
            b = typeof g?.club === "string" ? g.club : "",
            tr = typeof g?.data === "string" ? g.data : typeof g?.date === "string" ? g.date : "",
            rr = typeof g?.ora === "string" ? g.ora : typeof g?.time === "string" ? g.time : "",
            lr = Number(g?.prezzo1 ?? g?.price1),
            St = Number(g?.prezzo3 ?? g?.price3),
            vl = typeof g?.infoExtra === "string" ? g.infoExtra : typeof g?.extra === "string" ? g.extra : "";
          if (Me && b) {
            ((bA = {
              title: Me,
              club: b,
              date: /^\d{4}-\d{2}-\d{2}$/.test(tr) ? tr : bn.date,
              time: /^\d{2}:\d{2}$/.test(rr) ? rr : bn.time,
              price1: Number.isFinite(lr) && lr > 0 ? lr : 0,
              price3: Number.isFinite(St) && St > 0 ? St : 0,
              extra: vl,
            }),
              (Ci = I.id));
            let kt = typeof g?.updatedAt === "string" ? g.updatedAt : I.updated_at;
            if (kt) {
              let DA = new Date(kt);
              if (!Number.isNaN(DA.getTime()) && (!K || DA > K)) K = DA;
            }
          }
        }
        let Gf = JSON.stringify(Ke) !== JSON.stringify(yt.current),
          Ef =
            Object.keys(_).some((I) => !U0(_[I] || [], vt.current[I] || [])) ||
            Object.keys(vt.current).some((I) => !(I in _)),
          Ff = JSON.stringify(nr) !== JSON.stringify(HA.current),
          Mf = JSON.stringify(bA) !== JSON.stringify(YA.current);
        if ((r(_), A(w), n(Ke), o(en), s(qn), ol(nr), il(Dn), xi(bA), gi(Ci), K)) Q(K);
        if (p && Ki.current && (Gf || Ef || Ff || Mf)) zi("Tabellone aggiornato");
        if (!p) {
          if ((hi(""), !K)) Q(new Date());
        }
      } catch (z) {
        if (!p)
          hi(
            "Aggiornamenti non raggiungibili in questo momento. I numeri mostrati sono gli ultimi caricati.",
          );
        throw z;
      } finally {
        if (!p) $e(!1);
        Ki.current = !0;
      }
    }, []);
  (x.useEffect(() => {
    cn(!1).catch(() => {});
  }, [cn]),
    x.useEffect(() => {
      // Aggiornamenti in tempo reale: il backend avvisa a ogni modifica remota.
      const stop = subscribe(() => {
        cn(!0).catch(() => {});
      });
      // Rete di sicurezza: ricarica comunque ogni 30 secondi.
      const p = window.setInterval(() => {
        cn(!0).catch(() => {});
      }, 30000);
      return () => {
        stop();
        window.clearInterval(p);
      };
    }, [cn]),
    x.useEffect(() => {
      // Se la sessione admin scade o viene chiusa, esci dalla modalità Gestione.
      return onAdminChange((isAdmin) => {
        if (!isAdmin) V(!1);
      });
    }, []),
    x.useEffect(() => {
      if (!Al) return;
      let p = window.setTimeout(() => zi(""), 3200);
      return () => window.clearTimeout(p);
    }, [Al]),
    x.useEffect(() => {
      if (!v) return;
      an({
        title: E.title,
        club: E.club,
        date: E.date,
        time: E.time,
        price1: E.price1 > 0 ? String(E.price1) : "",
        price3: E.price3 > 0 ? String(E.price3) : "",
        extra: E.extra,
      });
    }, [v]),
    x.useEffect(() => {
      if (!ll) return;
      let p = window.setTimeout(() => Z(""), 5000);
      return () => window.clearTimeout(p);
    }, [ll]));
  let [loginOpen, setLoginOpen] = x.useState(!1),
    [loginPw, setLoginPw] = x.useState(""),
    [loginErr, setLoginErr] = x.useState(""),
    [loginBusy, setLoginBusy] = x.useState(!1);
  function toggleGestione() {
    if (v) {
      V(!1);
      adminLogout();
      return;
    }
    if (isAdmin()) {
      V(!0);
      return;
    }
    (setLoginPw(""), setLoginErr(""), setLoginOpen(!0));
  }
  async function submitLogin(p) {
    p.preventDefault();
    if (loginBusy) return;
    if (!loginPw) {
      setLoginErr("Inserisci la password.");
      return;
    }
    setLoginBusy(!0);
    setLoginErr("");
    try {
      await adminLogin(loginPw);
      (setLoginOpen(!1), setLoginPw(""), V(!0));
    } catch (z) {
      setLoginErr(z instanceof Error ? z.message : "Accesso non riuscito.");
    } finally {
      setLoginBusy(!1);
    }
  }
  let er = x.useCallback(async (p, z) => {
    Ln(!0);
    try {
      let h = { wheel: p, available: tl(z), updatedAt: new Date().toISOString() },
        P = Qt.current[p],
        L = null;
      if (P)
        try {
          L = await M("records.replace", { collection: "lotteria_tabelloni", id: P, value: h });
        } catch (O) {
          let G = O instanceof Error ? O.message : String(O);
          if (!/not found|non trovato|no record|404/i.test(G)) throw O;
          L = await M("records.create", {
            collection: "lotteria_tabelloni",
            value: h,
            idempotency_key: `lotteria-${p}-initial`,
          });
        }
      else
        try {
          L = await M("records.create", {
            collection: "lotteria_tabelloni",
            value: h,
            idempotency_key: `lotteria-${p}-initial`,
          });
        } catch (O) {
          let G = O instanceof Error ? O.message : String(O);
          if (!/idempotency key reused/i.test(G)) throw O;
          let oe = ((await M("records.list", { collection: "lotteria_tabelloni" }))?.records ?? []).find(
            (_) => _.value?.wheel === p,
          );
          if (!oe) throw O;
          L = await M("records.replace", { collection: "lotteria_tabelloni", id: oe.id, value: h });
        }
      if (L) A((O) => ({ ...O, [p]: L.id }));
      return (r((O) => ({ ...O, [p]: tl(z) })), Q(new Date()), !0);
    } catch (h) {
      return (Z(h instanceof Error ? h.message : "Salvataggio non riuscito. Riprova."), !1);
    } finally {
      Ln(!1);
    }
  }, []);
  function Zi(p, z) {
    let h = HA.current[zn(p, z)];
    (al(h?.firstName || ""), cl(h?.lastName || ""), sl(h?.note || ""), Wn(""), f({ wheel: p, number: z }));
  }
  async function jf() {
    if (!a) return;
    let p = Ui.trim(),
      z = qi.trim(),
      h = Ni.trim();
    if (!p || !z) {
      Wn("Inserisci nome e cognome.");
      return;
    }
    if (p.length > 50 || z.length > 50) {
      Wn("Nome e cognome devono avere al massimo 50 caratteri.");
      return;
    }
    if (h.length > 200) {
      Wn("La nota deve avere al massimo 200 caratteri.");
      return;
    }
    (Wn(""), fl(!0));
    try {
      let { wheel: P, number: L } = a,
        O = zn(P, L),
        G = { ruota: P, numero: L, nome: p, cognome: z, nota: h, stato: "venduto" },
        Je = `possessore-${P}-${L}`,
        oe = $t.current[O],
        _ = null;
      if (oe)
        try {
          _ = await M("records.replace", { collection: "lotteria_possessori", id: oe, value: G });
        } catch (K) {
          let Ke = K instanceof Error ? K.message : String(K);
          if (!/not found|non trovato|no record|404/i.test(Ke)) throw K;
          _ = await M("records.create", { collection: "lotteria_possessori", value: G, idempotency_key: Je });
        }
      else
        try {
          _ = await M("records.create", { collection: "lotteria_possessori", value: G, idempotency_key: Je });
        } catch (K) {
          let Ke = K instanceof Error ? K.message : String(K);
          if (!/idempotency key reused/i.test(Ke)) throw K;
          let qn = ((await M("records.list", { collection: "lotteria_possessori" }))?.records ?? []).find(
            (nr) => {
              let Dn = nr.value;
              return (Dn?.ruota === P && Dn?.numero === L) || (Dn?.wheel === P && Dn?.number === L);
            },
          );
          if (!qn) throw K;
          _ = await M("records.replace", { collection: "lotteria_possessori", id: qn.id, value: G });
        }
      if (_) il((K) => ({ ...K, [O]: _.id }));
      ol((K) => ({ ...K, [O]: { firstName: p, lastName: z, note: h } }));
      let w = vt.current[P] || [];
      if (w.includes(L)) {
        let K = w.filter((en) => en !== L);
        if (
          (T((en) => [...en.slice(-19), { wheel: P, prev: w }]),
          r((en) => ({ ...en, [P]: K })),
          !(await er(P, K)))
        ) {
          Wn("Possessore salvato, ma il numero non è stato segnato come venduto. Riprova tra poco.");
          return;
        }
      }
      (Q(new Date()), Z("Possessore salvato"));
    } catch (P) {
      Wn(
        P instanceof Error
          ? P.message
          : "Salvataggio del possessore non riuscito. Controlla la connessione e riprova.",
      );
    } finally {
      fl(!1);
    }
  }
  async function gf() {
    if (!a) return;
    let p = zn(a.wheel, a.number),
      z = $t.current[p];
    if (!z) {
      (al(""), cl(""), sl(""));
      return;
    }
    fl(!0);
    try {
      (await M("records.delete", { collection: "lotteria_possessori", id: z }),
        ol((P) => {
          let L = { ...P };
          return (delete L[p], L);
        }),
        il((P) => {
          let L = { ...P };
          return (delete L[p], L);
        }),
        al(""),
        cl(""),
        sl(""));
      let h = vt.current[a.wheel] || [];
      if (!h.includes(a.number))
        (T((P) => [...P.slice(-19), { wheel: a.wheel, prev: h }]), await er(a.wheel, tl([...h, a.number])));
      Z(`Possessore del numero ${a.number} rimosso. Il numero è di nuovo disponibile.`);
    } catch (h) {
      Wn(h instanceof Error ? h.message : "Rimozione non riuscita.");
    } finally {
      fl(!1);
    }
  }
  async function Of() {
    let p = ve.title.trim(),
      z = ve.club.trim(),
      h = ve.date.trim(),
      P = ve.time.trim(),
      L = ve.extra.trim();
    if (!p) {
      Z("Inserisci il nome della lotteria.");
      return;
    }
    if (p.length > 60) {
      Z("Il nome della lotteria deve avere al massimo 60 caratteri.");
      return;
    }
    if (!z) {
      Z("Inserisci il nome del club.");
      return;
    }
    if (z.length > 60) {
      Z("Il nome del club deve avere al massimo 60 caratteri.");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(h)) {
      Z("Inserisci una data di estrazione valida.");
      return;
    }
    if (!/^\d{2}:\d{2}$/.test(P)) {
      Z("Inserisci un'ora di estrazione valida.");
      return;
    }
    if (L.length > 120) {
      Z("Il testo info extra deve avere al massimo 120 caratteri.");
      return;
    }
    let O = ve.price1.trim() === "" ? 0 : Number(ve.price1),
      G = ve.price3.trim() === "" ? 0 : Number(ve.price3);
    if (!Number.isFinite(O) || O < 0 || !Number.isFinite(G) || G < 0) {
      Z("Inserisci prezzi validi, maggiori o uguali a zero.");
      return;
    }
    let Je = { title: p, club: z, date: h, time: P, price1: O, price3: G, extra: L },
      oe = {
        titolo: p,
        club: z,
        data: h,
        ora: P,
        prezzo1: O,
        prezzo3: G,
        infoExtra: L,
        updatedAt: new Date().toISOString(),
      };
    (Ji(!0), Z(""));
    try {
      let _ = IA.current,
        w = null;
      if (_)
        try {
          w = await M("records.replace", { collection: "lotteria_impostazioni", id: _, value: oe });
        } catch (K) {
          let Ke = K instanceof Error ? K.message : String(K);
          if (!/not found|non trovato|no record|404/i.test(Ke)) throw K;
          w = await M("records.create", {
            collection: "lotteria_impostazioni",
            value: oe,
            idempotency_key: "lotteria-impostazioni",
          });
        }
      else
        try {
          w = await M("records.create", {
            collection: "lotteria_impostazioni",
            value: oe,
            idempotency_key: "lotteria-impostazioni",
          });
        } catch (K) {
          let Ke = K instanceof Error ? K.message : String(K);
          if (!/idempotency key reused/i.test(Ke)) throw K;
          let qn = ((await M("records.list", { collection: "lotteria_impostazioni" }))?.records ?? [])[0];
          if (!qn) throw K;
          w = await M("records.replace", { collection: "lotteria_impostazioni", id: qn.id, value: oe });
        }
      if (w) gi(w.id);
      (xi(Je),
        an({
          title: p,
          club: z,
          date: h,
          time: P,
          price1: O > 0 ? String(O) : "",
          price3: G > 0 ? String(G) : "",
          extra: L,
        }),
        Q(new Date()),
        Z("Impostazioni salvate"));
    } catch (_) {
      Z(_ instanceof Error ? _.message : "Salvataggio delle impostazioni non riuscito. Riprova.");
    } finally {
      Ji(!1);
    }
  }
  async function Jf() {
    let p = tl(
      k
        .split(/[\s,;]+/)
        .map((L) => Number(L))
        .filter((L) => Number.isFinite(L)),
    );
    if (!p.length) {
      Z("Inserisci almeno un numero da 1 a 90.");
      return;
    }
    let z = t[d] || [],
      h = z.filter((L) => !p.includes(L));
    if ((T((L) => [...L.slice(-19), { wheel: d, prev: z }]), await er(d, h)))
      (Z(`${p.length} numeri segnati venduti.`), N(""));
  }
  async function Kf() {
    let p = t[d] || [];
    if ((T((h) => [...h.slice(-19), { wheel: d, prev: p }]), await er(d, RA))) {
      for (let [h, P] of Object.entries($t.current))
        if (h.startsWith(`${d}:`))
          try {
            await M("records.delete", { collection: "lotteria_possessori", id: P });
          } catch {}
      (ol((h) => {
        let P = { ...h };
        for (let L of Object.keys(P)) if (L.startsWith(`${d}:`)) delete P[L];
        return P;
      }),
        il((h) => {
          let P = { ...h };
          for (let L of Object.keys(P)) if (L.startsWith(`${d}:`)) delete P[L];
          return P;
        }),
        Z("Tutti i 90 numeri sono di nuovo disponibili."));
    }
  }
  async function Zf() {
    let p = j[j.length - 1];
    if (!p) {
      Z("Non c’è nessuna modifica da annullare.");
      return;
    }
    if (await er(p.wheel, p.prev)) (T((h) => h.slice(0, -1)), Z("Ultima modifica annullata."));
  }
  async function wf() {
    let p = CA.trim();
    if (!p) {
      Z("Inserisci il nome della nuova ruota.");
      return;
    }
    if (p.length > 30) {
      Z("Il nome deve avere al massimo 30 caratteri.");
      return;
    }
    let z = q0(p);
    if (!z) {
      Z("Inserisci un nome valido per la nuova ruota.");
      return;
    }
    if (e.some((w) => w.id === z)) {
      Z(`Esiste già un tabellone per “${p}”.`);
      return;
    }
    let h = wA[ul] || wA[0],
      P = {
        id: z,
        label: `RUOTA DI ${p.toUpperCase()}`,
        short: p.toUpperCase(),
        gradient: h.gradient,
        board: h.board,
        accent: h.accent,
      },
      L = [];
    if (!_t.current)
      for (let w of yt.current)
        L.push({
          collection: "lotteria_ruote",
          value: {
            wheel: w.id,
            label: w.label,
            short: w.short,
            gradient: w.gradient,
            board: w.board,
            accent: w.accent,
          },
          idempotency_key: `ruota-def-${w.id}`,
        });
    if (
      (L.push({
        collection: "lotteria_ruote",
        value: {
          wheel: P.id,
          label: P.label,
          short: P.short,
          gradient: P.gradient,
          board: P.board,
          accent: P.accent,
        },
        idempotency_key: `ruota-def-${P.id}`,
      }),
      !Qt.current[z])
    )
      L.push({
        collection: "lotteria_tabelloni",
        value: { wheel: z, available: RA, updatedAt: new Date().toISOString() },
        idempotency_key: `lotteria-${z}-initial`,
      });
    let O = async (w) => {
        await M("records.create", {
          collection: w.collection,
          value: w.value,
          idempotency_key: w.idempotency_key,
        });
      },
      G = async () => {
        await cn(!0);
      };
    (Ln(!0), EA(null), Z(""));
    let Je = 0,
      oe = null;
    try {
      for (let w of L) (await O(w), (Je += 1));
    } catch (w) {
      oe = w instanceof Error ? w.message : String(w);
    }
    let _ = null;
    try {
      await G();
    } catch (w) {
      _ = w instanceof Error ? w.message : String(w);
    }
    if ((EA({ saved: Je, remaining: L.length - Je, error: oe, reloadError: _ }), Ln(!1), !oe && !_))
      (Z(`Tabellone “${P.label}” aggiunto con 90 numeri disponibili.`), Li(""), m(z));
    else if (oe) Z(`Salvataggio parziale: salvati ${Je} di ${L.length}. ${oe}`);
  }
  async function Rf() {
    let p = Pi;
    if (!p) return;
    let z = e.find((O) => O.id === p);
    if (!z) {
      dt(null);
      return;
    }
    let h = MA.trim();
    if (!h) {
      Z("Inserisci il nuovo nome della ruota.");
      return;
    }
    if (h.length > 30) {
      Z("Il nome deve avere al massimo 30 caratteri.");
      return;
    }
    let P = h.toUpperCase();
    if (e.some((O) => O.id !== p && O.short.toUpperCase() === P)) {
      Z(`Esiste già un tabellone con il nome “${h}”.`);
      return;
    }
    let L = { ...z, label: `RUOTA DI ${P}`, short: P };
    (Ln(!0), Z(""));
    try {
      if (!_t.current)
        for (let O of yt.current) {
          let G = O.id === p ? L : O;
          await M("records.create", {
            collection: "lotteria_ruote",
            value: {
              wheel: G.id,
              label: G.label,
              short: G.short,
              gradient: G.gradient,
              board: G.board,
              accent: G.accent,
            },
            idempotency_key: `ruota-def-${G.id}`,
          });
        }
      else {
        let O = dl.current[p],
          G = {
            wheel: L.id,
            label: L.label,
            short: L.short,
            gradient: L.gradient,
            board: L.board,
            accent: L.accent,
          };
        if (O) await M("records.replace", { collection: "lotteria_ruote", id: O, value: G });
        else
          await M("records.create", {
            collection: "lotteria_ruote",
            value: G,
            idempotency_key: `ruota-def-${L.id}`,
          });
      }
      (await cn(!0), Z(`Ruota rinominata in “${L.label}”.`), dt(null), pl(""));
    } catch (O) {
      Z(O instanceof Error ? O.message : "Rinomina non riuscita. Riprova.");
      try {
        await cn(!0);
      } catch {}
    } finally {
      Ln(!1);
    }
  }
  async function Cf() {
    let p = GA;
    if (!p) return;
    let z = e.find((h) => h.id === p);
    if (!z) {
      pt(null);
      return;
    }
    if (e.length <= 1) {
      (Z("Deve restare almeno un tabellone."), pt(null));
      return;
    }
    (Ln(!0), EA(null), Z(""));
    try {
      if (!_t.current)
        for (let L of e.filter((O) => O.id !== p))
          await M("records.create", {
            collection: "lotteria_ruote",
            value: {
              wheel: L.id,
              label: L.label,
              short: L.short,
              gradient: L.gradient,
              board: L.board,
              accent: L.accent,
            },
            idempotency_key: `ruota-def-${L.id}`,
          });
      else {
        let L = dl.current[p];
        if (L) await M("records.delete", { collection: "lotteria_ruote", id: L });
      }
      let h = Qt.current[p];
      if (h) await M("records.delete", { collection: "lotteria_tabelloni", id: h });
      for (let [L, O] of Object.entries($t.current))
        if (L.startsWith(`${p}:`))
          try {
            await M("records.delete", { collection: "lotteria_possessori", id: O });
          } catch {}
      await cn(!0);
      let P = yt.current.filter((L) => L.id !== p);
      if ((Z(`Tabellone “${z.label}” eliminato.`), pt(null), d === p && P.length)) m(P[0].id);
      (T((L) => L.filter((O) => O.wheel !== p)),
        f((L) => (L && L.wheel === p ? null : L)),
        dt((L) => (L === p ? null : L)));
    } catch (h) {
      Z(h instanceof Error ? h.message : "Eliminazione non riuscita. Riprova.");
      try {
        await cn(!0);
      } catch {}
    } finally {
      Ln(!1);
    }
  }
  let mt = Number(W),
    wi = e.find((p) => p.id === d) || e[0],
    N0 = new Set(t[d] || []),
    Un = Ti.trim().toLowerCase(),
    Ri = x.useMemo(() => {
      return RA.filter((p) => Vn[zn(d, p)]).filter((p) => {
        if (!Un) return !0;
        let z = Vn[zn(d, p)];
        return (
          String(p).includes(Un) ||
          `${z.firstName} ${z.lastName}`.toLowerCase().includes(Un) ||
          z.firstName.toLowerCase().includes(Un) ||
          z.lastName.toLowerCase().includes(Un) ||
          (z.note || "").toLowerCase().includes(Un)
        );
      });
    }, [Vn, d, Un]);
  return X("div", {
    "data-safe-area-inset-root": !0,
    style: { boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" },
    className: "min-h-screen bg-[var(--surface)] overflow-x-clip",
    children: [
      y("header", {
        "data-safe-area-sticky-top": !0,
        style: { top: "var(--safe-area-inset-top)" },
        className: "sticky z-30 border-b-4 border-[var(--gold)] bg-[#071f4d] text-white shadow-lg",
        children: X("div", {
          className: "mx-auto max-w-6xl px-3 py-3 sm:px-6",
          children: [
            X("div", {
              className: "flex items-start justify-between gap-3",
              children: [
                X("div", {
                  className: "min-w-0",
                  children: [
                    y("p", {
                      className:
                        "text-[11px] sm:text-xs font-black tracking-[0.22em] text-[#FFD84D] [overflow-wrap:anywhere]",
                      children: E.club,
                    }),
                    y("h1", {
                      className:
                        "font-display mt-1 text-[clamp(2rem,8vw,3.6rem)] leading-[0.9] font-black italic [overflow-wrap:anywhere]",
                      children: E.title,
                    }),
                  ],
                }),
                y("img", {
                  src: "./logo.jpg",
                  alt: "Logo Club Napoli Marcianise",
                  className:
                    "shrink-0 h-[64px] w-[64px] sm:h-[82px] sm:w-[82px] rounded-full border-2 border-white object-cover shadow-md",
                }),
              ],
            }),
            X("div", {
              className: "mt-3 flex flex-wrap items-center gap-2",
              children: [
                y("button", {
                  type: "button",
                  onClick: toggleGestione,
                  className: `rounded-full px-4 py-2 text-sm font-extrabold shadow ${v ? "bg-[#FFD84D] text-[#071f4d]" : "bg-white text-[#071f4d]"}`,
                  children: v ? "Esci da Gestione" : "Gestione",
                }),
                X("span", {
                  className:
                    "inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-bold",
                  children: [
                    y("span", { className: "live-dot h-2.5 w-2.5 rounded-full bg-emerald-400" }),
                    "LIVE • Aggiornato alle ",
                    J ? W0(J) : "--:--:--",
                  ],
                }),
                y("span", { className: "text-xs font-bold text-white/85", children: "Verifica in diretta" }),
              ],
            }),
          ],
        }),
      }),
      X("main", {
        className: "mx-auto max-w-6xl px-3 pb-10 sm:px-5",
        children: [
          v &&
            X("div", {
              className:
                "mt-4 rounded-2xl border-2 border-[#8a5a00] bg-[#FFD84D] px-4 py-3 text-[#3a2500] shadow",
              children: [
                y("p", {
                  className: "font-black",
                  children:
                    "Modalità Gestione attiva — tocca un numero per gestire disponibilità e possessore",
                }),
                y("p", {
                  className: "mt-1 text-sm",
                  children: "Le modifiche sono salvate e visibili a chiunque apra la pagina.",
                }),
              ],
            }),
          rl &&
            y("p", {
              role: "status",
              className: "mt-3 rounded-xl bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-900",
              children: rl,
            }),
          ll &&
            y("p", {
              role: "status",
              className: "mt-3 rounded-xl bg-emerald-100 px-3 py-2 text-sm font-bold text-emerald-900",
              children: ll,
            }),
          on &&
            (on.error || on.reloadError) &&
            X("p", {
              role: "status",
              className: "mt-3 rounded-xl bg-red-100 px-3 py-2 text-sm font-bold text-red-900",
              children: [
                "Salvati ",
                on.saved,
                " • Da salvare: ",
                on.remaining,
                on.error ? ` • Errore: ${on.error}` : "",
                on.reloadError ? ` • Ricarica: ${on.reloadError}` : "",
              ],
            }),
          R &&
            y("p", {
              className: "mt-4 text-sm font-semibold text-[var(--muted)]",
              children: "Caricamento tabelloni…",
            }),
          y("nav", {
            "aria-label": "Ruote",
            className: "mt-4 flex flex-wrap gap-2 sm:gap-3",
            children: e.map((p) =>
              X(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    (m(p.id), q(""), f(null));
                  },
                  "aria-pressed": d === p.id,
                  className: `min-w-[110px] flex-1 rounded-2xl px-2 py-3 text-center font-black shadow-sm transition sm:px-4 ${d === p.id ? "bg-[#071f4d] text-white ring-4 ring-[#FFD84D]" : "bg-white text-[#071f4d] border border-slate-200"}`,
                  children: [
                    y("span", {
                      className: "block truncate text-[13px] sm:text-lg [overflow-wrap:anywhere]",
                      children: p.short,
                    }),
                    X("span", {
                      className: `mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] sm:text-xs ${d === p.id ? "bg-[#FFD84D] text-[#071f4d]" : "bg-[#071f4d] text-white"}`,
                      children: [(t[p.id] || []).length, " disponibili"],
                    }),
                  ],
                },
                p.id,
              ),
            ),
          }),
          e.map((p) => {
            let z = new Set(t[p.id] || []);
            return y(
              "section",
              {
                "aria-label": p.label,
                className: d === p.id ? "block" : "hidden",
                style: { background: p.gradient },
                children: X("div", {
                  className: "mt-4 overflow-hidden rounded-[28px] p-3 shadow-xl sm:p-6 relative",
                  children: [
                    X("div", {
                      "aria-hidden": "true",
                      className: "pointer-events-none absolute inset-0 overflow-hidden opacity-30",
                      children: [
                        y("span", {
                          className: "snow absolute left-[8%] top-[10%] text-2xl text-white",
                          children: "❄",
                        }),
                        y("span", {
                          className: "snow absolute right-[10%] top-[22%] text-xl text-yellow-100",
                          children: "★",
                        }),
                        y("span", {
                          className: "snow absolute left-[18%] bottom-[8%] text-lg text-white",
                          children: "❄",
                        }),
                        y("span", {
                          className: "snow absolute right-[22%] bottom-[14%] text-2xl text-white",
                          children: "❄",
                        }),
                        y("span", {
                          className: "snow absolute left-[45%] top-[5%] text-base text-yellow-100",
                          children: "★",
                        }),
                      ],
                    }),
                    y("h2", {
                      className:
                        "font-display relative text-center text-[clamp(1.65rem,7vw,3rem)] leading-none font-black italic text-white drop-shadow-[0_3px_0_rgba(0,0,0,.25)] [overflow-wrap:anywhere]",
                      children: p.label,
                    }),
                    y("div", {
                      className: "relative mt-4 rounded-[24px] border-[3px] border-white/80 p-3 sm:p-5",
                      style: { background: p.board },
                      children: y("div", {
                        className: "grid grid-cols-10 gap-1.5 sm:gap-2.5",
                        children: RA.map((h) => {
                          let P = z.has(h);
                          if (H && !P)
                            return y("div", { "aria-hidden": "true", className: "aspect-square" }, h);
                          let L = W.trim() !== "" && mt === h,
                            O = Boolean(Vn[zn(p.id, h)]);
                          return y(
                            "button",
                            {
                              type: "button",
                              onClick: () => Zi(p.id, h),
                              disabled: Ue && v,
                              "aria-label": `Numero ${h} - ${P ? "Disponibile" : "Venduto"}${O ? " - Con possessore" : ""}`,
                              className: `number-btn relative aspect-square min-w-0 rounded-full text-[clamp(0.85rem,3.4vw,1.55rem)] leading-none flex items-center justify-center ${P ? "available-num" : "sold-num"} ${L ? "search-hit" : ""}`,
                              children: y("span", { className: "leading-none", children: h }),
                            },
                            h,
                          );
                        }),
                      }),
                    }),
                    X("div", {
                      className: "relative mt-4 text-center text-white",
                      children: [
                        X("p", {
                          className: "font-display text-[clamp(1.5rem,6vw,2.5rem)] font-black leading-tight",
                          children: [(t[p.id] || []).length, " numeri ancora disponibili"],
                        }),
                        X("p", {
                          className: "mt-1 text-sm sm:text-base font-bold [overflow-wrap:anywhere]",
                          children: [Xf(E.date), " • Estrazione ore ", E.time],
                        }),
                        (E.price1 > 0 || E.price3 > 0) &&
                          X("p", {
                            className: "mt-1 text-sm sm:text-base font-bold",
                            children: [
                              E.price1 > 0 && `${E.price1} € per 1 biglietto`,
                              E.price1 > 0 && E.price3 > 0 && " • ",
                              E.price3 > 0 && `${E.price3} € per 3 biglietti`,
                            ],
                          }),
                        E.extra &&
                          y("p", {
                            className: "mt-1 text-sm sm:text-base font-bold [overflow-wrap:anywhere]",
                            children: E.extra,
                          }),
                      ],
                    }),
                    X("div", {
                      className: "relative mt-5 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center",
                      children: [
                        y("label", {
                          className: "sr-only",
                          htmlFor: `search-${p.id}`,
                          children: "Cerca numero",
                        }),
                        y("input", {
                          id: `search-${p.id}`,
                          value: d === p.id ? W : "",
                          onChange: (h) => {
                            (m(p.id), q(h.target.value));
                          },
                          inputMode: "numeric",
                          placeholder: "Cerca numero...",
                          className:
                            "w-full rounded-full border-2 border-white/70 bg-white px-4 py-3 text-base font-bold text-[#071f4d] outline-none placeholder:text-slate-500 focus:ring-4 focus:ring-[#FFD84D]",
                        }),
                        X("button", {
                          type: "button",
                          onClick: () => {
                            (m(p.id), c((h) => !h));
                          },
                          "aria-pressed": H,
                          className: `rounded-full px-4 py-3 text-sm font-extrabold shadow ${H ? "bg-[#FFD84D] text-[#071f4d]" : "bg-white text-[#071f4d]"}`,
                          children: ["Mostra solo disponibili ", H ? "• ON" : "• OFF"],
                        }),
                      ],
                    }),
                    d === p.id &&
                      W.trim() !== "" &&
                      y("p", {
                        className: "relative mt-2 text-center text-sm font-bold text-white",
                        children:
                          Number.isInteger(mt) && mt >= 1 && mt <= 90
                            ? `Numero ${mt}: ${z.has(mt) ? "Disponibile" : "Venduto"}`
                            : "Inserisci un numero da 1 a 90.",
                      }),
                  ],
                }),
              },
              p.id,
            );
          }),
          v &&
            X("section", {
              "aria-label": "Strumenti di gestione",
              className: "mt-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6",
              children: [
                X("div", {
                  className: "rounded-2xl border-2 border-[#071f4d] p-4 sm:p-5",
                  children: [
                    y("h2", {
                      className: "text-xl font-black text-[#071f4d]",
                      children: "Impostazioni estrazione",
                    }),
                    y("p", {
                      className: "mt-1 text-sm text-slate-600",
                      children: "Le modifiche sono salvate e visibili a chiunque apra la pagina.",
                    }),
                    X("div", {
                      className: "mt-4 grid gap-4 sm:grid-cols-2",
                      children: [
                        X("div", {
                          children: [
                            y("label", {
                              className: "block text-sm font-bold",
                              htmlFor: "settings-title",
                              children: "Nome lotteria / Titolo",
                            }),
                            y("input", {
                              id: "settings-title",
                              value: ve.title,
                              onChange: (p) => an((z) => ({ ...z, title: p.target.value })),
                              maxLength: 60,
                              className:
                                "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                            }),
                          ],
                        }),
                        X("div", {
                          children: [
                            y("label", {
                              className: "block text-sm font-bold",
                              htmlFor: "settings-club",
                              children: "Nome club",
                            }),
                            y("input", {
                              id: "settings-club",
                              value: ve.club,
                              onChange: (p) => an((z) => ({ ...z, club: p.target.value })),
                              maxLength: 60,
                              className:
                                "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                            }),
                          ],
                        }),
                        X("div", {
                          children: [
                            y("label", {
                              className: "block text-sm font-bold",
                              htmlFor: "settings-date",
                              children: "Data estrazione",
                            }),
                            y("input", {
                              id: "settings-date",
                              type: "date",
                              value: ve.date,
                              onChange: (p) => an((z) => ({ ...z, date: p.target.value })),
                              className:
                                "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                            }),
                          ],
                        }),
                        X("div", {
                          children: [
                            y("label", {
                              className: "block text-sm font-bold",
                              htmlFor: "settings-time",
                              children: "Ora estrazione",
                            }),
                            y("input", {
                              id: "settings-time",
                              type: "time",
                              value: ve.time,
                              onChange: (p) => an((z) => ({ ...z, time: p.target.value })),
                              className:
                                "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                            }),
                          ],
                        }),
                        X("div", {
                          children: [
                            y("label", {
                              className: "block text-sm font-bold",
                              htmlFor: "settings-price1",
                              children: "Prezzo 1 biglietto",
                            }),
                            X("div", {
                              className: "relative mt-1",
                              children: [
                                y("input", {
                                  id: "settings-price1",
                                  type: "number",
                                  inputMode: "decimal",
                                  min: "0",
                                  step: "0.01",
                                  value: ve.price1,
                                  onChange: (p) => an((z) => ({ ...z, price1: p.target.value })),
                                  placeholder: "5",
                                  className:
                                    "w-full rounded-xl border-2 border-slate-200 px-3 py-3 pr-10 font-semibold outline-none focus:border-[#071f4d]",
                                }),
                                y("span", {
                                  "aria-hidden": "true",
                                  className:
                                    "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-extrabold text-slate-500",
                                  children: "€",
                                }),
                              ],
                            }),
                          ],
                        }),
                        X("div", {
                          children: [
                            y("label", {
                              className: "block text-sm font-bold",
                              htmlFor: "settings-price3",
                              children: "Prezzo 3 biglietti",
                            }),
                            X("div", {
                              className: "relative mt-1",
                              children: [
                                y("input", {
                                  id: "settings-price3",
                                  type: "number",
                                  inputMode: "decimal",
                                  min: "0",
                                  step: "0.01",
                                  value: ve.price3,
                                  onChange: (p) => an((z) => ({ ...z, price3: p.target.value })),
                                  placeholder: "10",
                                  className:
                                    "mt-0 w-full rounded-xl border-2 border-slate-200 px-3 py-3 pr-10 font-semibold outline-none focus:border-[#071f4d]",
                                }),
                                y("span", {
                                  "aria-hidden": "true",
                                  className:
                                    "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-extrabold text-slate-500",
                                  children: "€",
                                }),
                              ],
                            }),
                          ],
                        }),
                        X("div", {
                          className: "sm:col-span-2",
                          children: [
                            y("label", {
                              className: "block text-sm font-bold",
                              htmlFor: "settings-extra",
                              children: "Testo info extra",
                            }),
                            y("input", {
                              id: "settings-extra",
                              value: ve.extra,
                              onChange: (p) => an((z) => ({ ...z, extra: p.target.value })),
                              maxLength: 120,
                              placeholder: "Facoltativo",
                              className:
                                "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                            }),
                          ],
                        }),
                      ],
                    }),
                    y("button", {
                      type: "button",
                      onClick: Of,
                      disabled: Oi || Ue,
                      className:
                        "mt-4 rounded-xl bg-[#071f4d] px-5 py-3 font-extrabold text-white disabled:opacity-50",
                      children: Oi ? "Salvataggio…" : "Salva impostazioni",
                    }),
                  ],
                }),
                X("h2", {
                  className: "mt-6 text-xl font-black text-[#071f4d] [overflow-wrap:anywhere]",
                  children: ["Strumenti di gestione — ", wi?.label],
                }),
                y("p", {
                  className: "mt-1 text-sm text-slate-600",
                  children: "Segna venduti in blocco: incolla i numeri separati da virgola o spazio.",
                }),
                y("label", {
                  className: "mt-4 block text-sm font-bold",
                  htmlFor: "bulk",
                  children: "Segna venduti in blocco",
                }),
                X("div", {
                  className: "mt-1 flex flex-col gap-2 sm:flex-row",
                  children: [
                    y("input", {
                      id: "bulk",
                      value: k,
                      onChange: (p) => N(p.target.value),
                      placeholder: "Es. 13, 14, 31",
                      className:
                        "w-full flex-1 rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                    }),
                    y("button", {
                      type: "button",
                      onClick: Jf,
                      disabled: Ue,
                      className:
                        "rounded-xl bg-[#071f4d] px-5 py-3 font-extrabold text-white disabled:opacity-50",
                      children: "Applica",
                    }),
                  ],
                }),
                X("div", {
                  className: "mt-3 flex flex-wrap gap-2",
                  children: [
                    y("button", {
                      type: "button",
                      onClick: Kf,
                      disabled: Ue,
                      className:
                        "rounded-full border-2 border-[#071f4d] px-4 py-2.5 font-extrabold text-[#071f4d] disabled:opacity-50",
                      children: "Ripristina tutti disponibili",
                    }),
                    y("button", {
                      type: "button",
                      onClick: Zf,
                      disabled: Ue || j.length === 0,
                      className:
                        "rounded-full bg-[#FFD84D] px-4 py-2.5 font-extrabold text-[#071f4d] disabled:opacity-50",
                      children: "Annulla ultima modifica",
                    }),
                  ],
                }),
                Ue &&
                  y("p", {
                    className: "mt-3 text-sm font-bold text-slate-600",
                    children: "Salvataggio in corso…",
                  }),
                X("div", {
                  className: "mt-8 border-t border-slate-200 pt-5",
                  children: [
                    y("h3", { className: "text-lg font-black text-[#071f4d]", children: "Gestione Ruote" }),
                    y("p", {
                      className: "mt-1 text-sm text-slate-600",
                      children:
                        "Aggiungi, rinomina o elimina un tabellone. La nuova ruota parte con tutti i 90 numeri disponibili.",
                    }),
                    y("label", {
                      className: "mt-4 block text-sm font-bold",
                      htmlFor: "new-wheel",
                      children: "Nome ruota",
                    }),
                    X("div", {
                      className: "mt-1 grid gap-2 sm:grid-cols-[1fr_180px_auto]",
                      children: [
                        y("input", {
                          id: "new-wheel",
                          value: CA,
                          onChange: (p) => Li(p.target.value),
                          placeholder: "Es. Bari",
                          maxLength: 30,
                          className:
                            "w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                        }),
                        y("label", { className: "sr-only", htmlFor: "new-preset", children: "Tema colore" }),
                        y("select", {
                          id: "new-preset",
                          value: ul,
                          onChange: (p) => Vi(Number(p.target.value)),
                          className:
                            "w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                          children: wA.map((p, z) => y("option", { value: z, children: p.name }, p.name)),
                        }),
                        y("button", {
                          type: "button",
                          onClick: wf,
                          disabled: Ue || !CA.trim(),
                          className:
                            "rounded-xl bg-emerald-700 px-5 py-3 font-extrabold text-white disabled:opacity-50",
                          children: "Aggiungi nuova ruota",
                        }),
                      ],
                    }),
                    y("div", {
                      className: "mt-3 flex flex-wrap gap-2",
                      "aria-label": "Anteprima tema colore",
                      children: wA.map((p, z) =>
                        y(
                          "button",
                          {
                            type: "button",
                            onClick: () => Vi(z),
                            "aria-pressed": ul === z,
                            className: `h-9 w-9 rounded-full border-2 ${ul === z ? "border-[#071f4d] ring-2 ring-[#FFD84D]" : "border-white shadow"}`,
                            style: { background: p.gradient },
                            title: p.name,
                            "aria-label": `Tema ${p.name}`,
                          },
                          p.name,
                        ),
                      ),
                    }),
                    y("ul", {
                      className: "mt-5 space-y-2",
                      children: e.map((p) =>
                        X(
                          "li",
                          {
                            className: "rounded-2xl border border-slate-200 px-3 py-2.5",
                            children: [
                              X("div", {
                                className: "flex flex-wrap items-center justify-between gap-2",
                                children: [
                                  X("div", {
                                    className: "min-w-0",
                                    children: [
                                      y("p", {
                                        className: "font-extrabold text-[#071f4d] [overflow-wrap:anywhere]",
                                        children: p.label,
                                      }),
                                      X("p", {
                                        className: "text-sm text-slate-600",
                                        children: [(t[p.id] || []).length, " numeri disponibili"],
                                      }),
                                    ],
                                  }),
                                  X("div", {
                                    className: "flex flex-wrap gap-2",
                                    children: [
                                      y("button", {
                                        type: "button",
                                        onClick: () => {
                                          (dt(p.id),
                                            pl(p.short.charAt(0) + p.short.slice(1).toLowerCase()),
                                            pt(null));
                                        },
                                        disabled: Ue,
                                        className:
                                          "rounded-full border-2 border-[#071f4d] px-4 py-2 text-sm font-extrabold text-[#071f4d] disabled:opacity-50",
                                        children: "Rinomina ruota",
                                      }),
                                      y("button", {
                                        type: "button",
                                        onClick: () => {
                                          (pt(p.id), dt(null));
                                        },
                                        disabled: Ue || e.length <= 1,
                                        className:
                                          "rounded-full bg-red-700 px-4 py-2 text-sm font-extrabold text-white disabled:opacity-40",
                                        children: "Elimina ruota",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              Pi === p.id &&
                                X("div", {
                                  className: "mt-3 rounded-xl bg-slate-50 p-3",
                                  children: [
                                    y("label", {
                                      className: "block text-sm font-bold",
                                      htmlFor: `rename-${p.id}`,
                                      children: "Nuovo nome ruota",
                                    }),
                                    X("div", {
                                      className: "mt-1 flex flex-col gap-2 sm:flex-row",
                                      children: [
                                        y("input", {
                                          id: `rename-${p.id}`,
                                          value: MA,
                                          onChange: (z) => pl(z.target.value),
                                          maxLength: 30,
                                          className:
                                            "w-full flex-1 rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 font-semibold outline-none focus:border-[#071f4d]",
                                        }),
                                        y("button", {
                                          type: "button",
                                          onClick: Rf,
                                          disabled: Ue || !MA.trim(),
                                          className:
                                            "rounded-xl bg-[#071f4d] px-4 py-2.5 font-extrabold text-white disabled:opacity-50",
                                          children: "Salva nome",
                                        }),
                                        y("button", {
                                          type: "button",
                                          onClick: () => {
                                            (dt(null), pl(""));
                                          },
                                          disabled: Ue,
                                          className:
                                            "rounded-xl border-2 border-slate-300 bg-white px-4 py-2.5 font-extrabold text-slate-800",
                                          children: "Annulla",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                            ],
                          },
                          p.id,
                        ),
                      ),
                    }),
                    GA &&
                      X("div", {
                        className: "mt-3 rounded-2xl border-2 border-red-200 bg-red-50 p-4",
                        role: "alert",
                        children: [
                          y("p", {
                            className: "font-black text-red-900 [overflow-wrap:anywhere]",
                            children: "Sei sicuro? Verranno eliminati anche i possessori di questa ruota",
                          }),
                          X("p", {
                            className: "mt-1 text-sm font-semibold text-red-800",
                            children: [
                              "Tabellone: “",
                              e.find((p) => p.id === GA)?.label,
                              "”. I numeri salvati per questa ruota saranno rimossi.",
                            ],
                          }),
                          X("div", {
                            className: "mt-3 flex flex-wrap gap-2",
                            children: [
                              y("button", {
                                type: "button",
                                onClick: Cf,
                                disabled: Ue,
                                className:
                                  "rounded-full bg-red-700 px-4 py-2.5 font-extrabold text-white disabled:opacity-50",
                                children: "Elimina definitivamente",
                              }),
                              y("button", {
                                type: "button",
                                onClick: () => pt(null),
                                disabled: Ue,
                                className:
                                  "rounded-full border-2 border-slate-300 bg-white px-4 py-2.5 font-extrabold text-slate-800",
                                children: "Annulla",
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
                X("div", {
                  className: "mt-8 border-t border-slate-200 pt-5",
                  children: [
                    X("h3", {
                      className: "text-lg font-black text-[#071f4d]",
                      children: ["Possessori — ", wi?.label],
                    }),
                    y("p", {
                      className: "mt-1 text-sm text-slate-600",
                      children: "Cerca per nome, cognome o numero.",
                    }),
                    y("label", {
                      className: "sr-only",
                      htmlFor: "holder-search",
                      children: "Cerca possessori",
                    }),
                    y("input", {
                      id: "holder-search",
                      value: Ti,
                      onChange: (p) => xf(p.target.value),
                      placeholder: "Cerca per nome, cognome o numero…",
                      className:
                        "mt-3 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                    }),
                    Ri.length === 0
                      ? y("p", {
                          className: "mt-3 text-sm font-semibold text-slate-600",
                          children: Un
                            ? "Nessun possessore trovato."
                            : "Nessun possessore registrato per questa ruota.",
                        })
                      : y("ul", {
                          className: "mt-3 space-y-2",
                          children: Ri.map((p) => {
                            let z = Vn[zn(d, p)];
                            return X(
                              "li",
                              {
                                className:
                                  "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 px-3 py-2.5",
                                children: [
                                  X("div", {
                                    className: "min-w-0",
                                    children: [
                                      X("p", {
                                        className: "font-extrabold text-[#071f4d]",
                                        children: [
                                          "Numero ",
                                          p,
                                          " — ",
                                          X("span", {
                                            className: "[overflow-wrap:anywhere]",
                                            children: [z.firstName, " ", z.lastName],
                                          }),
                                        ],
                                      }),
                                      z.note &&
                                        X("p", {
                                          className: "text-sm text-slate-600 [overflow-wrap:anywhere]",
                                          children: ["Nota: ", z.note],
                                        }),
                                    ],
                                  }),
                                  y("button", {
                                    type: "button",
                                    onClick: () => Zi(d, p),
                                    className:
                                      "rounded-full border-2 border-[#071f4d] px-4 py-2 text-sm font-extrabold text-[#071f4d]",
                                    children: "Apri scheda",
                                  }),
                                ],
                              },
                              p,
                            );
                          }),
                        }),
                  ],
                }),
              ],
            }),
          !v &&
            y("p", {
              className: "mt-5 text-center text-sm font-semibold text-slate-600",
              children: "Tocca un numero per vedere se è disponibile.",
            }),
          y("footer", {
            className: "mt-8 border-t border-slate-200 pt-4 text-center text-xs font-semibold text-slate-600",
            children: X("span", {
              className: "[overflow-wrap:anywhere]",
              children: [E.club, " • ", E.title, " • Estrazione ", Xf(E.date), " ore ", E.time],
            }),
          }),
        ],
      }),
      a &&
        (() => {
          let p = (t[a.wheel] || []).includes(a.number),
            z = Vn[zn(a.wheel, a.number)];
          return y("div", {
            className:
              "fixed inset-0 z-50 overflow-y-auto bg-black/60 pt-[max(1rem,var(--safe-area-inset-top))] pb-6",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": `Numero ${a.number} - Ruota ${e.find((h) => h.id === a.wheel)?.label || ""}`,
            onClick: () => f(null),
            children: y("div", {
              className: "min-h-full flex items-center justify-center px-4",
              children: X("div", {
                className: "pop-in w-full max-w-md rounded-3xl bg-white p-6 text-left shadow-2xl",
                onClick: (h) => h.stopPropagation(),
                children: [
                  y("p", {
                    className: "text-center text-sm font-black tracking-widest text-slate-500",
                    children: e.find((h) => h.id === a.wheel)?.label,
                  }),
                  X("p", {
                    className: "font-display mt-3 text-center text-6xl font-black text-[#071f4d]",
                    children: ["Numero ", a.number, " - Ruota ", e.find((h) => h.id === a.wheel)?.short],
                  }),
                  y("p", {
                    className: "mt-3 text-center",
                    children: y("span", {
                      className: `inline-block rounded-full px-4 py-2 font-black ${p ? "bg-emerald-100 text-emerald-900" : "bg-slate-100 text-slate-700"}`,
                      children: p ? "Disponibile" : "Venduto",
                    }),
                  }),
                  z &&
                    X("p", {
                      className: "mt-3 text-center text-sm font-bold text-slate-700 [overflow-wrap:anywhere]",
                      children: ["Venduto a: ", z.firstName, " ", z.lastName],
                    }),
                  !v &&
                    !z &&
                    y("div", {
                      className: "mt-4 text-center",
                      children: y("p", {
                        className: "mt-1 text-sm text-slate-600",
                        children: "Attiva Gestione per inserire o modificare il possessore.",
                      }),
                    }),
                  v &&
                    X("div", {
                      className: "mt-5",
                      children: [
                        y("h3", { className: "text-base font-black text-[#071f4d]", children: "Possessore" }),
                        y("p", {
                          className: "mt-1 text-sm text-slate-600",
                          children: "Salvare un possessore segna il numero come venduto.",
                        }),
                        y("label", {
                          className: "mt-4 block text-sm font-bold",
                          htmlFor: "holder-first",
                          children: "Nome",
                        }),
                        y("input", {
                          id: "holder-first",
                          value: Ui,
                          onChange: (h) => al(h.target.value),
                          maxLength: 50,
                          autoComplete: "given-name",
                          className:
                            "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                        }),
                        y("label", {
                          className: "mt-3 block text-sm font-bold",
                          htmlFor: "holder-last",
                          children: "Cognome",
                        }),
                        y("input", {
                          id: "holder-last",
                          value: qi,
                          onChange: (h) => cl(h.target.value),
                          maxLength: 50,
                          autoComplete: "family-name",
                          className:
                            "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                        }),
                        y("label", {
                          className: "mt-3 block text-sm font-bold",
                          htmlFor: "holder-note",
                          children: "Nota facoltativa",
                        }),
                        y("textarea", {
                          id: "holder-note",
                          value: Ni,
                          onChange: (h) => sl(h.target.value),
                          maxLength: 200,
                          rows: 2,
                          className:
                            "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 font-semibold outline-none focus:border-[#071f4d]",
                        }),
                        Xi &&
                          y("p", {
                            role: "alert",
                            className: "mt-2 text-sm font-bold text-red-700",
                            children: Xi,
                          }),
                        y("button", {
                          type: "button",
                          onClick: jf,
                          disabled: FA || Ue,
                          className:
                            "mt-4 w-full rounded-full bg-[#071f4d] px-4 py-3 font-extrabold text-white disabled:opacity-50",
                          children: FA ? "Salvataggio..." : "Salva possessore e segna come venduto",
                        }),
                        z &&
                          y("button", {
                            type: "button",
                            onClick: gf,
                            disabled: FA,
                            className:
                              "mt-2 w-full rounded-full bg-red-100 px-4 py-3 font-extrabold text-red-800 disabled:opacity-50",
                            children: "Rimuovi possessore",
                          }),
                        y("p", {
                          className: "mt-3 text-xs font-semibold text-slate-600",
                          children: "I dati inseriti sono visibili a chiunque apra la pagina in Gestione.",
                        }),
                      ],
                    }),
                  y("button", {
                    type: "button",
                    onClick: () => f(null),
                    className:
                      "mt-5 block w-full rounded-full bg-slate-100 px-4 py-3 font-extrabold text-[#071f4d]",
                    children: "Chiudi",
                  }),
                ],
              }),
            }),
          });
        })(),
      loginOpen &&
        y("div", {
          className: "fixed inset-0 z-[70] flex items-center justify-center bg-black/60 px-4",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Accesso Gestione",
          onClick: () => setLoginOpen(!1),
          children: X("form", {
            className: "pop-in w-full max-w-sm rounded-3xl bg-white p-6 text-left shadow-2xl",
            onClick: (p) => p.stopPropagation(),
            onSubmit: submitLogin,
            children: [
              y("h2", { className: "font-display text-2xl font-black text-[#071f4d]", children: "Accesso Gestione" }),
              y("p", { className: "mt-1 text-sm font-semibold text-slate-600", children: "Inserisci la password per modificare il tabellone." }),
              y("label", { className: "mt-4 block text-sm font-bold", htmlFor: "gestione-pw", children: "Password" }),
              y("input", {
                id: "gestione-pw",
                type: "password",
                autoFocus: !0,
                autoComplete: "current-password",
                inputMode: "numeric",
                value: loginPw,
                onChange: (p) => setLoginPw(p.target.value),
                className: "mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-3 text-base font-semibold outline-none focus:border-[#071f4d]",
              }),
              loginErr && y("p", { role: "alert", className: "mt-2 text-sm font-bold text-red-700", children: loginErr }),
              y("button", {
                type: "submit",
                disabled: loginBusy,
                className: "mt-4 w-full rounded-full bg-[#071f4d] px-4 py-3 font-extrabold text-white disabled:opacity-50",
                children: loginBusy ? "Verifica..." : "Entra in Gestione",
              }),
              y("button", {
                type: "button",
                onClick: () => setLoginOpen(!1),
                className: "mt-2 block w-full rounded-full bg-slate-100 px-4 py-3 font-extrabold text-[#071f4d]",
                children: "Annulla",
              }),
            ],
          }),
        }),
      Al &&
        y("div", {
          role: "status",
          className:
            "fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#071f4d] px-4 py-2.5 text-sm font-extrabold text-white shadow-xl",
          children: Al,
        }),
    ],
  });
}
createRoot(document.getElementById("root")).render(y(x.StrictMode, { children: y(ki, {}) }));
