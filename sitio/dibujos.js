// Dibujos esquemáticos hechos para esta página. No son láminas de identificación.
const ojo = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="#111"/>`;
const B = 'stroke="#1f2a24" stroke-opacity=".45" stroke-width="1.2" stroke-linejoin="round"';
const FORMAS = {
  pato(d) {
    const s = d.cuello ?? 0, c = d.cabeza ?? d.cuerpo;
    return `<path d="M8 98q16-5 32 0t32 0 40 0" fill="none" stroke="#5fa3b8" stroke-width="4" stroke-linecap="round"/><path d="M18 74q-8-8-8-12 14 2 22 2 22-8 40 2l8-4q12 6 8 18-6 16-30 16-32 0-40-22z" fill="${d.cuerpo}" ${B}/><path d="M28 84q24 12 54-2-8 14-26 14-20 0-28-12z" fill="${d.vientre}"/><path d="M34 70q18-8 34 2-14 12-34-2z" fill="${d.ala}" ${B}/><path d="M74 72q0-22 4-${30 + s} 14-2 14 8 0 18-2 ${26 + s}z" fill="${c}" ${B}/><circle cx="86" cy="${40 - s}" r="11" fill="${c}" ${B}/><path d="M95 ${37 - s}l16 4q1 5-4 5l-13-2z" fill="${d.pico}" ${B}/>${d.cresta ? `<path d="M94 ${37 - s}q2-12 9-9 4 5 0 12z" fill="${d.cresta}"/>` : ""}${ojo(88, 37 - s)}`;
  },
  grande(d) {
    return `<path d="M50 88l-4 22M66 88l4 22M38 111h14M64 111h14" stroke="${d.patas}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 82q4-34 40-34l20-6q16 10 12 30-6 20-30 20-18 0-42-10z" fill="${d.cuerpo}" ${B}/><path d="M50 82q18 4 32-8-4 18-24 18-8-2-8-10z" fill="${d.vientre}"/><path d="M70 54q2-18 8-26l14 4q-4 14-4 30z" fill="${d.cuerpo}" ${B}/><circle cx="86" cy="26" r="10" fill="${d.cuerpo}" ${B}/><path d="M94 22l12 6-11 4z" fill="${d.pico}" ${B}/><path d="M88 17q2-12 12-14" fill="none" stroke="#d9d2bd" stroke-width="2.4" stroke-linecap="round"/>${ojo(88, 24, 2.4)}`;
  },
  garza(d) {
    const y = d.corta ? 16 : 0, c = d.cabeza ?? d.cuerpo;
    const pico = d.curvo ? `<path d="M86 ${22 + y}q20 2 22 20-10-14-23-13z" fill="${d.pico}" ${B}/>` : `<path d="M86 ${21 + y}l${d.recto ? 14 : 25} 5-${d.recto ? 14 : 25} 3z" fill="${d.pico}" ${B}/>`;
    return `<path d="M50 80l-2 32M62 80l4 32M40 113h14M60 113h14" stroke="${d.patas}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12 80q14-28 44-26 22 0 20 16-4 18-28 18-18 0-36-8z" fill="${d.cuerpo}" ${B}/><path d="M66 66q14-10 6-22-6-12 6-${20 - y}" fill="none" stroke="#1f2a24" stroke-opacity=".45" stroke-width="13.4" stroke-linecap="round"/><path d="M66 66q14-10 6-22-6-12 6-${20 - y}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><circle cx="81" cy="${24 + y}" r="8" fill="${c}" ${B}/>${pico}${ojo(83, 22 + y, 2.2)}${d.pintas ? [[30, 72], [40, 66], [50, 74], [60, 64], [38, 80], [56, 82]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2" fill="#f1e9da"/>`).join("") : ""}`;
  },
  rapaz(d) {
    const c = d.cabeza ?? d.cuerpo;
    return `<path d="M14 104h92" stroke="#7b5a3a" stroke-width="6" stroke-linecap="round"/><path d="M52 88v14M66 88v14" stroke="${d.patas}" stroke-width="5" stroke-linecap="round"/><path d="M34 84l-8 30 18-4 6-20z" fill="${d.cuerpo}" ${B}/><path d="M36 60q0-26 26-26 24 2 22 30-2 28-24 28-24 0-24-32z" fill="${d.vientre}" ${B}/><path d="M36 60q0-22 18-25 6 24-8 55-12-8-10-30z" fill="${d.cuerpo}" ${B}/><circle cx="66" cy="28" r="14" fill="${c}" ${B}/>${d.antifaz ? `<path d="M53 24q14-4 27 2l-2 5q-14-4-26 4z" fill="${d.antifaz}"/>` : ""}<path d="M78 23q14 1 10 16-3-8-11-7z" fill="${d.pico}" ${B}/>${ojo(71, 25, 3)}`;
  },
  percha(d) {
    return `<path d="M10 100q50-8 100 0" fill="none" stroke="#7b5a3a" stroke-width="5" stroke-linecap="round"/><path d="M54 84v13M64 84v13" stroke="#4d463f" stroke-width="3"/><path d="M36 70l-26 22 10 6 30-16z" fill="${d.cuerpo}" ${B}/><path d="M32 66q4-30 34-30 22 2 20 26-2 26-28 26-22-2-26-22z" fill="${d.vientre}" ${B}/><path d="M30 70q2-24 26-30 8 24-14 38z" fill="${d.cuerpo}" ${B}/><circle cx="72" cy="34" r="16" fill="${d.collar ? d.cuerpo : d.vientre}" ${B}/>${d.collar ? `<path d="M58 44q14 10 30-2l0 8q-16 8-32 2z" fill="${d.collar}"/>` : `<path d="M56 34q14-4 32-2-2 6-32 6z" fill="${d.cuerpo}"/>`}${d.corona ? `<path d="M57 30q4-13 16-12 11 1 14 12z" fill="${d.corona}"/>` : ""}${d.cresta ? `<path d="M60 24l-10-10 14 4 2-10 6 12z" fill="${d.cresta}"/>` : ""}<path d="M87 30l${d.picoLargo ? 24 : 11} 5-${d.picoLargo ? 24 : 11} 4z" fill="${d.pico}" ${B}/>${ojo(78, 31, 2.8)}`;
  },
  colibri(d) {
    return `<path d="M96 70q14-8 16 4-4 10-16 4-12 6-14-4 4-12 14-4z" fill="#e0567a"/><path d="M97 78q2 18-2 34" fill="none" stroke="#4e8a4a" stroke-width="3"/><path d="M34 66l-22 34 14-4 4 8 16-28z" fill="${d.cola}" ${B}/><path d="M28 70q4-28 30-30 14 4 8 20-10 22-38 10z" fill="${d.cuerpo}" ${B}/><path d="M44 48q-28-10-32-36 34 2 46 34z" fill="#9fc7b2" ${B}/><circle cx="62" cy="38" r="11" fill="${d.cuerpo}" ${B}/><path d="M71 40l22 29" stroke="${d.pico}" stroke-width="2.6" stroke-linecap="round"/>${ojo(65, 36, 2.4)}`;
  },
};
const CIELO = '<rect width="120" height="120" rx="10" fill="#cfe6ee"/>';
const AMBIENTES = {
  Arbusto: '<rect y="92" width="120" height="28" fill="#8dbb6d"/><path d="M18 96q-8-20 12-26 0-20 20-18 12-16 28-2 20 0 18 20 16 8 6 26z" fill="#3f8a4c"/><g fill="#e0567a"><circle cx="40" cy="70" r="5"/><circle cx="62" cy="60" r="5"/><circle cx="80" cy="76" r="5"/><circle cx="54" cy="84" r="5"/></g>',
  Pantano: '<rect y="78" width="120" height="42" fill="#6f9a86"/><g stroke="#4c7a3f" stroke-width="4" stroke-linecap="round"><path d="M24 108V40M42 112V30M62 108V46M82 112V34M100 108V48"/></g><g fill="#7a4f2c"><rect x="20" y="32" width="8" height="20" rx="4"/><rect x="38" y="22" width="8" height="20" rx="4"/><rect x="58" y="38" width="8" height="20" rx="4"/><rect x="78" y="26" width="8" height="20" rx="4"/><rect x="96" y="40" width="8" height="20" rx="4"/></g>',
  Campo: '<path d="M0 72q40-14 120 0v48H0z" fill="#a9cb6b"/><path d="M14 64v34M44 60v36M76 60v36M106 64v34M8 74h104M8 86h104" stroke="#7b5a3a" stroke-width="4" stroke-linecap="round"/><circle cx="94" cy="26" r="12" fill="#f5c84b"/>',
  Río: '<rect y="60" width="120" height="60" fill="#8dbb6d"/><path d="M50 60q24 12 0 28-22 14 6 32h52q-30-18-10-32 24-18-18-28z" fill="#4f98bd"/><path d="M0 60l24-26 22 26zM66 60l26-32 28 32z" fill="#6f9c79"/>',
  Árbol: '<rect y="98" width="120" height="22" fill="#8dbb6d"/><path d="M54 104V60h12v44z" fill="#7b5a3a"/><circle cx="60" cy="42" r="28" fill="#3f8a4c"/><circle cx="38" cy="54" r="18" fill="#48965a"/><circle cx="82" cy="54" r="18" fill="#48965a"/>',
  Laguna: '<path d="M0 54l30-18 26 16 34-22 30 22v14H0z" fill="#6f9c79"/><rect y="58" width="120" height="62" fill="#4f98bd"/><path d="M14 78h26M60 72h34M30 98h40M84 94h24" stroke="#bfe0ec" stroke-width="3" stroke-linecap="round"/>',
};
export const ave = (d) => `<svg viewBox="0 0 120 120" aria-hidden="true">${CIELO}${FORMAS[d.forma](d)}</svg>`;
export const ambiente = (n) => `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="r"><rect width="120" height="120" rx="10"/></clipPath></defs><g clip-path="url(#r)">${CIELO}${AMBIENTES[n]}</g></svg>`;
