/**
 * Roscas trapezoidales para husillos: métrica Tr (DIN 103 / ISO 2904, 30°) y ACME (ASME B1.5, 29°)
 * con su variante Stub ACME (ASME B1.8). Todo se calcula con las fórmulas de perfil básico de cada
 * norma; no se incluyen las tolerancias por clase (7H/7e, 2G/3G/4G), que son tablas aparte.
 *
 * Todas las medidas internas en mm. En ACME el paso nace en hilos por pulgada y se pasa a mm.
 */

export type Norma = "tr" | "acme" | "stub";

export const NORMAS: Record<Norma, { nombre: string; norma: string; alfa: number; pulgadas: boolean }> = {
  tr: { nombre: "Tr", norma: "DIN 103 / ISO 2904", alfa: 15, pulgadas: false },
  acme: { nombre: "ACME", norma: "ASME B1.5", alfa: 14.5, pulgadas: true },
  stub: { nombre: "Stub ACME", norma: "ASME B1.8", alfa: 14.5, pulgadas: true },
};

/** Serie Tr con paso normal (ISO 2904, primera opción de paso para cada diámetro). */
export const TR_NORMAL: [number, number][] = [
  [8, 1.5], [10, 2], [12, 3], [14, 3], [16, 4], [18, 4], [20, 4], [22, 5], [24, 5], [26, 5], [28, 5],
  [30, 6], [32, 6], [34, 6], [36, 6], [38, 7], [40, 7], [42, 7], [44, 7], [46, 8], [48, 8], [50, 8], [52, 8],
  [55, 9], [60, 9], [65, 10], [70, 10], [75, 10], [80, 10], [85, 12], [90, 12], [95, 12], [100, 12],
];

/** Serie ACME preferida (diámetro en pulgadas, hilos por pulgada). */
export const ACME_SERIE: [number, number][] = [
  [0.25, 16], [0.3125, 14], [0.375, 12], [0.4375, 12], [0.5, 10], [0.625, 8], [0.75, 6], [0.875, 6], [1, 5],
  [1.125, 5], [1.25, 5], [1.375, 4], [1.5, 4], [1.75, 4], [2, 4], [2.25, 3], [2.5, 3], [2.75, 3], [3, 2],
  [3.5, 2], [4, 2], [4.5, 2], [5, 2],
];

/** Fracción de pulgada legible: 0.625 → 5/8, 1.125 → 1 1/8. */
export function fraccion(v: number): string {
  const ent = Math.floor(v + 1e-9);
  const r = v - ent;
  if (r < 1e-6) return String(ent);
  for (const den of [2, 4, 8, 16, 32]) {
    const nu = Math.round(r * den);
    if (Math.abs(nu / den - r) < 1e-6) return `${ent ? `${ent} ` : ""}${nu}/${den}`;
  }
  return String(+v.toFixed(4));
}

/** Holgura radial en la cresta (ac). Tr: DIN 103 según el paso. ACME: 0,020" diametral hasta 10 hpp, 0,010" con más hilos. */
export function holgura(norma: Norma, p: number): number {
  if (norma === "tr") return p <= 1.5 ? 0.15 : p <= 5 ? 0.25 : p <= 12 ? 0.5 : 1;
  const hpp = 25.4 / p;
  return ((hpp <= 10 + 1e-6 ? 0.02 : 0.01) * 25.4) / 2;
}

export type Rosca = {
  norma: Norma;
  d: number; // diámetro nominal (mayor del tornillo)
  p: number; // paso
  n: number; // entradas
  lead: number; // avance = n · p
  alfa: number; // semiángulo del flanco (°)
  h1: number; // altura de contacto (básica)
  ac: number; // holgura radial en cresta y fondo
  h3: number; // profundidad del filete del tornillo = h1 + ac
  d2: number; // diámetro medio (tornillo y tuerca, básico)
  d3: number; // diámetro de núcleo del tornillo
  D1: number; // diámetro menor de la tuerca (cresta)
  D4: number; // diámetro mayor de la tuerca (fondo)
  crestaAncho: number; // ancho plano de la cresta (tornillo y tuerca)
  fondoAncho: number; // ancho plano del fondo = ancho de la punta de la herramienta
  helice: number; // ángulo de hélice en el diámetro medio (°)
  alambre: number; // diámetro de alambre óptimo para medir con 3 alambres
  mAlambres: number; // medida sobre 3 alambres en el diámetro medio básico
  designacion: string;
};

