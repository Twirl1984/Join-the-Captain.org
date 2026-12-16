// Lauf: node --import tsx --test src/lib/content/__tests__/ki-muster.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { pruefeText, textAusHtml, dreierreihe } from "../ki-muster";

test("[REQ-CONTENT-001] Beteuerungswörter werden gefunden", () => {
  assert.equal(pruefeText("Das lief wirklich gut. Ehrliche Praxis.").length, 2);
});
test("[REQ-CONTENT-001] nicht-nur-sondern-Schema wird gefunden", () => {
  assert.equal(pruefeText("Wir sind nicht nur gesegelt, sondern haben geübt.")[0].id, "nicht-nur-sondern");
});
test("[REQ-CONTENT-001] sauberer Text hat keine Treffer", () => {
  assert.deepEqual(pruefeText("Wir haben auch geübt: Boje über Bord unter Motor."), []);
});
test("[REQ-CONTENT-001] HTML-Tags, Skripte und SVG werden ignoriert", () => {
  const t = textAusHtml('<script>var wirklich=1</script><svg><text>ehrlich</text></svg><p>Hallo&nbsp;Welt</p>');
  assert.deepEqual(pruefeText(t), []);
});
test("[REQ-CONTENT-001] Dreierreihe mit Doppelpunkt wird erkannt", () => {
  assert.equal(dreierreihe("Lange Dünung, wenige Buchten, volle Häfen: Schutz zuerst.").length, 1);
  assert.equal(dreierreihe("Bei Dünung und vollen Häfen zählt zuerst der Schutzplatz.").length, 0);
});
