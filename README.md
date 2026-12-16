# Lotteria di Natale – Club Napoli Marcianise

Tabellone in diretta (3 ruote, numeri 1–90) con sezione **Gestione** riservata all'admin.
Sito statico: nessuna build, nessun `npm install`. Funziona su **GitHub Pages**.

## Come funziona
- **Visitatori**: vedono i numeri disponibili/venduti e si aggiornano da soli, in tempo reale.
- **Admin**: tasto *Gestione* → password → modifica numeri, possessori, ruote e impostazioni.
  Ogni modifica è salvata subito su Firebase e compare a tutti senza ricaricare la pagina.
- I **dati dei possessori** (nome, cognome, nota) sono leggibili solo dall'admin, anche lato server.

## Pubblicare (una volta sola)

### 1. Firebase (gratis, piano Spark)
1. Vai su <https://console.firebase.google.com> → **Aggiungi progetto**.
2. **Build → Firestore Database → Crea database** (modalità produzione, regione `eur3`).
3. **Build → Authentication → Inizia → Email/password → Abilita**.
4. Authentication → **Utenti → Aggiungi utente**: email `admin@lotteria.local`, password `12962023`.
   Questa è la password che si digita in *Gestione*. Per cambiarla basta cambiarla qui.
5. Firestore → **Regole**: incolla il contenuto di `firestore.rules` → **Pubblica**.
6. **Impostazioni progetto (ingranaggio) → Le tue app → Web `</>`** → registra l'app e copia
   `apiKey`, `authDomain`, `projectId`, `appId` in `firebase-config.js`.
   (Se usi un'altra email per l'admin, aggiorna anche `adminEmail`.)
7. Authentication → Impostazioni → **Domini autorizzati**: aggiungi `TUO-UTENTE.github.io`.

### 2. GitHub
```bash
git init -b main
git add .
git commit -m "Lotteria di Natale"
git remote add origin https://github.com/TUO-UTENTE/NOME-REPO.git
git push -u origin main
```
Poi su GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
Il sito sarà su `https://TUO-UTENTE.github.io/NOME-REPO/`.

## Prova in locale
```bash
python3 -m http.server 8000   # poi apri http://localhost:8000
```
Finché `firebase-config.js` contiene `INSERISCI_...` l'app gira in **modalità locale**: i dati
restano solo nel browser (utile per provare). La password di Gestione è comunque `12962023`.

## Sicurezza – da sapere
- La password **non è scritta nel codice**: la verifica Firebase Authentication, e le regole
  (`firestore.rules`) impediscono a chiunque non sia loggato di scrivere, anche chiamando le API direttamente.
- Un controllo con password messo solo nel JavaScript sarebbe visibile a chiunque con "Visualizza sorgente".
- La `apiKey` Firebase nel repository è pubblica per progettazione, non è un segreto.
- Una password di 8 cifre è debole: Firebase limita i tentativi ripetuti, ma per più sicurezza usa una password più lunga.

## File
| File | Scopo |
|---|---|
| `index.html` | Pagina e import di React (CDN, versione fissata) |
| `app.js` | Interfaccia e logica del tabellone |
| `backend.js` | Salvataggio dati e tempo reale (Firebase / locale), login admin |
| `firebase-config.js` | Configurazione da compilare |
| `firestore.rules` | Regole di sicurezza da incollare in Firebase |
| `styles.css`, `logo.jpg` | Stile e logo |
