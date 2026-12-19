import { $, boton, crear, enfocar, vistas } from "./comun.js";
import { AVES, PARES } from "./aves.js";
import { ambiente, ave } from "./dibujos.js";
import { LECCIONES } from "./lecciones.js";
import { ESPERA, Memoria, buscar, mezclar, puntaje } from "./reglas.js";

const CLAVE = "ecoaves";
let g = { puntos: 0, logros: [] };
try { const x = JSON.parse(localStorage.getItem(CLAVE)); if (Number.isFinite(x?.puntos) && Array.isArray(x.logros)) g = x; } catch { /* sin datos guardados */ }
function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(g)); } catch { /* el navegador no deja guardar */ } $("marca").textContent = `${g.puntos} puntos, ${g.logros.length} de ${LECCIONES.length} logros`; }
const dibujo = (html) => crear("div", { className: "dibujo", innerHTML: html });

// ------------------------------------------------------------ Aves
function pintarAves() {
  const l = buscar(AVES, $("buscar").value);
  $("cuantas").textContent = l.length ? `${l.length} ${l.length === 1 ? "ave" : "aves"}` : "Ninguna ave tiene ese nombre.";
  $("lista").replaceChildren(...l.map((a) => crear("button", { type: "button", className: "ave", onclick: () => ficha(a) }, dibujo(ave(a.dibujo)), crear("strong", {}, a.nombre), crear("em", {}, a.ciencia))));
}
function ficha(a) {
  const h = crear("h2", {}, a.nombre), volver = boton("Volver a la lista", () => { $("ficha").hidden = true; $("catalogo").hidden = false; $("buscar").focus(); }); volver.id = "volver";
  const datos = [["Nombre científico", crear("em", {}, a.ciencia)], ["Orden", a.orden], ["Familia", a.familia], ["Probabilidad de verla", a.ver], ["Dónde encontrarla", a.donde], ["Estado de conservación", a.estado.join(". ") || "Sin categoría de amenaza en las fuentes consultadas"]];
  $("ficha").replaceChildren(crear("div", { className: "dos caja" }, dibujo(ave(a.dibujo)), crear("div", {}, h, crear("p", {}, a.texto), ...(a.autores ? [crear("p", { className: "suave" }, "Descripción de los autores del trabajo.")] : []), crear("dl", {}, ...datos.flatMap(([t, v]) => [crear("dt", {}, t), crear("dd", {}, v)])))), volver);
  $("catalogo").hidden = true; $("ficha").hidden = false; enfocar(h);
}
$("buscar").oninput = pintarAves;

