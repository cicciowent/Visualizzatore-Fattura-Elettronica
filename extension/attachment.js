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
  const out = document.getElementById('out');
  const id = location.hash.slice(1);
  chrome.runtime.sendMessage({ type: 'fe-get-attachment', id }, d => {
    if (!d) { out.innerHTML = '<div class="msg">Allegato non più disponibile: riaprilo dalla fattura.</div>'; return; }
    const bin = atob(d.b64), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([u], { type: d.mime }));
    document.title = d.name;
    document.getElementById('name').textContent = d.name;
    const dl = document.getElementById('dl');
    dl.href = url; dl.download = d.name; dl.style.display = '';
    if (d.mime === 'application/pdf') {
      const f = document.createElement('iframe');
      f.src = url; f.title = d.name;
      out.appendChild(f);
    } else {
      const m = document.createElement('div');
      m.className = 'msg';
      m.textContent = 'Download di "' + d.name + '" avviato. Se non parte, usa il pulsante Scarica.';
      out.appendChild(m);
      dl.click();
    }
  });
})();
