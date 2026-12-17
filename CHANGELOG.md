# Changelog

## 1.6.1 — 2026-12-17

- Corretto: il PDF allegato occupava solo una striscia in alto della scheda; ora riempie tutta la finestra.

## 1.6.0 — 2026-12-16

- Allegati PDF (copia di cortesia): si aprono in una nuova scheda invece di essere solo scaricati.
- Gli allegati sono veri link: funziona anche il tasto destro → "Salva link con nome".
- Portali che aprono l'XML in modalità *sandbox* (che blocca download e stampa): allegati, *Scarica XML* e *Stampa / PDF* passano da una scheda dell'estensione e tornano a funzionare.

## 1.5.0 — 2026-12-07

Prima versione pubblica.

- Visualizzazione delle fatture elettroniche XML (FatturaPA 1.2, FPR12/FPA12) in stile classico (tabellare) e in stile moderno.
- Sostituto di `XSLTProcessor` per le anteprime dei portali (es. *Anteprima file fattura* dell'Agenzia delle Entrate), sempre in stile classico, con stampa A4.
- Copertura completa dello schema e sezione *"Altri dati"* per gli elementi non previsti.
- Apertura dei file firmati `.xml.p7m`.
- Logo per fornitore nello stile moderno.
- Mostra XML, Scarica XML (identico all'originale), Stampa / PDF.
