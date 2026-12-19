// Puntos del código original: diez por acierto, logro si no hay errores y cinco por pareja.
export const POR_ACIERTO = 10, POR_PAREJA = 5, ESPERA = 1000;
export const plano = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
export const buscar = (aves, q) => aves.filter((a) => [a.nombre, a.ciencia, a.familia].some((t) => plano(t).includes(plano(q))));
export const mezclar = (l, al = Math.random) => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(al() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const puntaje = (aciertos, total) => ({ puntos: aciertos * POR_ACIERTO, logro: aciertos === total });

/** Memoria de doce cartas: cada ave con su ambiente. */
export class Memoria {
  constructor(pares, al = Math.random) { this.cartas = mezclar(pares.flatMap((_, i) => [{ par: i, tipo: "ave" }, { par: i, tipo: "ambiente" }]), al); this.abiertas = []; this.halladas = new Set(); this.intentos = 0; }
  get puntos() { return this.halladas.size * POR_PAREJA; }
  get ganada() { return this.halladas.size * 2 === this.cartas.length; }
  /** Devuelve "pareja", "distintas", "una" o null si la carta no se puede abrir. */
  abrir(i) {
    if (this.abiertas.length > 1 || this.abiertas.includes(i) || this.halladas.has(this.cartas[i].par)) return null;
    this.abiertas.push(i);
    if (this.abiertas.length === 1) return "una";
    this.intentos++;
    const [a, b] = this.abiertas.map((k) => this.cartas[k].par);
    if (a !== b) return "distintas";
    this.halladas.add(a); this.abiertas = [];
    return "pareja";
  }
  cerrar() { this.abiertas = []; }
}
