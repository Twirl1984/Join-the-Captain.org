// content-lint.ts — Muster-Lint für Reiseblog-Artikel (REQ-CONTENT-001).
// Lauf: npm run content:lint [datei.html …]   (Default: public/reisen/kanaren.html)
import fs from "node:fs";
import path from "node:path";
import { pruefeText, textAusHtml } from "../src/lib/content/ki-muster";

const REPO = path.resolve(import.meta.dirname, "..");
const dateien = process.argv.slice(2).length ? process.argv.slice(2) : ["public/reisen/kanaren.html"];
let fehler = 0;
for (const d of dateien) {
  const abs = path.resolve(REPO, d);
  if (!fs.existsSync(abs)) { console.log(`content-lint: ${d} nicht vorhanden — übersprungen`); continue; }
  const treffer = pruefeText(textAusHtml(fs.readFileSync(abs, "utf8")));
  for (const t of treffer) console.error(`${d}: [${t.id}] „${t.text}“ — ${t.hinweis}`);
  fehler += treffer.length;
}
if (fehler) { console.error(`content-lint: ${fehler} Treffer`); process.exit(1); }
console.log("content-lint: ok");