export function calcularRosca(norma: Norma, d: number, p: number, n = 1): Rosca {
  const alfa = NORMAS[norma].alfa;
  const a = (alfa * Math.PI) / 180;
  const tg = Math.tan(a);
  const h1 = norma === "stub" ? 0.3 * p : 0.5 * p;
  const ac = holgura(norma, p);
  const h3 = h1 + ac;
  const d2 = d - h1;
  const lead = n * p;
  // Ancho del filete en el diámetro medio = p/2; hacia la cresta y el fondo se angosta con los flancos
  const crestaAncho = p / 2 - 2 * (h1 / 2) * tg;
  const fondoAncho = p / 2 - 2 * (h1 / 2 + ac) * tg;
  const alambre = p / 2 / Math.cos(a);
  return {
    norma, d, p, n, lead, alfa, h1, ac, h3, d2,
    d3: d - 2 * h3,
    D1: d - 2 * h1,
    D4: d + 2 * ac,
    crestaAncho, fondoAncho,
    helice: (Math.atan(lead / (Math.PI * d2)) * 180) / Math.PI,
    alambre,
    mAlambres: d2 + alambre * (1 + 1 / Math.sin(a)) - p / 2 / tg,
    designacion: designar(norma, d, p, n),
  };
}

export function designar(norma: Norma, d: number, p: number, n = 1): string {
  if (norma === "tr") {
    const f = (v: number) => String(+v.toFixed(2));
    return n > 1 ? `Tr${f(d)}×${f(n * p)}(P${f(p)})` : `Tr${f(d)}×${f(p)}`;
  }
  const hpp = +(25.4 / p).toFixed(2);
  const base = `${fraccion(d / 25.4)}"-${hpp} ${norma === "stub" ? "Stub ACME" : "ACME"}`;
  return n > 1 ? `${base} ${n}-start` : base;
}

export type Mecanica = {
  torqueSubir: number; // N·m
  torqueBajar: number; // N·m (negativo: la carga baja sola)
  eficiencia: number; // 0..1, al subir
  autoblocante: boolean;
  velocidad: number; // mm/min
  potencia: number; // W, al subir
};

/** Torque para mover una carga axial F (N) con roce μ en el flanco; sin roce de collar ni rodamientos. */
export function mecanica(r: Rosca, F: number, mu: number, rpm: number): Mecanica {
  const a = (r.alfa * Math.PI) / 180;
  const sec = 1 / Math.cos(a);
  const dm = r.d2 / 1000; // m
  const L = r.lead / 1000;
  const subir = ((F * dm) / 2) * ((L + Math.PI * mu * dm * sec) / (Math.PI * dm - mu * L * sec));
  const bajar = ((F * dm) / 2) * ((Math.PI * mu * dm * sec - L) / (Math.PI * dm + mu * L * sec));
  return {
    torqueSubir: subir,
    torqueBajar: bajar,
    eficiencia: subir > 0 ? (F * L) / (2 * Math.PI * subir) : 0,
    autoblocante: bajar > 0,
    velocidad: rpm * r.lead,
    potencia: (subir * rpm * 2 * Math.PI) / 60,
  };
}

/**
 * Perfil axial (x a lo largo del eje, y = radio) de k pasos.
 * Tornillo: cresta en d/2 y fondo en d3/2. Tuerca: cresta en D1/2 y fondo en D4/2.
 * Ambos se dibujan en su posición de montaje (filete de la tuerca centrado en el hueco del tornillo).
 */
export function perfil(r: Rosca, k: number): { tornillo: [number, number][]; tuerca: [number, number][] } {
  const tg = Math.tan((r.alfa * Math.PI) / 180);
  const tornillo: [number, number][] = [];
  const tuerca: [number, number][] = [];
  const R = r.d / 2, R3 = r.d3 / 2, R1 = r.D1 / 2, R4 = r.D4 / 2, Rm = r.d2 / 2;
  // Ancho del filete a un radio y: p/2 en el medio, varía 2·tan(α) por unidad de altura
  const anchoT = (y: number) => r.p / 2 - 2 * (y - Rm) * tg; // filete del tornillo
  // Se generan filetes de sobra a ambos lados y se recortan a [0, k·p]: el perfil queda continuo y sin salirse
  for (let i = -1; i <= k; i++) {
    const c = i * r.p + r.p / 4; // centro del filete del tornillo
    const wF = anchoT(R3), wC = anchoT(R);
    tornillo.push([c - wF / 2, R3], [c - wC / 2, R], [c + wC / 2, R], [c + wF / 2, R3]);
    const cn = c + r.p / 2; // centro del filete de la tuerca
    const anchoN = (y: number) => r.p / 2 + 2 * (y - Rm) * tg;
    const nF = anchoN(R4), nC = anchoN(R1);
    tuerca.push([cn - nF / 2, R4], [cn - nC / 2, R1], [cn + nC / 2, R1], [cn + nF / 2, R4]);
  }
  return { tornillo: recortarX(tornillo, 0, k * r.p), tuerca: recortarX(tuerca, 0, k * r.p) };
}

/** Recorta una polilínea con x creciente al intervalo [x0, x1], interpolando en los bordes. */
function recortarX(pts: [number, number][], x0: number, x1: number): [number, number][] {
  const out: [number, number][] = [];
  const corte = (a: [number, number], b: [number, number], x: number): [number, number] => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[i - 1];
    if (q && q[0] < x0 && p[0] > x0) out.push(corte(q, p, x0));
    if (p[0] >= x0 && p[0] <= x1) out.push(p);
    if (q && q[0] < x1 && p[0] > x1) { out.push(corte(q, p, x1)); break; }
  }
  return out;

}
