# Visualizzatore Fattura Elettronica

Estensione per Google Chrome che mostra le **fatture elettroniche XML (FatturaPA)** in formato leggibile, direttamente nel browser.

Nel 2026 Chrome ha eliminato il supporto alle trasformazioni XSLT. Da allora:

- un file XML di fattura aperto in Chrome compare come albero XML grezzo, con il messaggio *"This document cannot be formatted as intended. It uses XSLT…"*;
- l'*Anteprima file fattura* dei portali (per esempio *Fatture e Corrispettivi* dell'Agenzia delle Entrate) mostra *"XSL transformation is not supported by your browser"*.

Questa estensione risolve entrambi i casi.

| Stile classico (tabellare) | Stile moderno |
|---|---|
| ![Stile classico](docs/stile-classico.png) | ![Stile moderno](docs/stile-moderno.png) |

*Le immagini usano la fattura di esempio in [`esempi/fattura-esempio.xml`](esempi/fattura-esempio.xml), con dati inventati.*

## Funzionalità

- **Apertura automatica** dei file `.xml` di fattura elettronica, sia dal disco sia dai portali web.
- **Due stili**:
  - **classico**, a tabelle, sul modello del layout diffuso dei fogli di stile AssoSoftware;
  - **moderno**, a schede.

  Chrome ricorda l'ultima scelta.
- **Anteprime dei portali**: l'*Anteprima file fattura* torna a funzionare, sempre in stile classico, e il pulsante *Stampa* del portale produce un A4 pulito.
- **File firmati `.xml.p7m`**: clicca l'icona dell'estensione e trascina il file nella pagina che si apre.
- **Schema FatturaPA 1.2 completo** (fattura ordinaria FPR12 / FPA12):
  - anagrafiche, con Albo professionale ed EORI;
  - stabile organizzazione e rappresentanti fiscali;
  - righe e riepiloghi IVA;
  - ritenute, cassa previdenziale e bollo;
  - documenti collegati (ordini, contratti, convenzioni, ricezioni, DDT, CIG/CUP, fattura principale);
  - SAL, dati di trasporto e dati veicoli;
  - pagamenti con IBAN, scadenze, sconti e penali;
  - allegati: la **copia di cortesia PDF si apre in una nuova scheda**, gli altri allegati si scaricano con un clic.

  Gli elementi non previsti dallo schema compaiono comunque in una sezione *"Altri dati"*.
- **Decodifica dei codici**: TD01, RF01, MP05, N3.1, RT04, TC22 e così via compaiono con la loro descrizione.
- **Netto a pagare** calcolato al netto di ritenute e split payment.
- **Logo**, nello stile moderno: il logo è associato alla Partita IVA del fornitore e compare solo sulle sue fatture.
- **Funzioni sulla pagina**: Mostra XML, Scarica XML (identico all'originale), Stampa / PDF.

## Installazione

1. Scarica il repository (*Code → Download ZIP*) ed estrailo in una cartella che non sposterai.
2. Apri `chrome://extensions` e attiva **Modalità sviluppatore**, in alto a destra.
3. Clicca **Carica estensione non pacchettizzata** e seleziona la cartella **`extension`**.
4. Nei **Dettagli** dell'estensione attiva **Consenti l'accesso agli URL dei file**. Serve per aprire le fatture salvate sul PC.

### Aggiornamento

Sostituisci il contenuto della cartella `extension` e premi **Ricarica** sull'estensione in `chrome://extensions`. Il logo e le preferenze restano salvati, se carichi l'estensione sempre dalla stessa cartella.

## Uso

| Cosa | Come |
|---|---|
| File `.xml` sul PC | Trascinalo in una finestra di Chrome |
| File `.xml.p7m` firmato | Clicca l'icona dell'estensione e trascina il file nella pagina |
| Anteprima di un portale | Apri l'anteprima come al solito; se la pagina era già aperta, ricaricala (F5) |
| Cambiare stile | Pulsante *Stile moderno* / *Stile classico* in alto |
| Logo | Stile moderno → *Aggiungi logo* o il riquadro tratteggiato |
| Stampa o PDF | *Stampa / PDF*, poi scegli "Salva come PDF" come destinazione |
| Copia di cortesia allegata | Clic sul nome del PDF nella sezione *Allegati*: si apre in una nuova scheda |

## Privacy

Tutto avviene **nel browser**: l'estensione non invia dati in rete, non usa server esterni e non contiene codice di tracciamento.
L'unico permesso richiesto è `storage`, che serve a ricordare lo stile scelto e i loghi caricati. Questi dati restano solo sul tuo PC.

## Come funziona

| File | Ruolo |
|---|---|
| `extension/render.js` | Legge l'XML e produce l'HTML nei due stili, con le tabelle di decodifica |
| `extension/content.js` | Sui documenti XML di fattura sostituisce la vista ad albero di Chrome |
| `extension/xslt-shim.js` | Nelle pagine dei portali fornisce un sostituto di `XSLTProcessor`. Si attiva solo se il browser non lo ha più e solo per le FatturaElettronica: non esegue XSLT generico |
| `extension/viewer.html` / `viewer.js` | Pagina per aprire file `.xml` e `.p7m` (estrazione dell'XML dalla busta CAdES) |
| `extension/attachment.html` / `attachment.js` | Scheda dell'estensione che mostra gli allegati PDF e scarica gli altri |

Alcuni portali aprono l'XML in modalità *sandbox*, che impedisce alla pagina di scaricare file e di stampare. In quel caso l'estensione fa passare download, allegati e stampa da una propria scheda.

## Limiti noti

- Non è supportata la **fattura semplificata** (FSM10).
- Gli allegati compressi (`AlgoritmoCompressione`) vengono scaricati senza estrarli.
- Nelle anteprime dei portali non compare il layout del foglio di stile del portale: compare il layout classico dell'estensione.

## Contribuire

Segnalazioni e proposte sono benvenute tramite *Issues* e *Pull request*.
Per i test usa **solo fatture con dati inventati**, come `esempi/fattura-esempio.xml`. Non allegare fatture reali.

## Avvertenze

Progetto indipendente: non è affiliato né approvato dall'Agenzia delle Entrate, da AssoSoftware o da altri soggetti citati. I nomi citati appartengono ai rispettivi titolari e sono usati solo per descrivere la compatibilità.

## Licenza

Copyright © 2026 **Francesco Ventura**

Questo programma è software libero, distribuito secondo i termini della **GNU General Public License versione 3** o, a tua scelta, di una versione successiva.
Vedi il file [`LICENSE`](LICENSE).
