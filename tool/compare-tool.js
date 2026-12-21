// Free web comparison for PDF Compare Offline.
// Runs only in this browser: files are read with FileReader-style APIs and
// parsed by a local copy of pdf.js. Nothing is sent anywhere.
import * as pdfjsLib from "./pdfjs/pdf.mjs";

const BASE = new URL("./pdfjs/", import.meta.url).href;
pdfjsLib.GlobalWorkerOptions.workerSrc = BASE + "pdf.worker.mjs";

const PAGE_LIMIT = 3;
const SIZE_LIMIT = 50 * 1024 * 1024;

const T = {
  en: {
    swapped: "Swapped by file date: older on the left.",
    older: "Older version", newer: "Newer version", choose: "Choose PDF", drop: "or drop it here", swap: "Swap",
    reading: "Reading…", notPdf: "This is not a PDF.", empty: "This file is empty.", big: "Over 50 MB: too large for the browser tool.",
    locked: "This PDF is password-protected. It can't be opened here.", broken: "This PDF could not be read.",
    pages: (n) => n === 1 ? "1 page" : n + " pages",
    same: (p) => "No differences in the text of " + p + ".",
    pagesRange: (n) => n === 1 ? "page 1" : "pages 1–" + n,
    summary: (c, p) => (c === 1 ? "1 change" : c + " changes") + " in the text of " + p + ".",
    noText: "No text found on these pages. Scanned pages have no text layer; the app compares them as images.",
    page: (o, n) => o === n ? "Page " + o : "Page " + o + " → " + n,
    added: "Added", removed: "Removed", changed: "Changed",
    limit: (a, b) => "Compared the first " + PAGE_LIMIT + " pages (the files have " + a + " and " + b + ").",
    getApp: "For longer documents, get the app.", again: "Compare other files"
  },
  it: {
    swapped: "Ordine invertito in base alla data dei file: il più vecchio a sinistra.",
    older: "Versione precedente", newer: "Versione nuova", choose: "Scegli PDF", drop: "oppure trascinalo qui", swap: "Scambia",
    reading: "Lettura…", notPdf: "Questo file non è un PDF.", empty: "Il file è vuoto.", big: "Oltre 50 MB: troppo grande per lo strumento nel browser.",
    locked: "Il PDF è protetto da password: qui non si apre.", broken: "Impossibile leggere questo PDF.",
    pages: (n) => n === 1 ? "1 pagina" : n + " pagine",
    same: (p) => "Nessuna differenza nel testo " + p + ".",
    pagesRange: (n) => n === 1 ? "di pagina 1" : "delle pagine 1–" + n,
    summary: (c, p) => (c === 1 ? "1 modifica" : c + " modifiche") + " nel testo " + p + ".",
    noText: "Nessun testo in queste pagine. Le pagine scansionate non hanno testo; l'app le confronta come immagini.",
    page: (o, n) => o === n ? "Pagina " + o : "Pagina " + o + " → " + n,
    added: "Aggiunto", removed: "Tolto", changed: "Cambiato",
    limit: (a, b) => "Confrontate le prime " + PAGE_LIMIT + " pagine (i file ne hanno " + a + " e " + b + ").",
    getApp: "Per documenti più lunghi, scarica l'app.", again: "Confronta altri file"
  },
  de: {
    swapped: "Nach Dateidatum getauscht: die ältere links.",
    older: "Ältere Version", newer: "Neuere Version", choose: "PDF wählen", drop: "oder hierher ziehen", swap: "Tauschen",
    reading: "Wird gelesen…", notPdf: "Das ist keine PDF-Datei.", empty: "Die Datei ist leer.", big: "Über 50 MB: zu groß für das Browser-Werkzeug.",
    locked: "Diese PDF ist passwortgeschützt und lässt sich hier nicht öffnen.", broken: "Diese PDF konnte nicht gelesen werden.",
    pages: (n) => n === 1 ? "1 Seite" : n + " Seiten",
    same: (p) => "Keine Unterschiede im Text " + p + ".",
    pagesRange: (n) => n === 1 ? "von Seite 1" : "der Seiten 1–" + n,
    summary: (c, p) => (c === 1 ? "1 Änderung" : c + " Änderungen") + " im Text " + p + ".",
    noText: "Auf diesen Seiten wurde kein Text gefunden. Gescannte Seiten haben keine Textebene; die App vergleicht sie als Bilder.",
    page: (o, n) => o === n ? "Seite " + o : "Seite " + o + " → " + n,
    added: "Hinzugefügt", removed: "Entfernt", changed: "Geändert",
    limit: (a, b) => "Verglichen wurden die ersten " + PAGE_LIMIT + " Seiten (die Dateien haben " + a + " und " + b + ").",
    getApp: "Für längere Dokumente gibt es die App.", again: "Andere Dateien vergleichen"
  },
  fr: {
    swapped: "Inversés selon la date des fichiers : l'ancien à gauche.",
    older: "Ancienne version", newer: "Nouvelle version", choose: "Choisir un PDF", drop: "ou déposez-le ici", swap: "Inverser",
    reading: "Lecture…", notPdf: "Ce fichier n'est pas un PDF.", empty: "Ce fichier est vide.", big: "Plus de 50 Mo : trop lourd pour l'outil du navigateur.",
    locked: "Ce PDF est protégé par un mot de passe : il ne s'ouvre pas ici.", broken: "Impossible de lire ce PDF.",
    pages: (n) => n === 1 ? "1 page" : n + " pages",
    same: (p) => "Aucune différence dans le texte " + p + ".",
    pagesRange: (n) => n === 1 ? "de la page 1" : "des pages 1 à " + n,
    summary: (c, p) => (c === 1 ? "1 modification" : c + " modifications") + " dans le texte " + p + ".",
    noText: "Aucun texte sur ces pages. Les pages numérisées n'ont pas de couche texte ; l'app les compare comme des images.",
    page: (o, n) => o === n ? "Page " + o : "Page " + o + " → " + n,
    added: "Ajouté", removed: "Supprimé", changed: "Modifié",
    limit: (a, b) => "Comparaison des " + PAGE_LIMIT + " premières pages (les fichiers en ont " + a + " et " + b + ").",
    getApp: "Pour les documents plus longs, téléchargez l'app.", again: "Comparer d'autres fichiers"
  },
  es: {
    swapped: "Intercambiados por fecha de archivo: el más antiguo a la izquierda.",
    older: "Versión anterior", newer: "Versión nueva", choose: "Elegir PDF", drop: "o suéltalo aquí", swap: "Intercambiar",
    reading: "Leyendo…", notPdf: "Este archivo no es un PDF.", empty: "El archivo está vacío.", big: "Más de 50 MB: demasiado grande para la herramienta del navegador.",
    locked: "Este PDF tiene contraseña: aquí no se puede abrir.", broken: "No se ha podido leer este PDF.",
    pages: (n) => n === 1 ? "1 página" : n + " páginas",
    same: (p) => "Ninguna diferencia en el texto " + p + ".",
    pagesRange: (n) => n === 1 ? "de la página 1" : "de las páginas 1–" + n,
    summary: (c, p) => (c === 1 ? "1 cambio" : c + " cambios") + " en el texto " + p + ".",
    noText: "No hay texto en estas páginas. Las páginas escaneadas no tienen capa de texto; la app las compara como imágenes.",
    page: (o, n) => o === n ? "Página " + o : "Página " + o + " → " + n,
    added: "Añadido", removed: "Quitado", changed: "Cambiado",
    limit: (a, b) => "Se han comparado las primeras " + PAGE_LIMIT + " páginas (los archivos tienen " + a + " y " + b + ").",
    getApp: "Para documentos más largos, descarga la app.", again: "Comparar otros archivos"
  }
};

