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
(function () {
  'use strict';
  const R = window.FatturaRenderer;
  document.getElementById('fe-css').textContent = R.CSS;
  const $ = id => document.getElementById(id);
  const page = $('fe-page'), xmlBox = $('fe-xml'), drop = $('drop');
  let currentDoc = null, style = 'asso', logos = {};
  try { chrome.storage.local.get(['style', 'logos'], x => { if (!x) return; if (x.style) style = x.style; logos = x.logos || {}; if (currentDoc) draw(); }); } catch (e) { /* ignore */ }
  const saveLogos = () => { try { chrome.storage.local.set({ logos }); } catch (e) { /* ignore */ } };
  function draw() {
    const key = R.cedenteKey(currentDoc);
    document.body.classList.toggle('style-asso', style === 'asso');
    $('fe-style').textContent = style === 'asso' ? 'Stile moderno' : 'Stile classico';
    $('fe-logo').style.display = style === 'asso' ? 'none' : '';
    $('fe-logo').textContent = logos[key] ? 'Cambia logo' : 'Aggiungi logo';
    page.innerHTML = style === 'asso' ? R.renderAsso(currentDoc) : R.render(currentDoc, { logo: logos[key], logoSlot: true });
    R.bindAttachments(page, { open: (name, b64, url, mime) => chrome.runtime.sendMessage({ type: 'fe-open-attachment', name, mime, b64 }) });
    const x = page.querySelector('.logo-x');
    if (x) x.addEventListener('click', () => { delete logos[key]; saveLogos(); draw(); });
    page.querySelectorAll('.logo-add').forEach(b => b.addEventListener('click', addLogo));
  }
  function addLogo() {
    if (!currentDoc) return;
    const key = R.cedenteKey(currentDoc);
    R.pickLogo().then(url => { logos[key] = url; saveLogos(); draw(); }).catch(e => alert('Logo non caricato: ' + e.message));
  }
  $('fe-logo').addEventListener('click', addLogo);

  /* Estrae l'XML da un file .p7m (CAdES, DER o base64) */
  function extractXml(bytes) {
    let latin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) latin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    // p7m codificato in base64
    if (!/FatturaElettronica/.test(latin) && /^\s*MI[A-Za-z0-9+/]/.test(latin)) {
      try { const b = atob(latin.replace(/-----[^-]+-----|\s+/g, '')); return extractXml(Uint8Array.from(b, c => c.charCodeAt(0))); } catch (e) { /* continua */ }
    }
    let start = latin.indexOf('<?xml');
    if (start < 0) { const m = /<([\w.-]+:)?FatturaElettronica[\s>]/.exec(latin); start = m ? m.index : -1; }
    const endRe = /<\/([\w.-]+:)?FatturaElettronica>/g;
    let end = -1, m;
    while ((m = endRe.exec(latin))) end = m.index + m[0].length;
    if (start < 0 || end < 0) throw new Error('Nessuna FatturaElettronica trovata nel file.');
    let chunk = latin.slice(start, end);
    // DER "a blocchi": rimuove le intestazioni OCTET STRING interne (0x04 + lunghezza)
    if (/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(chunk)) chunk = chunk.replace(/\x04\x82[\s\S]{2}|\x04\x81[\s\S]|\x04[\x01-\x7F](?=[\s\S])/g, '');
    const out = Uint8Array.from(chunk, c => c.charCodeAt(0) & 0xFF);
    return new TextDecoder('utf-8').decode(out);
  }

  function show(name, xmlText) {
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    const perr = doc.getElementsByTagName('parsererror')[0];
    if (perr) throw new Error('XML non valido: ' + perr.textContent.slice(0, 300));
    currentDoc = doc;
    draw();
    xmlBox.innerHTML = ''; xmlBox.style.display = 'none'; page.style.display = '';
    $('fe-toggle').textContent = 'Mostra XML';
    drop.style.display = 'none'; $('bar').style.display = '';
    $('fname').textContent = name; document.title = name;
  }

  async function open(file) {
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      let text;
      if (/\.p7m$/i.test(file.name)) text = extractXml(bytes);
      else {
        text = new TextDecoder('utf-8').decode(bytes);
        if (!/<([\w.-]+:)?FatturaElettronica[\s>]/.test(text)) text = extractXml(bytes); // file firmato senza estensione .p7m
      }
      show(file.name, text);
    } catch (e) {
      alert('Impossibile aprire "' + file.name + '":\n' + e.message);
    }
  }

  // Fattura passata da una pagina "sandbox" (es. per stamparla)
  const hv = /^#v=([\w-]+)$/.exec(location.hash);
  if (hv) {
    chrome.runtime.sendMessage({ type: 'fe-get-viewer', id: hv[1] }, d => {
      if (!d) return;
      try { show(d.name, d.xml); if (d.print) setTimeout(() => window.print(), 400); }
      catch (e) { alert('Impossibile aprire la fattura: ' + e.message); }
    });
  }

  for (const id of ['file', 'file2']) $(id).addEventListener('change', e => { if (e.target.files[0]) open(e.target.files[0]); e.target.value = ''; });
  ['dragenter', 'dragover'].forEach(ev => document.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
  document.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f) open(f); });

  $('fe-style').addEventListener('click', () => {
    if (!currentDoc) return;
    style = style === 'asso' ? 'moderno' : 'asso'; draw();
    try { chrome.storage.local.set({ style }); } catch (e) { /* ignore */ }
  });
  $('fe-print').addEventListener('click', () => window.print());
  $('fe-toggle').addEventListener('click', e => {
    if (!currentDoc) return;
    const showXml = xmlBox.style.display === 'none';
    if (showXml && !xmlBox.innerHTML) xmlBox.innerHTML = R.prettyXml(currentDoc.documentElement);
    xmlBox.style.display = showXml ? '' : 'none';
    page.style.display = showXml ? 'none' : '';
    e.target.textContent = showXml ? 'Mostra fattura' : 'Mostra XML';
  });
})();
