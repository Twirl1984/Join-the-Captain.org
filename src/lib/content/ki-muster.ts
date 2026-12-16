// ki-muster.ts — Muster-Lint für Reiseblog-Texte (REQ-CONTENT-001).
// Rein, ohne I/O: findet Formulierungen, die nach KI klingen. Die Liste ist
// bewusst klein und konkret (Betreiber-Feedback 2026-12: „klingt sehr nach KI").
// Treffer sind Fehler im Gate; bewusste Ausnahmen stehen in AUSNAHMEN.

export interface Muster { id: string; re: RegExp; hinweis: string }
export interface Treffer { id: string; text: string; hinweis: string }

export const MUSTER: Muster[] = [
  { id: "beteuerung", re: /\b(wirklich\w*|ehrlich\w*|really|honest(ly)?)\b/gi,
    hinweis: "Beteuerungswort: Aussage ohne Versicherung formulieren" },
  { id: "nicht-nur-sondern", re: /\bnicht nur\b[^.]{0,80}\bsondern\b|\bnot just\b[^.]{0,80}\bbut\b/gi,
    hinweis: "„nicht nur … sondern“-Schema" },
  { id: "bis-auf-den-cent", re: /bis auf den cent|down to the cent/gi,
    hinweis: "Floskel: schlicht „abgerechnet“" },
  { id: "hier-steht", re: /\bhier steht\b|\bhere is how\b/gi,
    hinweis: "Meta-Ankündigung statt Inhalt" },
  { id: "eintauchen", re: /\b(eintauchen|tauch\w* ein|dive into|delve|unvergesslich\w*|unforgettable)\b/gi,
    hinweis: "KI-typisches Werbewort" },
];

/** Ausnahmen: bewusst behaltene Sätze (Betreiber-Entscheid). */
export const AUSNAHMEN: RegExp[] = [];

export function textAusHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ");
}

export function pruefeText(text: string): Treffer[] {
  const out: Treffer[] = [];
  for (const m of MUSTER) {
    for (const hit of text.matchAll(m.re)) {
      if (AUSNAHMEN.some((a) => a.test(hit[0]))) continue;
      out.push({ id: m.id, text: hit[0], hinweis: m.hinweis });
    }
  }
  return out;
}

/** Dreierreihen „A, B, C:“ mit Einwort-Gliedern am Satzanfang (Pull-Quote-Muster). */
export function dreierreihe(text: string): string[] {
  return [...text.matchAll(/(?:^|[.!?]\s)([A-ZÄÖÜ][\wäöüß-]+ [\wäöüß-]+, [\wäöüß-]+ [\wäöüß-]+, [\wäöüß-]+ [\wäöüß-]+:)/g)].map((m) => m[1]);
}
