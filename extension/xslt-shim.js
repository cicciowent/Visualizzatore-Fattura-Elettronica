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
/*
 * Sostituto di XSLTProcessor (rimosso da Chrome) per le anteprime dei portali
 * (es. Agenzia delle Entrate "Anteprima file fattura").
 * Gira nel contesto della pagina; si attiva solo se il browser non ha XSLTProcessor.
 * Non esegue XSLT generico: se l'XML e' una FatturaElettronica la impagina con il
 * renderer dell'estensione, altrimenti segnala l'errore come farebbe il browser.
 */
(function () {
  'use strict';
  if (typeof window.XSLTProcessor === 'function') return;   // browser con XSLT nativo: non tocco nulla
  const R = window.FatturaRenderer;
  if (!R) return;

  /* CSS dell'estensione ristretto al contenitore .fe-scope, per non alterare la pagina del portale */
  let scopedCss = null;
  function getScopedCss() {
    if (scopedCss) return scopedCss;
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(R.CSS);
    const fix = sel => sel.split(',').map(s => {
      s = s.trim();
      if (/^(:root|html|body)\b/.test(s)) return s.replace(/^(:root|html|body)/, '.fe-scope');
      return '.fe-scope ' + s;
    }).join(',');
    const walk = rules => Array.from(rules).map(r => {
      if (r instanceof CSSStyleRule) return fix(r.selectorText) + '{' + r.style.cssText + '}';
      if (r instanceof CSSMediaRule) return '@media ' + r.conditionText + '{' + walk(r.cssRules) + '}';
      return r.cssText;
    }).join('\n');
    scopedCss = walk(sheet.cssRules) +
      '\n.fe-scope{background:transparent!important;min-height:0!important;text-align:left}' +
      '\n.fe-scope .fe-page{margin:0 auto!important;box-shadow:none!important;padding:8px!important;max-width:none!important}';
    return scopedCss;
  }

  /* Se la pagina ha una CSP che blocca <style>, il foglio "costruito" funziona comunque */
  let adopted = false;
  function adoptCss(doc) {
    if (adopted || !doc.adoptedStyleSheets) return;
    try {
      const s = new CSSStyleSheet(); s.replaceSync(getScopedCss());
      doc.adoptedStyleSheets = [...doc.adoptedStyleSheets, s];
      adopted = true;
    } catch (e) { /* ignore */ }
  }

  function buildInto(doc, xml) {
    const root = xml && (xml.documentElement || xml);
    const isFattura = root && (root.localName === 'FatturaElettronica' ||
      (root.getElementsByTagNameNS && root.getElementsByTagNameNS('*', 'FatturaElettronica').length));
    if (!isFattura) throw new Error('XSLTProcessor non disponibile: il documento non e\' una FatturaElettronica.');
    const xmlDoc = xml.nodeType === 9 ? xml : new DOMParser().parseFromString(new XMLSerializer().serializeToString(xml), 'application/xml');
    const inner = R.renderAsso(xmlDoc);   // nei portali (es. ADE) sempre stile classico

    const wrap = doc.createElement('div');
    wrap.className = 'fe-scope style-asso';
    const st = doc.createElement('style');
    st.textContent = getScopedCss();
    wrap.appendChild(st);
    const page = doc.createElement('div');
    page.className = 'fe-page';
    page.innerHTML = inner;
    wrap.appendChild(page);
    R.bindAttachments(page, {
      openPdf: (name, b64, url) => {
        if (!window.open(url, '_blank')) {           // popup bloccato: scarica il file
          const d = doc.createElement('a'); d.href = url; d.download = name; d.click();
        }
      }
    });
    adoptCss(doc);
    return wrap;
  }

  class XSLTProcessor {
    constructor() { this._xsl = null; this._params = {}; }
    importStylesheet(xsl) { this._xsl = xsl; }
    setParameter(ns, name, value) { this._params[name] = value; }
    getParameter(ns, name) { return this._params[name]; }
    removeParameter(ns, name) { delete this._params[name]; }
    clearParameters() { this._params = {}; }
    reset() { this._xsl = null; this._params = {}; }
    transformToFragment(xml, doc) {
      doc = doc || document;
      const frag = doc.createDocumentFragment();
      frag.appendChild(buildInto(doc, xml));
      return frag;
    }
    transformToDocument(xml) {
      const d = document.implementation.createHTMLDocument('Fattura elettronica');
      d.body.appendChild(buildInto(d, xml));
      return d;
    }
  }
  Object.defineProperty(XSLTProcessor, 'name', { value: 'XSLTProcessor' });
  window.XSLTProcessor = XSLTProcessor;
})();
