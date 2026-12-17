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
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL('viewer.html') });
});

/* Allegati: la pagina della fattura li passa qui; attachment.html mostra i PDF e scarica gli altri */
const pending = new Map();
const EXT_ORIGIN = chrome.runtime.getURL('');

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || typeof msg !== 'object') return;
  if (msg.type === 'fe-open-attachment' && typeof msg.b64 === 'string' && msg.b64) {
    const id = crypto.randomUUID();
    const mime = msg.mime === 'application/pdf' ? 'application/pdf' : 'application/octet-stream';
    pending.set(id, { name: String(msg.name || 'allegato').slice(0, 200), mime, b64: msg.b64 });
    setTimeout(() => pending.delete(id), 120000);
    const opts = { url: chrome.runtime.getURL('attachment.html#' + id) };
    if (sender.tab) { opts.index = sender.tab.index + 1; opts.windowId = sender.tab.windowId; }
    chrome.tabs.create(opts);
    return;
  }
  if (msg.type === 'fe-open-viewer' && typeof msg.xml === 'string' && msg.xml) {
    const id = crypto.randomUUID();
    pending.set(id, { name: String(msg.name || 'fattura.xml').slice(0, 200), xml: msg.xml, print: !!msg.print });
    setTimeout(() => pending.delete(id), 120000);
    const opts = { url: chrome.runtime.getURL('viewer.html#v=' + id) };
    if (sender.tab) { opts.index = sender.tab.index + 1; opts.windowId = sender.tab.windowId; }
    chrome.tabs.create(opts);
    return;
  }
  if ((msg.type === 'fe-get-attachment' || msg.type === 'fe-get-viewer') && sender.url && sender.url.startsWith(EXT_ORIGIN)) {
    const d = pending.get(msg.id) || null;
    pending.delete(msg.id);
    sendResponse(d);
  }
});
