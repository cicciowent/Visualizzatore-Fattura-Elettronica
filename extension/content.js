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
/* Sostituisce la vista ad albero di Chrome con la fattura leggibile */
(function () {
  'use strict';
  const ct = (document.contentType || '').toLowerCase();
  if (!ct.includes('xml')) return;                       // solo documenti XML
  const found = document.getElementsByTagNameNS('*', 'FatturaElettronica')[0];
  if (!found) return;

  // Copia pulita dell'XML originale (prima di toccare la pagina)
  found.removeAttribute('data-fe-style');           // per sicurezza: mai aggiunte nostre nell'XML
  const xmlString = new XMLSerializer().serializeToString(found);
  const xmlDoc = new DOMParser().parseFromString(xmlString, 'application/xml');
  const R = window.FatturaRenderer;
  const XHTML = 'http://www.w3.org/1999/xhtml';
  const mk = (tag, props) => Object.assign(document.createElementNS(XHTML, tag), props || {});


  // Svuota il documento e crea una pagina XHTML
  while (document.firstChild) document.removeChild(document.firstChild);
  const html = mk('html'), head = mk('head'), body = mk('body');
  head.appendChild(mk('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }));
  const title = mk('title');
  head.appendChild(title);
  head.appendChild(mk('style', { textContent: R.CSS }));
  html.appendChild(head); html.appendChild(body);
  document.appendChild(html);

  const fileName = decodeURIComponent((location.pathname.split('/').pop() || 'fattura.xml'));
  title.textContent = fileName;

  const importHtml = (target, markup) => {
    const tmp = new DOMParser().parseFromString('<!doctype html><body>' + markup + '</body>', 'text/html');
    for (const n of Array.from(tmp.body.childNodes)) target.appendChild(document.importNode(n, true));
  };

  importHtml(body, `<div class="fe-toolbar"><span class="t"></span>
      <button type="button" id="fe-logo" style="display:none">Aggiungi logo</button>
      <button type="button" id="fe-style">Stile moderno</button>
      <button type="button" id="fe-toggle">Mostra XML</button>
      <button type="button" id="fe-dl">Scarica XML</button>
      <button type="button" id="fe-print">Stampa / PDF</button></div>
    <div class="fe-page" id="fe-page"></div>
    <div class="fe-xml" id="fe-xml" style="display:none"></div>`);
  body.querySelector('.t').textContent = fileName;
  const page = body.querySelector('#fe-page');
  const xmlBox = body.querySelector('#fe-xml');

  let style = 'asso', logos = {};
  const key = R.cedenteKey(xmlDoc);
  const styleBtn = body.querySelector('#fe-style');
  const logoBtn = body.querySelector('#fe-logo');
  function addLogo() { R.pickLogo().then(url => { logos[key] = url; saveLogos(); draw(); }).catch(e => alert('Logo non caricato: ' + e.message)); }
  const saveLogos = () => { try { chrome.storage.local.set({ logos }); } catch (e) { /* ignore */ } };
  const draw = () => {
    while (page.firstChild) page.removeChild(page.firstChild);
    body.classList.toggle('style-asso', style === 'asso');
    styleBtn.textContent = style === 'asso' ? 'Stile moderno' : 'Stile classico';
    logoBtn.style.display = style === 'asso' ? 'none' : '';
    logoBtn.textContent = logos[key] ? 'Cambia logo' : 'Aggiungi logo';
    try {
      importHtml(page, style === 'asso' ? R.renderAsso(xmlDoc) : R.render(xmlDoc, { logo: logos[key], logoSlot: true }));
      R.bindAttachments(page);
      const x = page.querySelector('.logo-x');
      if (x) x.addEventListener('click', () => { delete logos[key]; saveLogos(); draw(); });
      page.querySelectorAll('.logo-add').forEach(b => b.addEventListener('click', addLogo));
    }
    catch (e) { importHtml(page, '<div class="fe-error"><b>Impossibile visualizzare la fattura.</b><br></div>'); page.querySelector('.fe-error').append(String(e.message)); }
  };
  draw();
  try { chrome.storage.local.get(['style', 'logos'], v => { if (!v) return; if (v.style) style = v.style; logos = v.logos || {}; draw(); }); } catch (e) { /* ignore */ }
  logoBtn.addEventListener('click', addLogo);
  styleBtn.addEventListener('click', () => {
    style = style === 'asso' ? 'moderno' : 'asso'; draw();
    try { chrome.storage.local.set({ style }); } catch (e) { /* ignore */ }
  });

  let xmlRendered = false;
  body.querySelector('#fe-toggle').addEventListener('click', e => {
    const showXml = xmlBox.style.display === 'none';
    if (showXml && !xmlRendered) { importHtml(xmlBox, R.prettyXml(xmlDoc.documentElement)); xmlRendered = true; }
    xmlBox.style.display = showXml ? '' : 'none';
    page.style.display = showXml ? 'none' : '';
    e.target.textContent = showXml ? 'Mostra fattura' : 'Mostra XML';
  });
  body.querySelector('#fe-print').addEventListener('click', () => window.print());
  body.querySelector('#fe-dl').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + xmlString], { type: 'application/xml' }));
    const a = mk('a', { href: url, download: fileName });
    body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  });
})();