const root = document.getElementById("cmp");
const L = T[(document.documentElement.lang || "en").slice(0, 2)] || T.en;
const STORE = root.dataset.store;
const slots = [null, null]; // {file, doc, pages:[[lines]], numPages}

// ---------- text extraction: one flat list of lines, each knowing its page
// Reads one page past the limit, so text pushed onto page 4 still matches and is not shown as removed.
async function readLines(doc) {
  const out = [];
  const n = Math.min(doc.numPages, PAGE_LIMIT + 1);
  for (let p = 1; p <= n; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    let cur = null, lastY = null;
    const flush = () => { if (cur !== null) { const t = cur.replace(/\s+/g, " ").trim(); if (t) out.push({ page: p, text: t }); } cur = null; };
    for (const it of tc.items) {
      if (!("str" in it)) continue;
      const y = it.transform ? Math.round(it.transform[5]) : lastY;
      if (cur !== null && lastY !== null && Math.abs(y - lastY) > 2) flush();
      if (cur === null) cur = "";
      // pdf.js gives gaps between words as their own " " items
      cur += it.str;
      lastY = y;
      if (it.hasEOL) flush();
    }
    flush();
    page.cleanup();
  }
  return dropRunning(out, n);
}

// Page numbers and running headers/footers: among the first and last two lines of each page,
// the same line (digits ignored) on every page read. Like the app, only from 3 pages up.
function dropRunning(lines, n) {
  if (n < 3) return lines;
  const key = (t) => t.replace(/\d+/g, "#");
  const byPage = new Map();
  for (const l of lines) { if (!byPage.has(l.page)) byPage.set(l.page, []); byPage.get(l.page).push(l); }
  const edge = new Set(), pagesOf = new Map();
  for (const [p, ls] of byPage) ls.forEach((l, i) => { if (i < 2 || i >= ls.length - 2) { edge.add(l); const k = key(l.text); if (!pagesOf.has(k)) pagesOf.set(k, new Set()); pagesOf.get(k).add(p); } });
  return lines.filter(l => !(edge.has(l) && pagesOf.get(key(l.text)).size >= n));
}

