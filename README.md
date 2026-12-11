

README
 · MD
# Chi sei online? Il furto di identità digitale
 
Sito web statico realizzato per l'attività di **Educazione Civica e TPSIT** della classe **4Bi**, usato come supporto per l'esposizione orale di gruppo.
 
**Componenti del gruppo:** [DA COMPILARE: Nome Cognome, Nome Cognome, ...]
 
**Sito pubblicato (GitHub Pages):** [DA COMPILARE, se presente]
 
---
 
## 1. Argomento, target e messaggio chiave
 
| Elemento | Scelta |
| --- | --- |
| **Argomento** | Furto di identità digitale: phishing, impersonificazione, conseguenze e prevenzione |
| **Target** | Ragazzi di 13–14 anni che aprono il primo profilo social |
| **Messaggio chiave** | «La tua identità online vale come quella reale: proteggila prima che qualcuno la usi al posto tuo.» |
| **Azione finale** | Il visitatore attiva almeno 2 difese della checklist sui propri account |
 
### Perché queste scelte
- **Target:** a 13–14 anni si aprono i primi profili e si ricevono i primi messaggi sospetti, ma spesso non si conoscono ancora i rischi. [DA COMPILARE: aggiungete le vostre motivazioni.]
- **Tono e linguaggio:** frasi brevi, diretto e amichevole, senza tecnicismi. I termini difficili (phishing, smishing) sono spiegati la prima volta che compaiono.
- **Formato:** abbiamo scelto una **simulazione a scenari** perché permette di provare situazioni realistiche e ricevere subito una spiegazione, e una **checklist** perché porta il visitatore ad agire.
- **Equilibrio:** la pagina «Pro e contro» presenta sia i vantaggi sia i rischi dell'identità digitale. Il sito vuole informare, non fare propaganda.
- **Fatti e opinioni:** nella pagina sul furto di identità una tabella distingue i fatti, le opinioni e le proposte non ancora attuate.
- **Grafica:** blu e giallo, ispirati ai siti istituzionali europei ma con un aspetto più giovane. Testi leggibili, tema scuro automatico e layout adatto a telefono e computer.
 
## 2. Struttura del sito
 
| Pagina | Contenuto |
| --- | --- |
| `index.html` | Che cos'è l'identità digitale e messaggio chiave |
| `furto-identita.html` | Come avviene il furto di identità, conseguenze, caso di esempio e tabella fatti/opinioni/proposte |
| `pro-contro.html` | Confronto tra vantaggi e rischi |
| `consigli.html` | Sei consigli pratici e checklist interattiva |
| `simulazione.html` | Simulazione con 4 scenari, punteggio e spiegazioni |
| `fonti.html` | Elenco delle fonti consultate |
 
```
identita-digitale/
├── index.html, furto-identita.html, pro-contro.html,
│   consigli.html, simulazione.html, fonti.html
├── css/style.css
├── js/
│   ├── menu.js          menu per il telefono
│   ├── scenari.js       dati della simulazione
│   ├── simulazione.js   logica della simulazione
│   └── checklist.js     checklist e barra di avanzamento
├── img/                 illustrazioni in SVG
└── README.md
```
 
## 3. Funzionalità
 
- **Simulazione a scenari** (`simulazione.html`): 4 situazioni realistiche, ciascuna con 3 scelte. Dopo ogni risposta compaiono un feedback e una spiegazione. Alla fine si vedono il punteggio e il riepilogo.
- **Checklist di sicurezza** (`consigli.html`): 5 buone pratiche da spuntare, con barra di avanzamento e messaggio quando si raggiunge l'obiettivo di 2 difese.
- **Menu responsive**: su telefono diventa un pulsante «Menu». La pagina corrente è evidenziata.
- **Privacy:** il sito non raccoglie né salva alcun dato. Punteggio e spunte restano solo nella pagina aperta e spariscono quando si ricarica la pagina.
 
## 4. Scelte tecniche
 
- Solo **HTML, CSS e JavaScript**, senza framework. Funziona aprendo `index.html`.
- **Separazione** tra struttura (HTML), stile (`css/`) e comportamento (`js/`), senza CSS o JS inline.
- **Dati separati dalla logica:** in `scenari.js` ci sono solo i testi, in `simulazione.js` le funzioni. Per cambiare uno scenario non serve toccare il codice.
- **HTML semantico** (`header`, `nav`, `main`, `section`, `footer`), testo alternativo per le immagini, focus visibile con la tastiera.
- **CSS mobile first:** le regole di base valgono per il telefono, i `media query` adattano il layout agli schermi larghi.
- Il testo dei feedback viene inserito con `textContent` e non con `innerHTML`.
 
## 5. Come aprire e provare il sito
 
1. Scaricate o clonate il repository.
2. Aprite `index.html` con un browser. Non serve nessun server.
3. Per la verifica seguite la checklist di test manuale: link, navigazione, simulazione, checklist e schermi di varie dimensioni.
 
## 6. Suddivisione del lavoro
 
| Componente | Contributo |
| --- | --- |
| [DA COMPILARE] | Ricerca delle informazioni e fonti |
| [DA COMPILARE] | Progettazione grafica e immagini |
| [DA COMPILARE] | Sviluppo HTML/CSS |
| [DA COMPILARE] | Sviluppo JavaScript (simulazione, checklist) |
| [DA COMPILARE] | Verifica e test, preparazione dell'esposizione |
 
Tutti i componenti hanno letto e sanno spiegare l'intero progetto.
 
## 7. Fonti consultate
 
Per ogni fonte sono indicati ente e argomento. I link esatti e la data di consultazione sono in `fonti.html`. [DA COMPILARE: link e data di accesso dopo averli verificati]
 
- **Polizia Postale e delle Comunicazioni:** phishing, truffe online, come segnalare.
- **Garante per la protezione dei dati personali:** furto di identità e tutela dei dati.
- **ACN / CSIRT Italia:** phishing e buone pratiche.
- **AgID:** SPID, sistema pubblico di identità digitale.
- **Ministero dell'Interno:** CIE, Carta d'Identità Elettronica.
- **ENISA:** phishing e igiene informatica.
 
Le storie di Marco e degli scenari sono **inventate a scopo didattico**. La proposta di accedere ai social tramite SPID o CIE è presentata come **proposta non attuata**: [DA VERIFICARE lo stato attuale].
 
## 8. Uso dell'intelligenza artificiale
 
**Strumento usato:** Claude (Anthropic), per supportare la progettazione, i testi, il codice HTML/CSS/JavaScript e la documentazione.
 
**Prompt principali** [DA COMPILARE: incollate i prompt reali usati]:
1. Richiesta di generare le pagine iniziali del sito a partire dalla traccia di consegna.
2. Richiesta di migliorare grafica e adattamento a desktop e telefono, con stile blu da sito istituzionale ma giovanile.
3. Richiesta di riorganizzare i contenuti sui sei argomenti della tabella della consegna.
4. Richiesta di un piano e poi dei file completi, con README, checklist di test e spiegazione del codice.
 
**Cosa abbiamo controllato noi:**
- [DA COMPILARE] i contenuti e le fonti, per evitare informazioni sbagliate o inventate;
- [DA COMPILARE] il funzionamento di codice, link e navigazione, con test manuale;
- [DA COMPILARE] le modifiche fatte al codice e ai testi generati.
 
**Regola del gruppo:** abbiamo tenuto solo ciò che sappiamo spiegare.
