/*
 * Visualizzatore Fattura Elettronica
 * Copyright (C) 2026 Francesco Ventura
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */
/* Renderer FatturaPA (fattura ordinaria FPA12 / FPR12) -> HTML leggibile */
(function (global) {
  'use strict';

  const T = {
    TD: {
      TD01: 'Fattura', TD02: 'Acconto/anticipo su fattura', TD03: 'Acconto/anticipo su parcella',
      TD04: 'Nota di credito', TD05: 'Nota di debito', TD06: 'Parcella',
      TD16: 'Integrazione fattura reverse charge interno', TD17: 'Integrazione/autofattura acquisto servizi dall\'estero',
      TD18: 'Integrazione acquisto beni intracomunitari', TD19: 'Integrazione/autofattura acquisto beni ex art.17 c.2',
      TD20: 'Autofattura per regolarizzazione e integrazione delle fatture', TD21: 'Autofattura per splafonamento',
      TD22: 'Estrazione beni da deposito IVA', TD23: 'Estrazione beni da deposito IVA con versamento IVA',
      TD24: 'Fattura differita (art.21 c.4 lett. a)', TD25: 'Fattura differita (art.21 c.4 terzo periodo lett. b)',
      TD26: 'Cessione beni ammortizzabili / passaggi interni', TD27: 'Fattura per autoconsumo o cessioni gratuite senza rivalsa',
      TD28: 'Acquisti da San Marino con IVA (fattura cartacea)', TD29: 'Comunicazione per omessa o irregolare fatturazione'
    },
    RF: {
      RF01: 'Ordinario', RF02: 'Contribuenti minimi', RF04: 'Agricoltura e attività connesse e pesca',
      RF05: 'Vendita sali e tabacchi', RF06: 'Commercio fiammiferi', RF07: 'Editoria',
      RF08: 'Gestione servizi telefonia pubblica', RF09: 'Rivendita documenti di trasporto pubblico e di sosta',
      RF10: 'Intrattenimenti, giochi e altre attività', RF11: 'Agenzie di viaggi e turismo', RF12: 'Agriturismo',
      RF13: 'Vendite a domicilio', RF14: 'Rivendita beni usati, oggetti d\'arte, antiquariato',
      RF15: 'Agenzie di vendite all\'asta', RF16: 'IVA per cassa P.A.', RF17: 'IVA per cassa',
      RF18: 'Altro', RF19: 'Forfettario', RF20: 'Regime transfrontaliero di franchigia IVA'
    },
    MP: {
      MP01: 'Contanti', MP02: 'Assegno', MP03: 'Assegno circolare', MP04: 'Contanti presso Tesoreria',
      MP05: 'Bonifico', MP06: 'Vaglia cambiario', MP07: 'Bollettino bancario', MP08: 'Carta di pagamento',
      MP09: 'RID', MP10: 'RID utenze', MP11: 'RID veloce', MP12: 'RIBA', MP13: 'MAV',
      MP14: 'Quietanza erario', MP15: 'Giroconto su conti di contabilità speciale', MP16: 'Domiciliazione bancaria',
      MP17: 'Domiciliazione postale', MP18: 'Bollettino di c/c postale', MP19: 'SEPA Direct Debit',
      MP20: 'SEPA Direct Debit CORE', MP21: 'SEPA Direct Debit B2B', MP22: 'Trattenuta su somme già riscosse',
      MP23: 'PagoPA'
    },
    N: {
      N1: 'Escluse ex art.15', N2: 'Non soggette', 'N2.1': 'Non soggette (artt. 7–7-septies)', 'N2.2': 'Non soggette – altri casi',
      N3: 'Non imponibili', 'N3.1': 'Non imponibili – esportazioni', 'N3.2': 'Non imponibili – cessioni intracomunitarie',
      'N3.3': 'Non imponibili – cessioni verso San Marino', 'N3.4': 'Non imponibili – operazioni assimilate alle esportazioni',
      'N3.5': 'Non imponibili – dichiarazioni d\'intento', 'N3.6': 'Non imponibili – altre operazioni',
      N4: 'Esenti', N5: 'Regime del margine / IVA non esposta', N6: 'Inversione contabile',
      'N6.1': 'Reverse charge – rottami', 'N6.2': 'Reverse charge – oro e argento', 'N6.3': 'Reverse charge – subappalto edile',
      'N6.4': 'Reverse charge – cessione fabbricati', 'N6.5': 'Reverse charge – telefoni cellulari',
      'N6.6': 'Reverse charge – prodotti elettronici', 'N6.7': 'Reverse charge – comparto edile e settori connessi',
      'N6.8': 'Reverse charge – settore energetico', 'N6.9': 'Reverse charge – altri casi',
      N7: 'IVA assolta in altro Stato UE'
    },
    RT: {
      RT01: 'Ritenuta persone fisiche', RT02: 'Ritenuta persone giuridiche', RT03: 'Contributo INPS',
      RT04: 'Contributo ENASARCO', RT05: 'Contributo ENPAM', RT06: 'Altro contributo previdenziale'
    },
    TC: {
      TC01: 'Cassa Forense', TC02: 'Cassa dottori commercialisti', TC03: 'Cassa geometri', TC04: 'Inarcassa (ingegneri e architetti)',
      TC05: 'Cassa del notariato', TC06: 'Cassa ragionieri e periti commerciali', TC07: 'ENASARCO', TC08: 'ENPACL',
      TC09: 'ENPAM', TC10: 'ENPAF', TC11: 'ENPAV', TC12: 'ENPAIA', TC13: 'Fondo previdenza impiegati spedizione e agenzie marittime',
      TC14: 'INPGI', TC15: 'ONAOSI', TC16: 'CASAGIT', TC17: 'EPPI', TC18: 'EPAP', TC19: 'ENPAB', TC20: 'ENPAPI', TC21: 'ENPAP', TC22: 'INPS'
    },
    ESI: { I: 'Esigibilità immediata', D: 'Esigibilità differita', S: 'Scissione dei pagamenti' },
    TP: { TP01: 'Pagamento a rate', TP02: 'Pagamento completo', TP03: 'Anticipo' },
    TCP: { SC: 'Sconto', PR: 'Premio', AB: 'Abbuono', AC: 'Spesa accessoria' },
    SL: { LS: 'In liquidazione', LN: 'Non in liquidazione' },
    SU: { SU: 'Socio unico', SM: 'Più soci' },
    SE: { CC: 'Cessionario/committente', TZ: 'Terzo' }
  };

  /* ---------- helper DOM (indipendenti dal namespace) ---------- */
  const kids = (el, name) => el ? Array.from(el.children).filter(c => c.localName === name) : [];
  const one = (el, path) => { let c = el; for (const p of path.split('/')) { if (!c) return null; c = kids(c, p)[0] || null; } return c; };
  const all = (el, path) => { let c = el ? [el] : []; for (const p of path.split('/')) c = c.flatMap(x => kids(x, p)); return c; };
  const txt = (el, path) => { const n = path ? one(el, path) : el; return n ? n.textContent.trim() : ''; };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toNum = s => { const n = parseFloat(s); return isNaN(n) ? 0 : n; };
  const money = (s, cur) => {
    if (s === '' || s == null) return '';
    const n = Number(s); if (isNaN(n)) return esc(s);
    return n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + (cur ? ' ' + esc(cur) : '');
  };
  const qty = s => { if (!s) return ''; const n = Number(s); return isNaN(n) ? esc(s) : n.toLocaleString('it-IT', { maximumFractionDigits: 8 }); };
  const pct = s => s === '' ? '' : qty(s) + '%';
  const date = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : esc(s); };
  const dec = (tab, code) => { if (!code) return ''; const d = T[tab][code]; return d ? `${esc(d)} <span class="code">${esc(code)}</span>` : esc(code); };

  const kv = (label, val) => val ? `<div class="kv"><span>${esc(label)}</span><div>${val}</div></div>` : '';
  const table = (heads, rows, cls) => rows.length ? `<table class="${cls || ''}"><thead><tr>${heads.map(h => `<th${h.n ? ' class="n"' : ''}>${esc(h.t || h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>` : '';
  const section = (title, inner) => inner ? `<section><h3>${esc(title)}</h3>${inner}</section>` : '';

  /* ---------- soggetti ---------- */
  function nome(anag) {
    if (!anag) return '';
    return txt(anag, 'Denominazione') || [txt(anag, 'Titolo'), txt(anag, 'Nome'), txt(anag, 'Cognome')].filter(Boolean).join(' ');
  }
  function idIva(da) { const i = one(da, 'IdFiscaleIVA'); return i ? txt(i, 'IdPaese') + txt(i, 'IdCodice') : ''; }
  function indirizzo(s) {
    if (!s) return '';
    const r1 = [txt(s, 'Indirizzo'), txt(s, 'NumeroCivico')].filter(Boolean).join(', ');
    const prov = txt(s, 'Provincia');
    const naz = txt(s, 'Nazione');
    const r2 = [txt(s, 'CAP'), txt(s, 'Comune'), prov ? `(${prov})` : '', naz && naz !== 'IT' ? '– ' + naz : ''].filter(Boolean).join(' ');
    return esc(r1) + (r2 ? '<br>' + esc(r2) : '');
  }

  function partyCard(title, el, isCedente) {
    if (!el) return '';
    const da = one(el, 'DatiAnagrafici');
    const an = one(da, 'Anagrafica');
    let h = `<div class="party"><div class="role">${esc(title)}</div><div class="pname">${esc(nome(an))}</div>`;
    h += kv('Partita IVA', esc(idIva(da)));
    h += kv('Codice fiscale', esc(txt(da, 'CodiceFiscale')));
    for (const [l, v] of anagExtra(da)) h += kv(l, v);
    h += kv('Indirizzo', indirizzo(one(el, 'Sede')));
    const so = one(el, 'StabileOrganizzazione');
    if (so) h += kv('Stabile organizzazione', indirizzo(so));
    if (isCedente) {
      h += kv('Regime fiscale', dec('RF', txt(da, 'RegimeFiscale')));
      const rea = one(el, 'IscrizioneREA');
      if (rea) {
        const parts = [];
        if (txt(rea, 'NumeroREA')) parts.push('REA ' + esc(txt(rea, 'Ufficio')) + ' ' + esc(txt(rea, 'NumeroREA')));
        if (txt(rea, 'CapitaleSociale')) parts.push('Cap. soc. ' + money(txt(rea, 'CapitaleSociale')) + ' €');
        if (txt(rea, 'SocioUnico')) parts.push(esc(T.SU[txt(rea, 'SocioUnico')] || txt(rea, 'SocioUnico')));
        if (txt(rea, 'StatoLiquidazione')) parts.push(esc(T.SL[txt(rea, 'StatoLiquidazione')] || txt(rea, 'StatoLiquidazione')));
        h += kv('Iscrizione REA', parts.join(' · '));
      }
      const c = one(el, 'Contatti');
      if (c) {
        h += kv('Telefono', esc(txt(c, 'Telefono')));
        h += kv('Fax', esc(txt(c, 'Fax')));
        const em = txt(c, 'Email');
        h += kv('Email', em ? `<a href="mailto:${esc(em)}">${esc(em)}</a>` : '');
      }
      h += kv('Rif. amministrazione', esc(txt(el, 'RiferimentoAmministrazione')));
    }
    const rf = repInfo(one(el, 'RappresentanteFiscale'));
    if (rf) h += kv('Rappresentante fiscale', esc(rf.nome) + (rf.iva ? ' · P.IVA ' + esc(rf.iva) : ''));
    return h + '</div>';
  }

  /* ---------- sezioni aggiuntive condivise ---------- */
  const dtime = s => { const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(s || ''); return m ? `${m[3]}/${m[2]}/${m[1]}${m[4] ? ` ${m[4]}:${m[5]}` : ''}` : esc(s); };
  const labelize = n => n.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());

  function anagExtra(da) {
    const out = [], an = one(da, 'Anagrafica');
    if (txt(an, 'CodEORI')) out.push(['Codice EORI', esc(txt(an, 'CodEORI'))]);
    if (txt(da, 'AlboProfessionale')) out.push(['Albo professionale', esc([txt(da, 'AlboProfessionale'), txt(da, 'ProvinciaAlbo') && '(' + txt(da, 'ProvinciaAlbo') + ')', txt(da, 'NumeroIscrizioneAlbo') && 'n. ' + txt(da, 'NumeroIscrizioneAlbo')].filter(Boolean).join(' ')) + (txt(da, 'DataIscrizioneAlbo') ? ' del ' + date(txt(da, 'DataIscrizioneAlbo')) : '')]);
    return out;
  }
  /* Rappresentante fiscale: nell'header ha DatiAnagrafici, nel cessionario ha i campi diretti */
  function repInfo(rf) {
    if (!rf) return null;
    const da = one(rf, 'DatiAnagrafici');
    return { iva: idIva(da) || idIva(rf), cf: txt(da, 'CodiceFiscale'), nome: nome(one(da, 'Anagrafica')) || nome(rf), extra: da ? anagExtra(da) : [] };
  }
  function payExtras(d) {
    const out = [];
    if (txt(d, 'DataRiferimentoTerminiPagamento') || txt(d, 'GiorniTerminiPagamento')) out.push('Termini: ' + (txt(d, 'GiorniTerminiPagamento') ? esc(txt(d, 'GiorniTerminiPagamento')) + ' gg' : '') + (txt(d, 'DataRiferimentoTerminiPagamento') ? ' dal ' + date(txt(d, 'DataRiferimentoTerminiPagamento')) : ''));
    if (txt(d, 'CodUfficioPostale')) out.push('Ufficio postale: ' + esc(txt(d, 'CodUfficioPostale')));
    const q = [txt(d, 'TitoloQuietanzante'), txt(d, 'NomeQuietanzante'), txt(d, 'CognomeQuietanzante')].filter(Boolean).join(' ');
    if (q || txt(d, 'CFQuietanzante')) out.push('Quietanzante: ' + esc(q) + (txt(d, 'CFQuietanzante') ? ' (CF ' + esc(txt(d, 'CFQuietanzante')) + ')' : ''));
    if (txt(d, 'ScontoPagamentoAnticipato')) out.push('Sconto pagamento anticipato: ' + money(txt(d, 'ScontoPagamentoAnticipato')) + (txt(d, 'DataLimitePagamentoAnticipato') ? ' entro il ' + date(txt(d, 'DataLimitePagamentoAnticipato')) : ''));
    if (txt(d, 'PenalitaPagamentiRitardati')) out.push('Penale per ritardo: ' + money(txt(d, 'PenalitaPagamentiRitardati')) + (txt(d, 'DataDecorrenzaPenale') ? ' dal ' + date(txt(d, 'DataDecorrenzaPenale')) : ''));
    return out;
  }
  function trasportoPairs(t) {
    if (!t) return [];
    const p = [], v = one(t, 'DatiAnagraficiVettore');
    if (v) p.push(['Vettore', esc([nome(one(v, 'Anagrafica')), idIva(v) && 'P.IVA ' + idIva(v), txt(v, 'CodiceFiscale') && 'CF ' + txt(v, 'CodiceFiscale'), txt(v, 'NumeroLicenzaGuida') && 'Licenza guida ' + txt(v, 'NumeroLicenzaGuida')].filter(Boolean).join(' · '))]);
    const add = (l, tag, f) => { const x = txt(t, tag); if (x) p.push([l, f ? f(x) : esc(x)]); };
    add('Mezzo di trasporto', 'MezzoTrasporto'); add('Causale trasporto', 'CausaleTrasporto'); add('Numero colli', 'NumeroColli');
    add('Descrizione', 'Descrizione');
    if (txt(t, 'PesoLordo')) p.push(['Peso lordo', qty(txt(t, 'PesoLordo')) + ' ' + esc(txt(t, 'UnitaMisuraPeso'))]);
    if (txt(t, 'PesoNetto')) p.push(['Peso netto', qty(txt(t, 'PesoNetto')) + ' ' + esc(txt(t, 'UnitaMisuraPeso'))]);
    add('Data/ora ritiro', 'DataOraRitiro', dtime); add('Data inizio trasporto', 'DataInizioTrasporto', date);
    add('Tipo resa (Incoterms)', 'TipoResa');
    const ir = one(t, 'IndirizzoResa'); if (ir) p.push(['Indirizzo di resa', indirizzo(ir)]);
    add('Data/ora consegna', 'DataOraConsegna', dtime);
    return p;
  }
  function veicoliPairs(v) {
    if (!v) return [];
    return [['Data immatricolazione', date(txt(v, 'Data'))], ['Totale percorso', esc(txt(v, 'TotalePercorso'))]].filter(x => x[1]);
  }
  const salText = dg => kids(dg, 'DatiSAL').map(x => esc(txt(x, 'RiferimentoFase'))).filter(Boolean).join(', ');

  /* Rete di sicurezza: qualsiasi elemento non gestito viene comunque mostrato */
  const KNOWN = {
    FatturaElettronica: ['FatturaElettronicaHeader', 'FatturaElettronicaBody', 'Signature'],
    FatturaElettronicaHeader: ['DatiTrasmissione', 'CedentePrestatore', 'RappresentanteFiscale', 'CessionarioCommittente', 'TerzoIntermediarioOSoggettoEmittente', 'SoggettoEmittente'],
    FatturaElettronicaBody: ['DatiGenerali', 'DatiBeniServizi', 'DatiVeicoli', 'DatiPagamento', 'Allegati'],
    DatiGenerali: ['DatiGeneraliDocumento', 'DatiOrdineAcquisto', 'DatiContratto', 'DatiConvenzione', 'DatiRicezione', 'DatiFattureCollegate', 'DatiSAL', 'DatiDDT', 'DatiTrasporto', 'FatturaPrincipale'],
    DatiBeniServizi: ['DettaglioLinee', 'DatiRiepilogo']
  };
  function leafPairs(el, prefix, out) {
    const ch = Array.from(el.children);
    const label = prefix ? prefix + ' › ' + labelize(el.localName) : labelize(el.localName);
    if (!ch.length) { if (el.textContent.trim()) out.push([label, esc(el.textContent.trim())]); return out; }
    ch.forEach(c => leafPairs(c, label, out));
    return out;
  }
  function unknownPairs(...els) {
    const out = [];
    for (const el of els) {
      if (!el) continue;
      const known = KNOWN[el.localName] || [];
      for (const c of Array.from(el.children)) if (!known.includes(c.localName)) leafPairs(c, '', out);
    }
    return out;
  }

  /* ---------- corpo ---------- */
  function renderBody(body, header, idx, count) {
    const dg = one(body, 'DatiGenerali');
    const dgd = one(dg, 'DatiGeneraliDocumento');
    const cur = txt(dgd, 'Divisa') || 'EUR';
    const curSym = cur === 'EUR' ? '€' : cur;
    const m = s => money(s);
    let h = '';

    /* intestazione documento */
    const tipo = txt(dgd, 'TipoDocumento');
    const tipoDesc = T.TD[tipo] || tipo;
    const dt = one(header, 'DatiTrasmissione');
    h += `<div class="dochead">
      <div><div class="doctype">${esc(tipoDesc)} <span class="code">${esc(tipo)}</span></div>
      <div class="docnum">N. <b>${esc(txt(dgd, 'Numero'))}</b> del <b>${date(txt(dgd, 'Data'))}</b>${count > 1 ? ` <span class="code">documento ${idx + 1} di ${count}</span>` : ''}</div></div>
      <div class="docmeta">
        ${kv('Divisa', esc(cur))}
        ${txt(dgd, 'Art73') ? kv('Art. 73', 'Sì') : ''}
        ${kv('Codice destinatario', esc(txt(dt, 'CodiceDestinatario')))}
        ${kv('PEC destinatario', esc(txt(dt, 'PECDestinatario')))}
      </div></div>`;

    /* causale */
    const caus = all(dgd, 'Causale').map(c => esc(c.textContent.trim())).join(' ');
    if (caus) h += section('Causale', `<p class="causale">${caus}</p>`);

    /* riferimenti a ordini, contratti, ddt, fatture collegate */
    const refRows = [];
    const refTypes = [['DatiOrdineAcquisto', 'Ordine d\'acquisto'], ['DatiContratto', 'Contratto'], ['DatiConvenzione', 'Convenzione'], ['DatiRicezione', 'Ricezione'], ['DatiFattureCollegate', 'Fattura collegata']];
    for (const [tag, label] of refTypes) {
      for (const r of kids(dg, tag)) {
        const lines = all(r, 'RiferimentoNumeroLinea').map(x => x.textContent.trim()).join(', ');
        refRows.push(`<tr><td>${label}</td><td>${esc(txt(r, 'IdDocumento'))}${txt(r, 'NumItem') ? `<div class="extra">Item ${esc(txt(r, 'NumItem'))}</div>` : ''}</td><td>${date(txt(r, 'Data'))}</td><td>${esc(txt(r, 'CodiceCommessaConvenzione'))}</td><td>${esc(txt(r, 'CodiceCUP'))}</td><td>${esc(txt(r, 'CodiceCIG'))}</td><td>${esc(lines)}</td></tr>`);
      }
    }
    for (const d of kids(dg, 'DatiDDT')) {
      const lines = all(d, 'RiferimentoNumeroLinea').map(x => x.textContent.trim()).join(', ');
      refRows.push(`<tr><td>DDT</td><td>${esc(txt(d, 'NumeroDDT'))}</td><td>${date(txt(d, 'DataDDT'))}</td><td></td><td></td><td></td><td>${esc(lines)}</td></tr>`);
    }
    const fp = one(dg, 'FatturaPrincipale');
    if (fp) refRows.push(`<tr><td>Fattura principale</td><td>${esc(txt(fp, 'NumeroFatturaPrincipale'))}</td><td>${date(txt(fp, 'DataFatturaPrincipale'))}</td><td></td><td></td><td></td><td></td></tr>`);
    h += section('Documenti di riferimento', table(['Tipo', 'Numero', 'Data', 'Commessa', 'CUP', 'CIG', 'Linee'], refRows));
    if (salText(dg)) h += section('Stato avanzamento lavori (SAL)', `<div class="kvbox">${kv('Fase', salText(dg))}</div>`);
    const trp = trasportoPairs(one(dg, 'DatiTrasporto'));
    if (trp.length) h += section('Dati di trasporto', `<div class="kvbox">${trp.map(([l, v]) => kv(l, v)).join('')}</div>`);

    /* righe */
    const lineRows = all(body, 'DatiBeniServizi/DettaglioLinee').map(l => {
      const codici = kids(l, 'CodiceArticolo').map(c => esc(txt(c, 'CodiceValore')) + (txt(c, 'CodiceTipo') ? ` <span class="code">${esc(txt(c, 'CodiceTipo'))}</span>` : '')).join('<br>');
      const sc = kids(l, 'ScontoMaggiorazione').map(s => {
        const sign = txt(s, 'Tipo') === 'MG' ? '+' : '−';
        return txt(s, 'Percentuale') ? sign + qty(txt(s, 'Percentuale')) + '%' : sign + m(txt(s, 'Importo'));
      }).join('<br>');
      const extra = [];
      if (txt(l, 'TipoCessionePrestazione')) extra.push(T.TCP[txt(l, 'TipoCessionePrestazione')] || txt(l, 'TipoCessionePrestazione'));
      if (txt(l, 'DataInizioPeriodo') || txt(l, 'DataFinePeriodo')) extra.push(`Periodo ${date(txt(l, 'DataInizioPeriodo'))} – ${date(txt(l, 'DataFinePeriodo'))}`);
      if (txt(l, 'Ritenuta') === 'SI') extra.push('Soggetta a ritenuta');
      if (txt(l, 'RiferimentoAmministrazione')) extra.push('Rif. amm. ' + txt(l, 'RiferimentoAmministrazione'));
      for (const a of kids(l, 'AltriDatiGestionali')) {
        extra.push([txt(a, 'TipoDato'), txt(a, 'RiferimentoTesto'), txt(a, 'RiferimentoNumero'), date(txt(a, 'RiferimentoData'))].filter(Boolean).join(': '));
      }
      const nat = txt(l, 'Natura');
      const iva = toNum(txt(l, 'AliquotaIVA')) === 0 && nat ? `<span title="${esc(T.N[nat] || '')}">${esc(nat)}</span>` : pct(txt(l, 'AliquotaIVA'));
      return `<tr><td class="c">${esc(txt(l, 'NumeroLinea'))}</td><td>${codici}</td>
        <td class="desc">${esc(txt(l, 'Descrizione')).replace(/\n/g, '<br>')}${extra.length ? `<div class="extra">${extra.map(esc).join(' · ')}</div>` : ''}</td>
        <td class="n">${qty(txt(l, 'Quantita'))}</td><td>${esc(txt(l, 'UnitaMisura'))}</td>
        <td class="n">${m(txt(l, 'PrezzoUnitario'))}</td><td class="n">${sc}</td>
        <td class="n">${m(txt(l, 'PrezzoTotale'))}</td><td class="n">${iva}</td></tr>`;
    });
    h += section('Dettaglio righe', table(['#', 'Codice', 'Descrizione', { t: 'Q.tà', n: 1 }, 'UM', { t: 'Prezzo unit.', n: 1 }, { t: 'Sconto/Magg.', n: 1 }, { t: 'Totale', n: 1 }, { t: 'IVA', n: 1 }], lineRows, 'lines'));

    /* cassa previdenziale */
    const cassaRows = kids(dgd, 'DatiCassaPrevidenziale').map(c => `<tr><td>${dec('TC', txt(c, 'TipoCassa'))}</td><td class="n">${pct(txt(c, 'AlCassa'))}</td><td class="n">${m(txt(c, 'ImponibileCassa'))}</td><td class="n">${m(txt(c, 'ImportoContributoCassa'))}</td><td class="n">${txt(c, 'Natura') ? esc(txt(c, 'Natura')) : pct(txt(c, 'AliquotaIVA'))}</td><td class="c">${txt(c, 'Ritenuta') === 'SI' ? 'Sì' : ''}</td></tr>`);
    h += section('Cassa previdenziale', table(['Cassa', { t: 'Aliquota', n: 1 }, { t: 'Imponibile', n: 1 }, { t: 'Contributo', n: 1 }, { t: 'IVA', n: 1 }, 'Ritenuta'], cassaRows));

    /* riepilogo IVA */
    let totImp = 0, totIva = 0, splitIva = 0;
    const riep = all(body, 'DatiBeniServizi/DatiRiepilogo');
    const riepRows = riep.map(r => {
      totImp += toNum(txt(r, 'ImponibileImporto')); totIva += toNum(txt(r, 'Imposta'));
      if (txt(r, 'EsigibilitaIVA') === 'S') splitIva += toNum(txt(r, 'Imposta'));
      const nat = txt(r, 'Natura');
      return `<tr><td>${pct(txt(r, 'AliquotaIVA'))}${nat ? ` <span class="code">${esc(nat)}</span>` : ''}${nat && T.N[nat] ? `<div class="extra">${esc(T.N[nat])}</div>` : ''}</td>
        <td>${esc(T.ESI[txt(r, 'EsigibilitaIVA')] || txt(r, 'EsigibilitaIVA'))}${txt(r, 'RiferimentoNormativo') ? `<div class="extra">${esc(txt(r, 'RiferimentoNormativo'))}</div>` : ''}</td>
        <td class="n">${m(txt(r, 'SpeseAccessorie'))}</td><td class="n">${m(txt(r, 'Arrotondamento'))}</td>
        <td class="n">${m(txt(r, 'ImponibileImporto'))}</td><td class="n">${m(txt(r, 'Imposta'))}</td></tr>`;
    });
    h += section('Riepilogo IVA', table(['Aliquota / Natura', 'Esigibilità / Rif. normativo', { t: 'Spese acc.', n: 1 }, { t: 'Arrot.', n: 1 }, { t: 'Imponibile', n: 1 }, { t: 'Imposta', n: 1 }], riepRows));

    /* ritenute */
    let totRit = 0;
    const ritRows = kids(dgd, 'DatiRitenuta').map(r => {
      totRit += toNum(txt(r, 'ImportoRitenuta'));
      return `<tr><td>${dec('RT', txt(r, 'TipoRitenuta'))}</td><td class="n">${pct(txt(r, 'AliquotaRitenuta'))}</td><td class="c">${esc(txt(r, 'CausalePagamento'))}</td><td class="n">${m(txt(r, 'ImportoRitenuta'))}</td></tr>`;
    });
    h += section('Ritenute d\'acconto e contributi', table(['Tipo', { t: 'Aliquota', n: 1 }, 'Causale (CU)', { t: 'Importo', n: 1 }], ritRows));

    /* bollo, sconti documento */
    const bollo = one(dgd, 'DatiBollo');
    const scDoc = kids(dgd, 'ScontoMaggiorazione').map(s => (txt(s, 'Tipo') === 'MG' ? 'Maggiorazione ' : 'Sconto ') + (txt(s, 'Percentuale') ? qty(txt(s, 'Percentuale')) + '%' : m(txt(s, 'Importo')) + ' ' + curSym)).join(', ');

    const vp = veicoliPairs(one(body, 'DatiVeicoli'));
    if (vp.length) h += section('Mezzi di trasporto nuovi (art. 38 DL 331/93)', `<div class="kvbox">${vp.map(([l, v]) => kv(l, v)).join('')}</div>`);

    /* pagamenti */
    let totPag = 0, hasPag = false;
    const pagBlocks = kids(body, 'DatiPagamento');
    const pagRows = [];
    for (const p of pagBlocks) {
      for (const d of kids(p, 'DettaglioPagamento')) {
        hasPag = true; totPag += toNum(txt(d, 'ImportoPagamento'));
        const banca = [txt(d, 'IstitutoFinanziario'), txt(d, 'ABI') && 'ABI ' + txt(d, 'ABI'), txt(d, 'CAB') && 'CAB ' + txt(d, 'CAB'), txt(d, 'BIC') && 'BIC ' + txt(d, 'BIC')].filter(Boolean).join(' · ');
        pagRows.push(`<tr><td>${dec('MP', txt(d, 'ModalitaPagamento'))}<div class="extra">${esc(T.TP[txt(p, 'CondizioniPagamento')] || txt(p, 'CondizioniPagamento'))}</div></td>
          <td>${date(txt(d, 'DataScadenzaPagamento'))}</td>
          <td>${txt(d, 'IBAN') ? `<span class="iban">${esc(txt(d, 'IBAN'))}</span>` : ''}${banca ? `<div class="extra">${esc(banca)}</div>` : ''}${txt(d, 'Beneficiario') ? `<div class="extra">Beneficiario: ${esc(txt(d, 'Beneficiario'))}</div>` : ''}${txt(d, 'CodicePagamento') ? `<div class="extra">Cod. pagamento: ${esc(txt(d, 'CodicePagamento'))}</div>` : ''}${payExtras(d).map(x => `<div class="extra">${x}</div>`).join('')}</td>
          <td class="n">${m(txt(d, 'ImportoPagamento'))}</td></tr>`);
      }
    }
    h += section('Modalità di pagamento', table(['Modalità', 'Scadenza', 'Coordinate', { t: 'Importo', n: 1 }], pagRows));

    /* totali */
    const totDocXml = txt(dgd, 'ImportoTotaleDocumento');
    const totDoc = totDocXml ? toNum(totDocXml) : totImp + totIva;
    const netto = totDoc - totRit - splitIva;
    let tot = '<div class="totals">';
    tot += `<div class="tr"><span>Totale imponibile</span><b>${money(totImp)} ${curSym}</b></div>`;
    tot += `<div class="tr"><span>Totale IVA</span><b>${money(totIva)} ${curSym}</b></div>`;
    if (bollo) tot += `<div class="tr"><span>Bollo${txt(bollo, 'BolloVirtuale') === 'SI' ? ' (virtuale)' : ''}</span><b>${m(txt(bollo, 'ImportoBollo'))} ${curSym}</b></div>`;
    if (scDoc) tot += `<div class="tr"><span>Sconti/maggiorazioni</span><b>${scDoc}</b></div>`;
    if (txt(dgd, 'Arrotondamento')) tot += `<div class="tr"><span>Arrotondamento</span><b>${m(txt(dgd, 'Arrotondamento'))} ${curSym}</b></div>`;
    tot += `<div class="tr big"><span>Totale documento${totDocXml ? '' : ' <span class="code" title="Campo ImportoTotaleDocumento assente: calcolato come imponibile + IVA">calcolato</span>'}</span><b>${money(totDoc)} ${curSym}</b></div>`;
    if (totRit) tot += `<div class="tr"><span>Ritenute / contributi</span><b>− ${money(totRit)} ${curSym}</b></div>`;
    if (splitIva) tot += `<div class="tr"><span>IVA in scissione dei pagamenti</span><b>− ${money(splitIva)} ${curSym}</b></div>`;
    if (totRit || splitIva || hasPag) {
      const np = hasPag ? totPag : netto;
      tot += `<div class="tr net"><span>Netto a pagare</span><b>${money(np)} ${curSym}</b></div>`;
      if (hasPag && Math.abs(totPag - netto) > 0.009) tot += `<div class="warn">Attenzione: la somma delle rate (${money(totPag)}) differisce dal netto calcolato (${money(netto)}).</div>`;
    }
    tot += '</div>';
    h += tot;

    /* allegati */
    const att = kids(body, 'Allegati').map(a => {
      const name = txt(a, 'NomeAttachment') || 'allegato';
      const fmt = (txt(a, 'FormatoAttachment') || '').toLowerCase();
      const mime = fmt === 'pdf' || /\.pdf$/i.test(name) ? 'application/pdf' : 'application/octet-stream';
      const b64 = txt(a, 'Attachment').replace(/\s+/g, '');
      const size = Math.round(b64.length * 3 / 4 / 1024);
      return `<li><a class="att" data-mime="${mime}" data-name="${esc(name)}" data-b64="${esc(b64)}" href="#">${esc(name)}</a> <span class="code">${esc(fmt || '?')} · ${size} KB</span>${txt(a, 'AlgoritmoCompressione') ? ` <span class="code">compresso ${esc(txt(a, 'AlgoritmoCompressione'))}</span>` : ''}${txt(a, 'DescrizioneAttachment') ? ' – ' + esc(txt(a, 'DescrizioneAttachment')) : ''}</li>`;
    });
    if (att.length) h += section('Allegati', `<ul class="atts">${att.join('')}</ul>`);

    const unk = unknownPairs(body, dg, one(body, 'DatiBeniServizi'));
    if (unk.length) h += section('Altri dati', `<div class="kvbox">${unk.map(([l, v]) => kv(l, v)).join('')}</div>`);

    return `<article class="body">${h}</article>`;
  }

  function cedenteKey(doc) {
    const root = doc.getElementsByTagNameNS('*', 'FatturaElettronica')[0];
    const da = one(root, 'FatturaElettronicaHeader/CedentePrestatore/DatiAnagrafici');
    return idIva(da) || txt(da, 'CodiceFiscale') || 'default';
  }

  function render(doc, opts) {
    opts = opts || {};
    const root = doc.documentElement && doc.documentElement.localName === 'FatturaElettronica'
      ? doc.documentElement
      : doc.getElementsByTagNameNS('*', 'FatturaElettronica')[0];
    if (!root) throw new Error('Il file non contiene una FatturaElettronica.');
    const header = one(root, 'FatturaElettronicaHeader');
    const dt = one(header, 'DatiTrasmissione');
    const bodies = kids(root, 'FatturaElettronicaBody');

    let h = '<div class="fattura">';
    if (opts.logo) h += `<div class="logo-band"><img class="logo logo-add" src="${esc(opts.logo)}" alt="Logo" title="Clicca per cambiare il logo"><button class="logo-x" type="button" title="Rimuovi il logo">Rimuovi logo</button></div>`;
    else if (opts.logoSlot) h += `<div class="logo-band logo-empty"><button class="logo-add logo-ph" type="button">+ Aggiungi il logo del fornitore<span>PNG, JPG o SVG · non compare in stampa finché non lo carichi</span></button></div>`;
    h += '<div class="parties">';
    h += partyCard('Cedente / prestatore (fornitore)', one(header, 'CedentePrestatore'), true);
    h += partyCard('Cessionario / committente (cliente)', one(header, 'CessionarioCommittente'), false);
    h += '</div>';
    const terzo = one(header, 'TerzoIntermediarioOSoggettoEmittente');
    const sogg = txt(header, 'SoggettoEmittente');
    if (terzo || sogg) {
      const da = one(terzo, 'DatiAnagrafici');
      h += `<div class="terzo">${terzo ? `<b>Terzo intermediario:</b> ${esc(nome(one(da, 'Anagrafica')))} ${idIva(da) ? '· P.IVA ' + esc(idIva(da)) : ''}` : ''}${sogg ? ` · <b>Soggetto emittente:</b> ${esc(T.SE[sogg] || sogg)}` : ''}</div>`;
    }
    const rapp = repInfo(one(header, 'RappresentanteFiscale'));
    if (rapp) h += `<div class="terzo"><b>Rappresentante fiscale del cedente:</b> ${esc(rapp.nome)}${rapp.iva ? ' · P.IVA ' + esc(rapp.iva) : ''}${rapp.cf ? ' · CF ' + esc(rapp.cf) : ''}</div>`;
    const unkH = unknownPairs(root, header);
    if (unkH.length) h += section('Altri dati di testata', `<div class="kvbox">${unkH.map(([l, v]) => kv(l, v)).join('')}</div>`);
    bodies.forEach((b, i) => { h += renderBody(b, header, i, bodies.length); });
    const ct = one(dt, 'ContattiTrasmittente');
    h += `<footer>Formato ${esc(root.getAttribute('versione') || txt(dt, 'FormatoTrasmissione'))} · Progressivo invio ${esc(txt(dt, 'ProgressivoInvio'))} · Trasmittente ${esc(txt(dt, 'IdTrasmittente/IdPaese'))}${esc(txt(dt, 'IdTrasmittente/IdCodice'))}${ct ? ' · Contatti trasmittente: ' + esc([txt(ct, 'Telefono'), txt(ct, 'Email')].filter(Boolean).join(' · ')) : ''}</footer>`;
    h += '</div>';
    return h;
  }

  /* XML indentato per la vista "XML originale" */
  function prettyXml(node, depth) {
    depth = depth || 0;
    const pad = '  '.repeat(depth);
    if (node.nodeType === 3) { const t = node.textContent.trim(); return t ? pad + esc(t) + '\n' : ''; }
    if (node.nodeType !== 1) return '';
    const attrs = Array.from(node.attributes).map(a => ` <span class="xa">${esc(a.name)}</span>="<span class="xv">${esc(a.value)}</span>"`).join('');
    const open = `<span class="xt">&lt;${esc(node.nodeName)}</span>${attrs}<span class="xt">&gt;</span>`;
    const close = `<span class="xt">&lt;/${esc(node.nodeName)}&gt;</span>`;
    const children = Array.from(node.childNodes).filter(c => c.nodeType === 1 || (c.nodeType === 3 && c.textContent.trim()));
    if (!children.length) return pad + open + close + '\n';
    if (children.length === 1 && children[0].nodeType === 3) {
      let t = children[0].textContent.trim();
      if (t.length > 200) t = t.slice(0, 200) + '… [' + t.length + ' caratteri]';
      return pad + open + `<span class="xx">${esc(t)}</span>` + close + '\n';
    }
    return pad + open + '\n' + children.map(c => prettyXml(c, depth + 1)).join('') + pad + close + '\n';
  }

  /* Scelta logo: apre il selettore file, ridimensiona a max 800px, restituisce un data URL */
  function pickLogo() {
    return new Promise((resolve, reject) => {
      const XH = 'http://www.w3.org/1999/xhtml';
      const inp = document.createElementNS(XH, 'input');
      inp.type = 'file'; inp.accept = 'image/png,image/jpeg,image/svg+xml,image/webp,image/gif';
      inp.style.display = 'none';
      document.body.appendChild(inp);
      inp.addEventListener('change', () => {
        const f = inp.files[0]; inp.remove();
        if (!f) return;
        const fr = new FileReader();
        fr.onerror = () => reject(fr.error);
        fr.onload = () => {
          const url = fr.result;
          if (/^data:image\/svg/.test(url)) return resolve(url);
          const img = document.createElementNS(XH, 'img');
          img.onload = () => {
            const k = Math.min(1, 800 / Math.max(img.naturalWidth, img.naturalHeight));
            if (k === 1 && url.length < 400000) return resolve(url);
            const c = document.createElementNS(XH, 'canvas');
            c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            resolve(c.toDataURL('image/png'));
          };
          img.onerror = () => reject(new Error('Immagine non valida'));
          img.src = url;
        };
        fr.readAsDataURL(f);
      });
      inp.click();
    });
  }

  /* Gestione click su allegati (base64 -> download) */
  function b64ToBytes(b64) {
    const bin = atob(b64);
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }

  /* Allegati: ogni link diventa un vero link di download (funziona anche con
     "Salva link con nome"). opts.open: gestisce tutti gli allegati (pagine dell'estensione);
     opts.openPdf: gestisce solo i PDF (anteprime dei portali). */
  function bindAttachments(rootEl, opts) {
    opts = opts || {};
    rootEl.querySelectorAll('a.att').forEach(a => {
      const name = a.dataset.name || 'allegato', mime = a.dataset.mime || 'application/octet-stream', b64 = a.dataset.b64 || '';
      const isPdf = mime === 'application/pdf';
      let url = null;
      try {
        if (b64) {
          url = URL.createObjectURL(new Blob([b64ToBytes(b64)], { type: mime }));
          a.setAttribute('href', url);
          a.setAttribute('download', name);
        }
      } catch (err) { url = null; }
      a.title = !url ? 'Allegato vuoto o non valido' : isPdf ? 'Apri la copia PDF in una nuova scheda' : 'Scarica l\'allegato';
      a.addEventListener('click', e => {
        if (!url) { e.preventDefault(); alert('Allegato vuoto o non valido.'); return; }
        if (opts.open) { e.preventDefault(); opts.open(name, b64, url, mime, isPdf); }
        else if (isPdf && opts.openPdf) { e.preventDefault(); opts.openPdf(name, b64, url); }
      });
    });
  }

  const CSS = `
  :root{--ink:#1d2430;--muted:#6b7380;--line:#e2e5ea;--soft:#f5f6f8;--accent:#337ab7;--accentSoft:#eaf2fa}
  *{box-sizing:border-box}
  html,body{margin:0;background:#eceef1;color:var(--ink);font:14px/1.45 -apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
  .fe-toolbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:10px 20px;background:var(--accent);color:#fff}
  .fe-toolbar .t{font-weight:600;flex:1}
  .fe-toolbar button,.fe-toolbar label{font:inherit;font-size:13px;background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:6px;padding:6px 12px;cursor:pointer}
  .fe-toolbar button:hover,.fe-toolbar label:hover{background:rgba(255,255,255,.26)}
  .fe-page{max-width:1080px;margin:20px auto 40px;background:#fff;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,.08),0 8px 24px rgba(0,0,0,.05);padding:28px 32px}
  .logo-band{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 0 18px;margin-bottom:18px;border-bottom:3px solid var(--accent)}
  .logo{max-height:90px;max-width:320px;object-fit:contain}
  .logo.logo-add{cursor:pointer}
  .logo-ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:260px;height:90px;font:inherit;font-size:14px;font-weight:600;color:var(--accent);background:var(--accentSoft);border:2px dashed var(--accent);border-radius:8px;cursor:pointer}
  .logo-ph span{font-size:11px;font-weight:400;color:var(--muted)}
  .logo-ph:hover{background:#dbe8f5}
  .logo-x{font:inherit;font-size:12px;color:var(--muted);background:none;border:1px solid var(--line);border-radius:6px;padding:4px 10px;cursor:pointer}
  .logo-x:hover{color:#c0392b;border-color:#c0392b}
  .parties{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .party{border:1px solid var(--line);border-radius:8px;padding:14px 16px}
  .role{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--accent);font-weight:700}
  .pname{font-size:17px;font-weight:650;margin:4px 0 8px}
  .kv{display:flex;gap:10px;padding:2px 0}
  .kv>span{flex:0 0 130px;color:var(--muted);font-size:12.5px}
  .kv>div{flex:1;min-width:0;overflow-wrap:anywhere}
  .kvbox{border:1px solid var(--line);border-radius:8px;padding:10px 16px}
  .kvbox .kv>span{flex-basis:200px}
  .terzo{margin-top:10px;font-size:13px;color:var(--muted)}
  .terzo b{color:var(--ink);font-weight:600}
  .body{margin-top:22px;padding-top:4px}
  .body+.body{border-top:3px double var(--line);margin-top:32px;padding-top:24px}
  .dochead{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;background:var(--accentSoft);border-radius:8px;padding:14px 18px}
  .doctype{font-size:20px;font-weight:700}
  .docnum{font-size:15px;margin-top:2px}
  .docmeta .kv>span{flex-basis:140px}
  .code{display:inline-block;font-size:11px;font-weight:500;color:var(--muted);background:var(--soft);border:1px solid var(--line);border-radius:4px;padding:0 5px;vertical-align:1px}
  section{margin-top:22px}
  h3{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:0 0 8px;font-weight:700}
  table{width:100%!important;min-width:0!important;max-width:100%;margin:0!important;border-collapse:collapse;font-family:inherit!important;font-size:13px!important;color:inherit;white-space:normal}
  th,td{font-family:inherit;white-space:normal}
  th{text-align:left;font-size:11.5px;font-weight:600;color:var(--muted);background:var(--soft);padding:7px 8px;border-bottom:1px solid var(--line)}
  td{padding:7px 8px;border-bottom:1px solid var(--line);vertical-align:top}
  .n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
  .c{text-align:center}
  .lines td.desc{width:40%}
  .extra{font-size:11.5px;color:var(--muted);margin-top:2px}
  .causale{margin:0;padding:10px 14px;background:var(--soft);border-radius:6px}
  .iban{font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.03em}
  .totals{margin:22px 0 0 auto;max-width:400px;border:1px solid var(--line);border-radius:8px;overflow:hidden}
  .tr{display:flex;justify-content:space-between;gap:12px;padding:7px 14px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
  .tr:last-child{border-bottom:0}
  .tr span{color:var(--muted)}
  .tr.big{background:var(--soft);font-size:15px}
  .tr.big span{color:var(--ink);font-weight:600}
  .tr.net{background:var(--accent);color:#fff;font-size:16px}
  .tr.net span{color:#fff;font-weight:600}
  .warn{padding:8px 14px;background:#fff6e0;color:#7a5600;font-size:12px}
  .atts{margin:0;padding-left:18px}
  a{color:var(--accent)}
  footer{margin-top:28px;font-size:11.5px;color:var(--muted);text-align:center}
  .fe-xml{max-width:1080px;margin:20px auto 40px;background:#1e1f24;color:#d6d8dd;border-radius:10px;padding:20px 24px;font:12.5px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre;overflow:auto}
  .xt{color:#7cc4ff}.xa{color:#f0b37e}.xv{color:#a5d6a7}.xx{color:#fff}
  .fe-error{max-width:700px;margin:40px auto;padding:20px;background:#fff;border-left:4px solid #c0392b;border-radius:6px}
  @media (max-width:760px){.parties{grid-template-columns:1fr}.dochead{flex-direction:column}.fe-page{padding:18px}}
  @media print{
    html,body{background:#fff}
    .fe-toolbar,.fe-xml,.logo-x,.logo-empty{display:none!important}
    .fe-page{box-shadow:none;margin:0;max-width:none;padding:0;border-radius:0}
    .tr.net{background:#fff;color:#000;border-top:2px solid #000}.tr.net span{color:#000}
    tr,.party,.totals{break-inside:avoid}
  }`;

  /* ================= STILE CLASSICO ================= */
  const lc = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : '';
  const cd = (tab, code, lower) => { if (!code) return ''; const d = T[tab][code]; return esc(code) + (d ? ' ' + esc(lower ? lc(d) : d) : ''); };
  const line = (label, val) => val ? `<div>${esc(label)}: ${val}</div>` : '';
  const aTable = (heads, rows, widths) => `<table class="at"><thead><tr>${heads.map((h, i) => `<th${widths && widths[i] ? ` style="width:${widths[i]}"` : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.join('') : `<tr>${heads.map(() => '<td>&nbsp;</td>').join('')}</tr>`}</tbody></table>`;
  const r = cells => `<tr>${cells.map(c => typeof c === 'object' ? `<td class="${c.c || ''}">${c.v}</td>` : `<td>${c}</td>`).join('')}</tr>`;
  const N = v => ({ v, c: 'r' });
  const pairsTable = (title, pairs) => `<table class="at"><thead><tr><th colspan="2">${esc(title)}</th></tr></thead><tbody>${pairs.map(([l, v]) => `<tr><td style="width:30%">${esc(l)}</td><td>${v}</td></tr>`).join('')}</tbody></table>`;

  function assoParty(title, el, isCed) {
    if (!el) return '';
    const da = one(el, 'DatiAnagrafici'), an = one(da, 'Anagrafica'), s = one(el, 'Sede');
    let h = `<div class="ah">${esc(title)}</div><div class="ab">`;
    h += line('Identificativo fiscale ai fini IVA', esc(idIva(da)));
    h += line('Codice fiscale', esc(txt(da, 'CodiceFiscale')));
    if (txt(an, 'Denominazione')) h += line('Denominazione', esc(txt(an, 'Denominazione')));
    else { h += line('Cognome', esc(txt(an, 'Cognome'))); h += line('Nome', esc(txt(an, 'Nome'))); }
    for (const [l, v] of anagExtra(da)) h += line(l, v);
    if (isCed) h += line('Regime fiscale', cd('RF', txt(da, 'RegimeFiscale'), true));
    if (s) {
      h += line('Indirizzo', esc([txt(s, 'Indirizzo'), txt(s, 'NumeroCivico')].filter(Boolean).join(' ')));
      h += `<div>Comune: ${esc(txt(s, 'Comune'))}${txt(s, 'Provincia') ? ' Provincia: ' + esc(txt(s, 'Provincia')) : ''}</div>`;
      h += `<div>Cap: ${esc(txt(s, 'CAP'))} Nazione: ${esc(txt(s, 'Nazione'))}</div>`;
    }
    const so = one(el, 'StabileOrganizzazione');
    if (so) h += line('Stabile organizzazione', esc([txt(so, 'Indirizzo'), txt(so, 'NumeroCivico'), txt(so, 'CAP'), txt(so, 'Comune'), txt(so, 'Provincia'), txt(so, 'Nazione')].filter(Boolean).join(' ')));
    if (isCed) {
      const rea = one(el, 'IscrizioneREA');
      if (rea) {
        h += line('Ufficio REA', esc(txt(rea, 'Ufficio'))) + line('Numero REA', esc(txt(rea, 'NumeroREA')));
        h += line('Capitale sociale', money(txt(rea, 'CapitaleSociale')));
        h += line('Socio unico', esc(txt(rea, 'SocioUnico') ? txt(rea, 'SocioUnico') + ' ' + lc(T.SU[txt(rea, 'SocioUnico')] || '') : ''));
        h += line('Stato liquidazione', esc(txt(rea, 'StatoLiquidazione') ? txt(rea, 'StatoLiquidazione') + ' ' + lc(T.SL[txt(rea, 'StatoLiquidazione')] || '') : ''));
      }
      const c = one(el, 'Contatti');
      h += line('Telefono', esc(txt(c, 'Telefono'))) + line('Fax', esc(txt(c, 'Fax'))) + line('Email', esc(txt(c, 'Email')));
      h += line('Riferimento amministrazione', esc(txt(el, 'RiferimentoAmministrazione')));
    }
    h += '</div>';
    const rf = !isCed && repInfo(one(el, 'RappresentanteFiscale'));
    if (rf) h += `<div class="ah">Rappresentante fiscale</div><div class="ab">${line('Identificativo fiscale ai fini IVA', esc(rf.iva))}${line('Denominazione', esc(rf.nome))}</div>`;
    return h;
  }

  function assoBody(body, header) {
    const dg = one(body, 'DatiGenerali'), dgd = one(dg, 'DatiGeneraliDocumento');
    const dt = one(header, 'DatiTrasmissione');
    let h = '';

    h += aTable(['Tipologia documento', 'Art. 73', 'Numero documento', 'Data documento', 'Codice destinatario'],
      [r([cd('TD', txt(dgd, 'TipoDocumento'), true), { v: esc(txt(dgd, 'Art73')), c: 'c' }, { v: esc(txt(dgd, 'Numero')), c: 'c' }, { v: date(txt(dgd, 'Data')), c: 'c' }, { v: esc(txt(dt, 'CodiceDestinatario')) + (txt(dt, 'PECDestinatario') ? '<br>' + esc(txt(dt, 'PECDestinatario')) : ''), c: 'c' }])],
      ['28%', '7%', '27%', '12%', '26%']);

    const caus = all(dgd, 'Causale').map(c => esc(c.textContent.trim())).join(' ');
    if (caus) h += aTable(['Causale'], [r([caus])]);

    /* documenti collegati */
    const refRows = [];
    for (const [tag, label] of [['DatiOrdineAcquisto', 'Ordine di acquisto'], ['DatiContratto', 'Contratto'], ['DatiConvenzione', 'Convenzione'], ['DatiRicezione', 'Ricezione'], ['DatiFattureCollegate', 'Fattura collegata']]) {
      for (const x of kids(dg, tag)) {
        const lines = all(x, 'RiferimentoNumeroLinea').map(y => y.textContent.trim()).join(', ');
        refRows.push(r([esc(label), esc(txt(x, 'IdDocumento')), { v: date(txt(x, 'Data')), c: 'c' }, esc(txt(x, 'NumItem')), esc(txt(x, 'CodiceCommessaConvenzione')), esc(txt(x, 'CodiceCUP')), esc(txt(x, 'CodiceCIG')), esc(lines)]));
      }
    }
    for (const x of kids(dg, 'DatiDDT')) refRows.push(r(['DDT', esc(txt(x, 'NumeroDDT')), { v: date(txt(x, 'DataDDT')), c: 'c' }, '', '', '', '', esc(all(x, 'RiferimentoNumeroLinea').map(y => y.textContent.trim()).join(', '))]));
    const fp = one(dg, 'FatturaPrincipale');
    if (fp) refRows.push(r(['Fattura principale', esc(txt(fp, 'NumeroFatturaPrincipale')), { v: date(txt(fp, 'DataFatturaPrincipale')), c: 'c' }, '', '', '', '', '']));
    if (refRows.length) h += aTable(['Tipo documento', 'Identificativo', 'Data', 'Num. item', 'Commessa/convenzione', 'CUP', 'CIG', 'Rif. linee'], refRows);
    if (salText(dg)) h += aTable(['Stato avanzamento lavori - fase'], [r([salText(dg)])]);
    const trp = trasportoPairs(one(dg, 'DatiTrasporto'));
    if (trp.length) h += pairsTable('Dati relativi al trasporto', trp);

    /* righe */
    const rows = all(body, 'DatiBeniServizi/DettaglioLinee').map(l => {
      const cod = kids(l, 'CodiceArticolo').map(c => esc(txt(c, 'CodiceValore')) + (txt(c, 'CodiceTipo') ? ` (${esc(txt(c, 'CodiceTipo'))})` : '')).join('<br>');
      let desc = esc(txt(l, 'Descrizione')).replace(/\n/g, '<br>');
      if (txt(l, 'DataInizioPeriodo')) desc += `<br><span class="sm">Periodo dal ${date(txt(l, 'DataInizioPeriodo'))} al ${date(txt(l, 'DataFinePeriodo'))}</span>`;
      const ex = [txt(l, 'TipoCessionePrestazione') && cd('TCP', txt(l, 'TipoCessionePrestazione')), txt(l, 'Ritenuta') === 'SI' && 'Soggetta a ritenuta', txt(l, 'RiferimentoAmministrazione') && 'Rif. amministrazione: ' + esc(txt(l, 'RiferimentoAmministrazione'))].filter(Boolean);
      if (ex.length) desc += `<br><span class="sm">${ex.join(' - ')}</span>`;
      for (const a of kids(l, 'AltriDatiGestionali')) desc += `<br><span class="sm">${esc([txt(a, 'TipoDato'), txt(a, 'RiferimentoTesto'), txt(a, 'RiferimentoNumero')].filter(Boolean).join(' '))}${txt(a, 'RiferimentoData') ? ' ' + date(txt(a, 'RiferimentoData')) : ''}</span>`;
      const sc = kids(l, 'ScontoMaggiorazione').map(s => (txt(s, 'Tipo') === 'MG' ? '+' : '-') + (txt(s, 'Percentuale') ? qty(txt(s, 'Percentuale')) + '%' : money(txt(s, 'Importo')))).join('<br>');
      const nat = txt(l, 'Natura');
      return r([cod, desc, N(txt(l, 'Quantita') ? money(txt(l, 'Quantita')) : ''), N(money(txt(l, 'PrezzoUnitario'))), { v: esc(txt(l, 'UnitaMisura')), c: 'c' }, N(sc), N(money(txt(l, 'AliquotaIVA')) + (nat ? ` (${esc(nat)})` : '')), N(money(txt(l, 'PrezzoTotale')))]);
    });
    h += aTable(['Cod. articolo', 'Descrizione', 'Quantità', 'Prezzo unitario', 'UM', 'Sconto o magg.', '%IVA', 'Prezzo totale'], rows, ['13%', '37%', '8%', '9%', '5%', '8%', '7%', '13%']);

    /* cassa previdenziale */
    const cassa = kids(dgd, 'DatiCassaPrevidenziale');
    if (cassa.length) h += aTable(['Dati cassa previdenziale', 'Imponibile', '%Contr.', 'Ritenuta', '%IVA', 'Importo'],
      cassa.map(c => r([cd('TC', txt(c, 'TipoCassa')), N(money(txt(c, 'ImponibileCassa'))), N(money(txt(c, 'AlCassa'))), { v: esc(txt(c, 'Ritenuta')), c: 'c' }, N(money(txt(c, 'AliquotaIVA')) + (txt(c, 'Natura') ? ` (${esc(txt(c, 'Natura'))})` : '')), N(money(txt(c, 'ImportoContributoCassa')))])));

    /* riepiloghi */
    let totImp = 0, totIva = 0;
    const riep = all(body, 'DatiBeniServizi/DatiRiepilogo').map(x => {
      totImp += toNum(txt(x, 'ImponibileImporto')); totIva += toNum(txt(x, 'Imposta'));
      const esi = txt(x, 'EsigibilitaIVA');
      const nat = txt(x, 'Natura');
      let first = esi ? `${esc(esi)} (${esc(lc(T.ESI[esi] || ''))})` : '';
      if (nat) first += (first ? '<br>' : '') + cd('N', nat);
      if (txt(x, 'RiferimentoNormativo')) first += (first ? '<br>' : '') + esc(txt(x, 'RiferimentoNormativo'));
      return `<tr><td colspan="2">${first}</td><td class="r">${money(txt(x, 'AliquotaIVA'))}</td><td class="r">${money(txt(x, 'SpeseAccessorie') || '0')}</td><td class="r">${money(txt(x, 'Arrotondamento'))}</td><td class="r" colspan="2">${money(txt(x, 'ImponibileImporto'))}</td><td class="r">${money(txt(x, 'Imposta'))}</td></tr>`;
    }).join('');
    const bollo = one(dgd, 'DatiBollo');
    const scDoc = kids(dgd, 'ScontoMaggiorazione').map(s => (txt(s, 'Tipo') === 'MG' ? '+' : '-') + (txt(s, 'Percentuale') ? qty(txt(s, 'Percentuale')) + '%' : money(txt(s, 'Importo')))).join(' ');
    const totDoc = txt(dgd, 'ImportoTotaleDocumento') || String(totImp + totIva);
    h += `<table class="at"><thead>
      <tr><th colspan="8" class="ttl">Riepiloghi IVA e totali</th></tr>
      <tr><th colspan="2" style="width:30%">Esigibilità IVA / riferimenti normativi</th><th style="width:8%">%IVA</th><th style="width:12%">Spese accessorie</th><th style="width:6%">Arr.</th><th colspan="2">Totale imponibile</th><th style="width:16%">Totale imposta</th></tr></thead>
      <tbody>${riep}
      <tr class="subh"><th>Importo bollo</th><th colspan="2">Sconto/maggiorazione</th><th></th><th>Arr.</th><th colspan="3">Totale documento</th></tr>
      <tr><td class="r">${bollo ? money(txt(bollo, 'ImportoBollo')) : ''}</td><td colspan="2" class="r">${scDoc}</td><td></td><td class="r">${money(txt(dgd, 'Arrotondamento') || '0')}</td><td colspan="3" class="r">${money(totDoc)}</td></tr>
      </tbody></table>`;

    /* ritenute */
    const rit = kids(dgd, 'DatiRitenuta');
    if (rit.length) h += aTable(['Dati ritenuta d\'acconto', 'Aliquota ritenuta', 'Causale', 'Importo'],
      rit.map(x => r([cd('RT', txt(x, 'TipoRitenuta')), N(money(txt(x, 'AliquotaRitenuta'))), txt(x, 'CausalePagamento') ? esc(txt(x, 'CausalePagamento')) + ' (decodifica come da modello CU)' : '', N(money(txt(x, 'ImportoRitenuta')))])), ['37%', '10%', '38%', '15%']);

    const vp = veicoliPairs(one(body, 'DatiVeicoli'));
    if (vp.length) h += pairsTable('Dati veicoli (art. 38 DL 331/93)', vp);

    /* pagamenti */
    const pag = [];
    for (const p of kids(body, 'DatiPagamento')) for (const d of kids(p, 'DettaglioPagamento')) {
      const det = [txt(d, 'Beneficiario') && 'Beneficiario: ' + txt(d, 'Beneficiario'), txt(d, 'IstitutoFinanziario') && 'Istituto finanziario: ' + txt(d, 'IstitutoFinanziario'), txt(d, 'IBAN') && 'IBAN: ' + txt(d, 'IBAN'), txt(d, 'ABI') && 'ABI: ' + txt(d, 'ABI'), txt(d, 'CAB') && 'CAB: ' + txt(d, 'CAB'), txt(d, 'BIC') && 'BIC: ' + txt(d, 'BIC'), txt(d, 'CodicePagamento') && 'Codice pagamento: ' + txt(d, 'CodicePagamento')].filter(Boolean).map(esc).concat(payExtras(d)).join('<br>');
      pag.push(r([cd('MP', txt(d, 'ModalitaPagamento'), true) + (txt(p, 'CondizioniPagamento') ? '<br><span class="sm">' + cd('TP', txt(p, 'CondizioniPagamento'), true) + '</span>' : ''), det, { v: date(txt(d, 'DataScadenzaPagamento')), c: 'c' }, N(money(txt(d, 'ImportoPagamento')))]));
    }
    h += aTable(['Modalità pagamento', 'Dettagli', 'Scadenze', 'Importo'], pag, ['25%', '40%', '15%', '20%']);

    /* allegati */
    const att = kids(body, 'Allegati');
    if (att.length) h += aTable(['Allegati', 'Formato', 'Descrizione'], att.map(a => {
      const name = txt(a, 'NomeAttachment') || 'allegato', fmt = (txt(a, 'FormatoAttachment') || '').toLowerCase();
      const mime = fmt === 'pdf' || /\.pdf$/i.test(name) ? 'application/pdf' : 'application/octet-stream';
      return r([`<a class="att" href="#" data-mime="${mime}" data-name="${esc(name)}" data-b64="${esc(txt(a, 'Attachment').replace(/\s+/g, ''))}">${esc(name)}</a>`, esc(fmt) + (txt(a, 'AlgoritmoCompressione') ? ' (compresso ' + esc(txt(a, 'AlgoritmoCompressione')) + ')' : ''), esc(txt(a, 'DescrizioneAttachment'))]);
    }));
    const unk = unknownPairs(body, dg, one(body, 'DatiBeniServizi'));
    if (unk.length) h += pairsTable('Altri dati', unk);
    return `<div class="abody">${h}</div>`;
  }

  function renderAsso(doc) {
    const root = doc.documentElement && doc.documentElement.localName === 'FatturaElettronica' ? doc.documentElement : doc.getElementsByTagNameNS('*', 'FatturaElettronica')[0];
    if (!root) throw new Error('Il file non contiene una FatturaElettronica.');
    const header = one(root, 'FatturaElettronicaHeader');
    const terzo = one(header, 'TerzoIntermediarioOSoggettoEmittente');
    const rapp = one(header, 'RappresentanteFiscale');
    let left = assoParty('Cedente/prestatore (fornitore)', one(header, 'CedentePrestatore'), true);
    if (terzo) {
      const da = one(terzo, 'DatiAnagrafici'), an = one(da, 'Anagrafica');
      left += `<div class="ah">Terzo Intermediario</div><div class="ab">${line('Identificativo fiscale ai fini IVA', esc(idIva(da)))}${line('Codice fiscale', esc(txt(da, 'CodiceFiscale')))}${line('Denominazione', esc(nome(an)))}</div>`;
    }
    if (rapp) {
      const ri = repInfo(rapp);
      left += `<div class="ah">Rappresentante fiscale</div><div class="ab">${line('Identificativo fiscale ai fini IVA', esc(ri.iva))}${line('Codice fiscale', esc(ri.cf))}${line('Denominazione', esc(ri.nome))}</div>`;
    }
    const sogg = txt(header, 'SoggettoEmittente');
    if (sogg) left += `<div class="ab" style="margin-top:4px">Soggetto emittente: ${esc(sogg)} ${esc(lc(T.SE[sogg] || ''))}</div>`;
    const right = assoParty('Cessionario/committente (cliente)', one(header, 'CessionarioCommittente'), false);
    let h = `<div class="asso"><table class="parties-a"><tr><td>${left}</td><td>${right}</td></tr></table>`;
    const unkH = unknownPairs(root, header);
    if (unkH.length) h += pairsTable('Altri dati di testata', unkH);
    h += kids(root, 'FatturaElettronicaBody').map(b => assoBody(b, header)).join('<div class="sep"></div>');
    const dt = one(header, 'DatiTrasmissione'), ct = one(dt, 'ContattiTrasmittente');
    h += `<div class="afoot">Versione ${esc(root.getAttribute('versione') || '')} · Progressivo invio ${esc(txt(dt, 'ProgressivoInvio'))} · Trasmittente ${esc(txt(dt, 'IdTrasmittente/IdPaese'))}${esc(txt(dt, 'IdTrasmittente/IdCodice'))}${ct ? ' · ' + esc([txt(ct, 'Telefono'), txt(ct, 'Email')].filter(Boolean).join(' · ')) : ''}</div>`;
    return h + '</div>';
  }

  const CSS_ASSO = `
  body{min-height:100vh}
  body.style-asso{background:#e9e9e9}
  body.style-asso .fe-page{max-width:820px;border-radius:0;padding:22px 20px;box-shadow:0 1px 4px rgba(0,0,0,.15)}
  .asso{font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#000;line-height:1.3}
  .asso table{border-collapse:collapse;width:100%!important;min-width:0!important;margin:0!important;font-family:Arial,Helvetica,sans-serif!important;font-size:12.5px!important;white-space:normal}
  .asso .parties-a{border:2px solid #000}
  .asso .parties-a>tbody>tr>td,.asso .parties-a>tr>td{width:50%;vertical-align:top;padding:4px 14px 8px;border:0}
  .asso .parties-a>tbody>tr>td+td,.asso .parties-a>tr>td+td{border-left:1px solid #000}
  .asso .ah{font-weight:bold;font-size:14px;margin-top:4px}
  .asso .ab{padding-left:16px}
  .asso .at{margin-top:12px!important;border:1px solid #000}
  .asso,.asso *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .asso .at th{background:#d9d9d9;font-size:8px;font-weight:bold;text-transform:uppercase;text-align:center;padding:5px 4px;border:1px solid #888;color:#000;font-family:Arial,Helvetica,sans-serif}
  .asso .at th.ttl{background:#e0f7f7}
  .asso .at td{border:1px solid #888;padding:3px 5px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;white-space:normal}
  .asso .at td.r{text-align:right;white-space:nowrap}
  .asso .at td.c{text-align:center}
  .asso .sm{font-size:11px;color:#333}
  .asso .afoot{margin-top:14px;font-size:10px;color:#555;text-align:center}
  .asso .sep{height:24px;border-bottom:2px dashed #999;margin-bottom:12px}
  .asso a{color:#00e}
  @media print{
    body.style-asso .fe-page{box-shadow:none;padding:0}
    .asso{font-size:11px}
    .asso table{font-size:10.5px!important}
    .asso .at th{font-size:7px}
    .asso .ah{font-size:12px}
    .asso .at,.asso .parties-a,.asso tr{break-inside:avoid}
    @page{size:A4;margin:12mm}
  }`;

  global.FatturaRenderer = { render, renderAsso, cedenteKey, pickLogo, prettyXml, bindAttachments, CSS: CSS + CSS_ASSO };
})(typeof window !== 'undefined' ? window : globalThis);