// ---------- LCS diff over a sequence (lines or words)
function lcs(a, b, eq) {
  const n = a.length, m = b.length;
  const W = m + 1, dp = new Uint32Array((n + 1) * W);
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i * W + j] = eq(a[i], b[j]) ? dp[(i + 1) * W + j + 1] + 1 : Math.max(dp[(i + 1) * W + j], dp[i * W + j + 1]);
  const ops = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (eq(a[i], b[j])) { ops.push(["=", a[i], b[j]]); i++; j++; }
    else if (dp[(i + 1) * W + j] >= dp[i * W + j + 1]) ops.push(["-", a[i++], null]);
    else ops.push(["+", null, b[j++]]);
  }
  while (i < n) ops.push(["-", a[i++], null]);
  while (j < m) ops.push(["+", null, b[j++]]);
  return ops;
}

// Group runs of -/+ into hunks; pair removed and added lines into "changed" where possible.
function hunks(A, B) {
  const ops = lcs(A, B, (x, y) => x.text === y.text);
  const res = []; let run = null;
  let lastA = A.length ? A[0].page : 1, lastB = B.length ? B[0].page : 1;
  for (const op of ops) {
    if (op[0] === "=") { lastA = op[1].page; lastB = op[2].page; if (run) { res.push(run); run = null; } continue; }
    if (!run) run = { del: [], ins: [], pa: null, pb: null };
    if (op[0] === "-") { run.del.push(op[1]); run.pa = run.pa || op[1].page; }
    else { run.ins.push(op[2]); run.pb = run.pb || op[2].page; }
    run.pa = run.pa || lastA; run.pb = run.pb || lastB;
  }
  if (run) { run.tail = true; res.push(run); }
  for (const h of res) { if (!h.del.length) h.pa = h.pa || lastA; if (!h.ins.length) h.pb = h.pb || lastB; }
  return res;
}

function words(s) { return s.match(/\S+\s*/g) || []; }
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

function redline(delText, insText) {
  const box = el("p", "rl");
  const ops = lcs(words(delText), words(insText), (x, y) => x.trim() === y.trim());
  let k = 0;
  while (k < ops.length) {
    const t = ops[k][0]; let s = "";
    while (k < ops.length && ops[k][0] === t) { s += (t === "+" ? ops[k][2] : ops[k][1]); k++; }
    if (t === "=") box.append(document.createTextNode(s));
    else { const m = el(t === "-" ? "del" : "ins"); m.append(el("span", "sr", (t === "-" ? L.removed : L.added) + ": "), s); box.append(m); }
  }
  return box;
}

// ---------- UI
const result = root.querySelector(".cmp-result");
const live = root.querySelector(".cmp-live");
const slotEls = root.querySelectorAll(".slot");

function setSlotState(i, msg, bad) {
  const s = slotEls[i];
  s.querySelector(".slot-file").textContent = msg;
  s.classList.toggle("bad", !!bad);
  s.classList.toggle("full", !!slots[i] && !bad);
}

const gen = [0, 0];
function announce(msg) { live.textContent = msg; }
async function load(i, file) {
  const tok = ++gen[i];
  slots[i] = null; result.replaceChildren();
  if (!file) return;
  if (file.size === 0) return setSlotState(i, L.empty, true);
  if (file.size > SIZE_LIMIT) return setSlotState(i, L.big, true);
  setSlotState(i, L.reading);
  const buf = new Uint8Array(await file.arrayBuffer());
  if (tok !== gen[i]) return;
  const head = new TextDecoder("latin1").decode(buf.subarray(0, 1024));
  if (head.indexOf("%PDF-") < 0) return setSlotState(i, L.notPdf, true);
  let task;
  try {
    task = pdfjsLib.getDocument({ data: buf, cMapUrl: BASE + "cmaps/", cMapPacked: true,
      standardFontDataUrl: BASE + "standard_fonts/", isEvalSupported: false, disableFontFace: true, useSystemFonts: false });
    const doc = await task.promise;
    const lines = await readLines(doc);
    const numPages = doc.numPages;
    task.destroy();
    if (tok !== gen[i]) return;
    slots[i] = { file, numPages, lines };
    setSlotState(i, file.name + " · " + L.pages(slots[i].numPages));
  } catch (e) {
    if (task) task.destroy();
    if (tok !== gen[i]) return;
    slots[i] = null;
    setSlotState(i, e && e.name === "PasswordException" ? L.locked : L.broken, true);
    return;
  }
  // Older on the left: if both are in and the left one is newer, suggest the order by file date.
  if (slots[0] && slots[1] && slots[0].file.lastModified > slots[1].file.lastModified && !root.dataset.swapped) return swap(true);
  run();
}

