import test from "node:test";
import assert from "node:assert/strict";
import { AVES, PARES } from "../sitio/aves.js";
import { ambiente, ave } from "../sitio/dibujos.js";
import { LECCIONES } from "../sitio/lecciones.js";
import { Memoria, buscar, puntaje } from "../sitio/reglas.js";

test("las fichas están completas y en orden alfabético", () => {
  assert.equal(AVES.length, 16);
  assert.deepEqual(AVES.filter((a) => a.autores).map((a) => a.nombre), ["Buitre de ciénaga", "Pato brasilero", "Pato colorado"]);
  assert.deepEqual(AVES.map((a) => a.nombre), AVES.map((a) => a.nombre).sort((a, b) => a.localeCompare(b, "es")));
  for (const a of AVES) { for (const k of ["ciencia", "orden", "familia", "ver", "donde", "texto"]) assert.ok(a[k], `${a.nombre}: ${k}`); assert.ok(!/undefined|NaN/.test(ave(a.dibujo)), a.nombre); }
});
test("la búsqueda no exige tildes", () => {
  assert.deepEqual(buscar(AVES, "CIENAGA").map((a) => a.nombre), ["Buitre de ciénaga", "Gallito de ciénaga"]);
  assert.equal(buscar(AVES, "ardeidae").length, 2);
  assert.equal(buscar(AVES, "").length, 16);
});
test("cada lección tiene tres preguntas con opciones distintas", () => {
  assert.equal(LECCIONES.length, 6);
  for (const l of LECCIONES) { assert.equal(l.preguntas.length, 3); for (const [, r, o, e] of l.preguntas) { assert.equal(new Set([r, ...o]).size, 3); assert.ok(e); } }
  assert.deepEqual([puntaje(3, 3), puntaje(2, 3)], [{ puntos: 30, logro: true }, { puntos: 20, logro: false }]);
});
test("la memoria da cinco puntos por pareja", () => {
  for (const [a, b] of PARES) { assert.ok(AVES.some((x) => x.nombre === a)); assert.ok(!ambiente(b).includes("undefined")); }
  const m = new Memoria(PARES), de = (p) => m.cartas.flatMap((c, i) => (c.par === p ? [i] : []));
  assert.equal(m.cartas.length, 12);
  assert.equal(m.abrir(de(0)[0]), "una"); assert.equal(m.abrir(de(0)[0]), null);
  assert.equal(m.abrir(de(1)[0]), "distintas"); assert.equal(m.abrir(de(2)[0]), null);
  m.cerrar();
  for (let p = 0; p < 6; p++) { m.abrir(de(p)[0]); assert.equal(m.abrir(de(p)[1]), "pareja"); }
  assert.ok(m.ganada); assert.equal(m.puntos, 30); assert.equal(m.intentos, 7);
});
