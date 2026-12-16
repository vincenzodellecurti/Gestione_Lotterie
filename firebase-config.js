// Configurazione Firebase (vedi README.md, passo 1-4).
// Questi valori NON sono segreti: la sicurezza è garantita dalle regole in firestore.rules.
//
// Finché "apiKey" resta INSERISCI_API_KEY l'app funziona in MODALITÀ LOCALE:
// i dati restano solo nel browser di chi li modifica (utile per provare il sito).
// Per avere gli aggiornamenti dell'admin visibili a tutti in tempo reale, compila i campi.
export const firebaseConfig = {
  apiKey: "AIzaSyARS4h6k_olF3ap116BzPEpWvUl5DQnXaU",
  authDomain: "gestionelotterie-ac6f7.firebaseapp.com",
  projectId: "gestionelotterie-ac6f7",
  appId: "1:659415436299:web:a5af0c27e834e81076cb0e",
};

// Email dell'utente admin creato in Firebase Authentication (Email/Password).
// La password di quell'utente è quella che si digita per entrare in "Gestione".
export const adminEmail = "admin@lotteria.local";

// Solo per la modalità locale (senza Firebase): SHA-256 della password di Gestione.
export const localPasswordSha256 = "e87f6080e9dfa94b7aec839e7d313c65eecd8c010dc977c9cf13615970582afc";