// ------------------------------------------------------------ Lecciones
function menu() {
  $("una").hidden = true; $("indice").hidden = false;
  $("indice").replaceChildren(...LECCIONES.map((l, i) => crear("button", { type: "button", className: "leccion", onclick: () => leer(i) }, crear("strong", {}, l.titulo), crear("span", { className: "suave" }, g.logros.includes(i) ? "★ Logro obtenido" : `${l.preguntas.length} preguntas`))));
}
function poner(...hijos) { const v = boton("Volver a las lecciones", () => { menu(); $("indice").querySelector("button").focus(); }); v.id = "volver-lecciones"; $("indice").hidden = true; $("una").hidden = false; $("una").replaceChildren(...hijos, v); }
function leer(i) {
  const l = LECCIONES[i], h = crear("h3", {}, l.titulo), b = boton("Responder el cuestionario", () => preguntar(i, 0, 0), "principal"); b.id = "empezar";
  poner(h, ...l.parrafos.map((p) => crear("p", {}, p)), crear("p", { className: "fila" }, b)); enfocar(h);
}
function preguntar(i, n, aciertos) {
  const l = LECCIONES[i], [texto, buena, otras, porque] = l.preguntas[n], h = crear("h3", {}, texto), aviso = crear("p"), pie = crear("p"); aviso.setAttribute("role", "status");
  const opciones = crear("div", { className: "opciones" }, ...mezclar([buena, ...otras]).map((o) => boton(o, (e) => {
    const bien = o === buena, total = aciertos + bien;
    for (const b of opciones.children) { b.disabled = true; if (b.textContent === buena) b.classList.add("bien"); }
    if (!bien) e.currentTarget.classList.add("mal");
    aviso.replaceChildren(crear("strong", {}, bien ? "Correcto. " : `La respuesta es: ${buena}. `), porque);
    const ultima = n + 1 === l.preguntas.length, s = boton(ultima ? "Ver el resultado" : "Siguiente", () => (ultima ? terminar(i, total) : preguntar(i, n + 1, total)), "principal"); pie.replaceChildren(s); s.focus();
  })));
  poner(crear("p", { className: "suave" }, `${l.titulo}. Pregunta ${n + 1} de ${l.preguntas.length}`), h, opciones, aviso, pie); enfocar(h);
}
function terminar(i, aciertos) {
  const total = LECCIONES[i].preguntas.length, { puntos, logro } = puntaje(aciertos, total), nuevo = logro && !g.logros.includes(i);
  g.puntos += puntos; if (nuevo) g.logros.push(i); guardar();
  const h = crear("h3", {}, `${aciertos} de ${total} correctas`);
  poner(h, crear("p", {}, `Ganó ${puntos} puntos. ${nuevo ? "★ Obtuvo el logro de esta lección." : logro ? "Ya tenía el logro de esta lección." : "Para obtener el logro hay que acertarlas todas."}`), crear("p", {}, boton(logro ? "Repetir la lección" : "Volver a leer", () => leer(i)))); enfocar(h);
}

// ------------------------------------------------------------ EcoHábitats
let memoria, espera;
const deNombre = (n) => AVES.find((a) => a.nombre === n);
function nueva() { clearTimeout(espera); memoria = new Memoria(PARES); $("hallazgos").replaceChildren(); pintarCartas(); $("estado").textContent = "Abra dos cartas. Busque cada ave y el ambiente donde vive."; }
function pintarCartas() {
  if (!$("cartas").children.length) $("cartas").append(...memoria.cartas.map((_, i) => crear("button", { type: "button", onclick: () => abrir(i) })));
  memoria.cartas.forEach((c, i) => {
    const b = $("cartas").children[i], vista = memoria.abiertas.includes(i) || memoria.halladas.has(c.par), nombre = PARES[c.par][c.tipo === "ave" ? 0 : 1];
    b.className = `carta${vista ? " vista" : ""}${memoria.halladas.has(c.par) ? " hallada" : ""}`; b.dataset.par = c.par;
    b.setAttribute("aria-label", vista ? nombre : `Carta ${i + 1}, cerrada`);
    b.replaceChildren(...(vista ? [dibujo(c.tipo === "ave" ? ave(deNombre(nombre).dibujo) : ambiente(nombre)), crear("span", {}, nombre)] : [crear("span", { className: "dorso" }, "?")]));
  });
}
function abrir(i) {
  const r = memoria.abrir(i);
  if (!r) return;
  pintarCartas();
  if (r === "distintas") { $("estado").textContent = "No son pareja."; espera = setTimeout(() => { memoria.cerrar(); pintarCartas(); }, ESPERA); }
  if (r === "pareja") {
    const [a, b, t] = PARES[memoria.cartas[i].par];
    $("hallazgos").prepend(crear("li", {}, crear("strong", {}, `${a} y ${b.toLowerCase()}. `), t));
    $("estado").textContent = memoria.ganada ? `Encontró las seis parejas en ${memoria.intentos} intentos y ganó ${memoria.puntos} puntos.` : `Pareja encontrada: ${a} y ${b.toLowerCase()}. Lleva ${memoria.puntos} puntos.`;
    if (memoria.ganada) { g.puntos += memoria.puntos; guardar(); }
  }
}
$("otra").onclick = nueva;
$("borrar").onclick = () => { g = { puntos: 0, logros: [] }; guardar(); menu(); $("borrado").textContent = "Avance borrado."; };

guardar(); pintarAves(); nueva();
vistas({ lecciones: menu });