function swap(auto) {
  if (gen[0] && gen[1]) { gen[0]++; gen[1]++; } // a read still running is stale after a swap
  slots.reverse();
  root.dataset.swapped = auto ? "" : "1";
  root.dataset.autoswap = auto ? "1" : "";
  for (let i = 0; i < 2; i++) setSlotState(i, slots[i] ? slots[i].file.name + " · " + L.pages(slots[i].numPages) : "", false);
  run();
}

function run() {
  result.replaceChildren();
  if (!slots[0] || !slots[1]) return;
  const A = slots[0].lines, B = slots[1].lines;
  const nShown = Math.min(Math.max(slots[0].numPages, slots[1].numPages), PAGE_LIMIT);
  const range = L.pagesRange(nShown);
  if (!A.length || !B.length) {
    const which = !A.length && !B.length ? "" : (!A.length ? slots[0] : slots[1]).file.name + ": ";
    result.append(el("p", "cmp-sum", which + L.noText));
    announce(which + L.noText);
  } else {
    const cut = slots[0].numPages > PAGE_LIMIT || slots[1].numPages > PAGE_LIMIT;
    // Past the limit the end of the sequence is unreliable: drop the trailing hunk and anything beyond page 3.
    const hs = hunks(A, B).map(h => {
      h.del = h.del.filter(x => x.page <= PAGE_LIMIT); h.ins = h.ins.filter(x => x.page <= PAGE_LIMIT);
      if (h.del.length) h.pa = h.del[0].page; if (h.ins.length) h.pb = h.ins[0].page;
      return h; }).filter(h => h.del.length || h.ins.length);
    const sum = hs.length ? L.summary(hs.length, range) : L.same(range);
    if (root.dataset.autoswap) result.append(el("p", "cmp-note", L.swapped));
    result.append(el("p", "cmp-sum", sum));
    announce(sum);
    let lastKey = "";
    for (const h of hs) {
      const key = h.pa + ">" + h.pb;
      if (key !== lastKey) { result.append(el("h2", "cmp-page", L.page(h.pa, h.pb))); lastKey = key; }
      const item = el("div", "chg");
      if (h.del.length && h.ins.length) {
        item.classList.add("chg-mod");
        item.append(el("span", "chg-k", L.changed), redline(h.del.map(x => x.text).join(" "), h.ins.map(x => x.text).join(" ")));
      } else if (h.ins.length) {
        item.classList.add("chg-add");
        const p = el("p", "rl"); p.append(el("ins", null, h.ins.map(x => x.text).join(" ")));
        item.append(el("span", "chg-k", L.added), p);
      } else {
        item.classList.add("chg-del");
        const p = el("p", "rl"); p.append(el("del", null, h.del.map(x => x.text).join(" ")));
        item.append(el("span", "chg-k", L.removed), p);
      }
      result.append(item);
    }
  }
  if (slots[0].numPages > PAGE_LIMIT || slots[1].numPages > PAGE_LIMIT) {
    const p = el("p", "cmp-limit", L.limit(slots[0].numPages, slots[1].numPages) + " ");
    const a = el("a", null, L.getApp); a.href = STORE; p.append(a);
    result.append(p);
  }
  result.focus({ preventScroll: true });
}

slotEls.forEach((s, i) => {
  const input = s.querySelector("input[type=file]");
  s.querySelector(".slot-k").textContent = i ? L.newer : L.older;
  input.addEventListener("change", () => { root.dataset.swapped = ""; root.dataset.autoswap = ""; load(i, input.files[0]); input.value = ""; });
  s.addEventListener("dragover", (e) => { e.preventDefault(); s.classList.add("over"); });
  s.addEventListener("dragleave", () => s.classList.remove("over"));
  s.addEventListener("drop", (e) => {
    e.preventDefault(); s.classList.remove("over"); root.dataset.swapped = ""; root.dataset.autoswap = "";
    const fs = [...e.dataTransfer.files];
    if (fs.length >= 2) { load(0, fs[0]).then(() => load(1, fs[1])); }
    else if (fs[0]) load(i, fs[0]);
  });
});
root.querySelector(".swap").addEventListener("click", () => swap(false));
// keep the page from opening a PDF dropped just outside a slot
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", (e) => e.preventDefault());
root.classList.add("ready");
