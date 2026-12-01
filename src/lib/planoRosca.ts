import type { Unidad } from "./formato";
import { LOCALE, type Idioma } from "./idioma";
import { achurado, cotaTxt, partir, type Ent, type Estilo, type Plano } from "./plano";
import { NORMAS, perfil, type Rosca } from "./roscas";

/**
 * Plano de fabricación de un husillo (tornillo) o de su tuerca, en A4 apaisado:
 * vista principal (con vista interrumpida si la pieza es muy larga), detalle ampliado del perfil,
 * tabla de datos de la rosca, notas y rótulo. Usa las mismas entidades que el plano de piñones,
 * así que sale igual en SVG (pantalla/PDF) y en DXF.
 */

export type OpcionesPlanoRosca = {
  l: Idioma;
  u: Unidad;
  r: Rosca;
  pieza: "tornillo" | "tuerca";
  izquierda: boolean;
  clase: string; // clase de tolerancia escrita por el usuario (7e, 7H, 2G…)
  largoTotal: number;
  largoRosca: number;
  dMunon: number;
  dExt: number;
  largoTuerca: number;
  cantidad: number;
  material: string;
  tratamiento: string;
  referencia: string;
  fecha: string;
};

const HOJA = { ancho: 297, alto: 210, margen: 10 };
const ESCALAS = [20, 10, 5, 4, 2, 1, 1 / 2, 1 / 2.5, 1 / 4, 1 / 5, 1 / 10, 1 / 20];
const H_TXT = 2.6;
const FLECHA = { largo: 2.6, ancho: 0.55 };
const escTxt = (s: number) => (s >= 1 ? `${s}:1` : `1:${+(1 / s).toFixed(1)}`);

const TX = {
  es: {
    tornillo: "Husillo", tuerca: "Tuerca", designacion: "Designación", norma: "Norma", d: "Diámetro nominal", paso: "Paso",
    hpp: "hilos/pulg.", entradas: "Entradas / avance", sentido: "Sentido", der: "Derecha", izq: "Izquierda (LH)",
    d2: "Ø medio d2", d3: "Ø núcleo d3", D1: "Ø menor tuerca D1", D4: "Ø mayor tuerca D4", h3: "Profundidad filete",
    anchos: "Ancho cresta / fondo", alambres: (g: string) => `Sobre 3 alambres Ø${g}`, broca: "Broca (≈ D1)",
    cantidad: "Cantidad", material: "Material", tratamiento: "Tratamiento", cotas: (u: string) => `Cotas en ${u}`,
    chaflanEntrada: "Chaflán de entrada de la rosca hasta el núcleo, 45°", chaflanTuerca: "Avellanado de entrada en ambos lados hasta el Ø mayor, 45°",
    lh: "Rosca a izquierdas (LH)", sinTol: "Medidas básicas de la norma; aplicar la tolerancia de la clase indicada",
    alambreNota: "Medida sobre alambres al Ø medio básico (sin descontar la tolerancia)",
    detalle: (e: string) => `Detalle del perfil (escala ${e})`, escala: "Escala", hoja: "Hoja A4", ref: "Referencia", fecha: "Fecha",
    gen: "Plano generado en pinonario.com · verifique contra la norma y la pieza que acopla antes de fabricar",
    mm: "mm", pulg: "pulgadas",
  },
  en: {
    tornillo: "Lead screw", tuerca: "Nut", designacion: "Designation", norma: "Standard", d: "Nominal diameter", paso: "Pitch",
    hpp: "TPI", entradas: "Starts / lead", sentido: "Hand", der: "Right", izq: "Left (LH)",
    d2: "Pitch Ø d2", d3: "Minor Ø d3", D1: "Nut minor Ø D1", D4: "Nut major Ø D4", h3: "Thread depth",
    anchos: "Crest / root flat", alambres: (g: string) => `Over 3 wires Ø${g}`, broca: "Drill (≈ D1)",
    cantidad: "Quantity", material: "Material", tratamiento: "Heat treatment", cotas: (u: string) => `Dimensions in ${u}`,
    chaflanEntrada: "Thread lead-in chamfer down to the minor diameter, 45°", chaflanTuerca: "45° countersink both ends to the major diameter",
    lh: "Left-hand thread (LH)", sinTol: "Basic sizes per the standard; apply the tolerance of the stated class",
    alambreNota: "Measurement over wires at the basic pitch diameter (before tolerance)",
    detalle: (e: string) => `Thread profile detail (scale ${e})`, escala: "Scale", hoja: "A4 sheet", ref: "Reference", fecha: "Date",
    gen: "Drawing generated at pinonario.com · check against the standard and the mating part before machining",
    mm: "mm", pulg: "inches",
  },
};

export function generarPlanoRosca(o: OpcionesPlanoRosca): Plano {
  const t = TX[o.l];
  const r = o.r;
  const C = (mm: number) => cotaTxt(mm, o.u, o.l);
  const esT = o.pieza === "tornillo";
  const desig = `${r.designacion}${o.clase ? `-${o.clase}` : ""}${o.izquierda ? " LH" : ""}`;
  const ents: Ent[] = [];
  const linea = (p1: [number, number], p2: [number, number], e: Estilo) => ents.push({ t: "linea", x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], e });
  const poli = (pts: [number, number][], e: Estilo, cerrado = false) => ents.push({ t: "poli", pts, cerrado, e });
  const texto = (x: number, y: number, s: string, h = H_TXT, extra: Partial<Extract<Ent, { t: "texto" }>> = {}) =>
    ents.push({ t: "texto", x, y, s, h, ancla: "middle", ...extra });
  const flecha = (x: number, y: number, ang: number) => {
    const c = Math.cos(ang), sn = Math.sin(ang);
    const bx = x - FLECHA.largo * c, by = y - FLECHA.largo * sn;
    ents.push({ t: "flecha", pts: [[x, y], [bx - FLECHA.ancho * sn, by + FLECHA.ancho * c], [bx + FLECHA.ancho * sn, by - FLECHA.ancho * c]] });
  };
  const anchoTxt = (s: string, h = H_TXT) => s.length * h * 0.62;

  /** Cota horizontal (hoja): líneas auxiliares desde ya/yb hasta la línea de cota en yd (arriba o abajo). */
  const cotaH = (xa: number, ya: number, xb: number, yb: number, yd: number, s: string) => {
    const dA = yd < ya ? -1 : 1, dB = yd < yb ? -1 : 1;
    linea([xa, ya + dA], [xa, yd + dA * 1.5], "fino");
    linea([xb, yb + dB], [xb, yd + dB * 1.5], "fino");
    if (xb - xa >= 2 * FLECHA.largo + 1) {
      linea([xa, yd], [xb, yd], "fino");
      flecha(xa, yd, Math.PI); flecha(xb, yd, 0);
    } else {
      linea([xa - 5, yd], [xb + 5, yd], "fino");
      flecha(xa, yd, 0); flecha(xb, yd, Math.PI);
    }
    if (anchoTxt(s) + 1 <= xb - xa) texto((xa + xb) / 2, yd - 0.9, s);
    else texto(xb + 6, yd - 0.9, s, H_TXT, { ancla: "start" });
  };
  /** Cota vertical (hoja) en x = xd, texto girado. */
  const cotaV = (ya: number, xa: number, yb: number, xb: number, xd: number, s: string, ext = true) => {
    if (ext) {
      const dir = xd > xa ? 1 : -1;
      linea([xa + dir, ya], [xd + dir * 1.5, ya], "fino");
      linea([xb + dir, yb], [xd + dir * 1.5, yb], "fino");
    }
    const [y0, y1] = [Math.min(ya, yb), Math.max(ya, yb)];
    if (y1 - y0 >= 2 * FLECHA.largo + 1) {
      linea([xd, y0], [xd, y1], "fino");
      flecha(xd, y0, -Math.PI / 2); flecha(xd, y1, Math.PI / 2);
    } else {
      linea([xd, y0 - 5], [xd, y1 + 5], "fino");
      flecha(xd, y0, Math.PI / 2); flecha(xd, y1, -Math.PI / 2);
    }
    texto(xd - 0.9, (y0 + y1) / 2, s, H_TXT, { rot: -90 });
  };

  // ── Vista principal (zona superior) ──
  const Z = { x0: 14, x1: 204, y0: 14, y1: 114 };
  const izqCotas = 22, derCotas = 18, arriba = esT ? 11 : 4, abajo = 12;
  const Wv = Z.x1 - Z.x0 - izqCotas - derCotas;
  const Hv = Z.y1 - Z.y0 - arriba - abajo - 6;

  const R = r.d / 2, R3 = r.d3 / 2, R1 = r.D1 / 2, R4 = r.D4 / 2;
  const T = esT ? o.largoTotal : o.largoTuerca;
  const Lr = esT ? Math.min(o.largoRosca, T) : T;
  const parcial = esT && Lr < T - 1e-6;
  const Rm = parcial ? Math.min(o.dMunon / 2, R) : R;
  const Re = esT ? R : Math.max(o.dExt / 2, R4 + 1);
  const D = 2 * Re;

  let s = ESCALAS.find((e) => T * e <= Wv && D * e <= Hv) ?? ESCALAS[ESCALAS.length - 1];
  // Pieza larga y delgada: vista interrumpida, con la escala que deja un diámetro legible
  let corte: [number, number] | null = null;
  const GAP = 5;
  if (esT && D * s < 14) {
    s = ESCALAS.find((e) => D * e <= Math.min(Hv, 26)) ?? ESCALAS[ESCALAS.length - 1];
    if (T * s > Wv) {
      const quitar = T - (Wv - GAP) / s;
      const tramos: [number, number][] = parcial ? [[R - R3, Lr], [Lr, T]] : [[R - R3, T]];
      const [a, b] = tramos.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m));
      const xc = (a + b) / 2;
      corte = quitar < b - a - 4 / s ? [xc - quitar / 2, xc + quitar / 2] : [T / 2 - quitar / 2, T / 2 + quitar / 2];
    }
  }
  const Lp = corte ? (T - (corte[1] - corte[0])) * s + GAP : T * s;
  const ox = Z.x0 + izqCotas + (Wv - Lp) / 2;
  const oy = Z.y0 + arriba + 3 + (Hv - D * s) / 2 + Re * s;
  const X = (x: number) => (corte && x >= corte[1] ? ox + (x - (corte[1] - corte[0])) * s + GAP : ox + x * s);
  const Y = (y: number) => oy - y * s;
  const P = (x: number, y: number): [number, number] => [X(x), Y(y)];
  /** Línea horizontal en mundo, cortada por la interrupción. */
  const hl = (x1: number, x2: number, y: number, e: Estilo) => {
    if (corte && x1 < corte[0] && x2 > corte[1]) {
      linea(P(x1, y), P(corte[0], y), e);
      linea(P(corte[1], y), P(x2, y), e);
    } else linea(P(x1, y), P(x2, y), e);
  };

  if (esT) {
    const ch = R - R3; // chaflán de entrada hasta el núcleo
    const c2 = Rm < 6 ? 0.5 : Rm < 20 ? 1 : 1.5;
    for (const sg of [1, -1]) {
      linea(P(0, sg * R3), P(ch, sg * R), "grueso");
      if (parcial) {
        hl(ch, Lr, sg * R, "grueso");
        if (Rm < R - 1e-6) linea(P(Lr, sg * R), P(Lr, sg * Rm), "grueso");
        hl(Lr, T - c2, sg * Rm, "grueso");
        linea(P(T - c2, sg * Rm), P(T, sg * (Rm - c2)), "grueso");
      } else {
        hl(ch, T - ch, sg * R, "grueso");
        linea(P(T - ch, sg * R), P(T, sg * R3), "grueso");
      }
      hl(0, Lr, sg * R3, "fino"); // fondo de la rosca (línea fina)
    }
    linea(P(0, -R3), P(0, R3), "grueso");
    const rFin = parcial ? Rm - c2 : R3;
    linea(P(T, -rFin), P(T, rFin), "grueso");
    if (parcial) linea(P(Lr, -R), P(Lr, R), "grueso"); // fin de rosca
  } else {
    // Tuerca en corte: achurado hasta el Ø menor (D1), Ø mayor (D4) en línea fina
    const cb = R4 - R1, c2 = Re < 15 ? 0.5 : 1;
    const sec = (sg: 1 | -1): [number, number][] =>
      [P(0, sg * R4), P(0, sg * (Re - c2)), P(c2, sg * Re), P(T - c2, sg * Re), P(T, sg * (Re - c2)), P(T, sg * R4), P(T - cb, sg * R1), P(cb, sg * R1)];
    const sup = sec(1), inf = sec(-1);
    for (const seg of achurado([sup, inf], [], 2.4)) linea(seg[0], seg[1], "achura");
    poli(sup, "grueso", true);
    poli(inf, "grueso", true);
    for (const sg of [1, -1]) linea(P(cb, sg * R4), P(T - cb, sg * R4), "fino");
  }

  // Símbolo de interrupción
  if (corte) {
    const rC = parcial && corte[0] >= Lr ? Rm : R;
    for (const xb of [X(corte[0]), X(corte[0]) + GAP]) {
      const pts: [number, number][] = [];
      for (let k = 0; k <= 12; k++) {
        const y = Y(rC) + ((Y(-rC) - Y(rC)) * k) / 12;
        pts.push([xb + 0.9 * Math.sin((k / 12) * 2 * Math.PI), y]);
      }
      poli(pts, "fino");
    }
  }
  // Eje
  if (corte) {
    linea([X(0) - 4, Y(0)], [X(corte[0]) + 1, Y(0)], "eje");
    linea([X(corte[0]) + GAP - 1, Y(0)], [X(T) + 4, Y(0)], "eje");
  } else linea([X(0) - 4, Y(0)], [X(T) + 4, Y(0)], "eje");

  // Cotas de la vista principal
  const yTop = Y(Re), yBot = Y(-Re);
  if (esT) {
    cotaV(Y(R), X(0) + (R - R3) * s, Y(-R), X(0) + (R - R3) * s, X(0) - 9, desig);
    if (parcial) {
      cotaH(X(0), Y(R3), X(Lr), Y(R), yTop - 8, C(Lr));
      if (Rm < R - 1e-6) cotaV(Y(Rm), X(T), Y(-Rm), X(T), X(T) + 8, `Ø${C(2 * Rm)}`);
    }
    cotaH(X(0), Y(-R3), X(T), Y(parcial ? -Rm : -R3), yBot + 9, C(T));
  } else {
    cotaV(Y(Re), X(0), Y(-Re), X(0), X(0) - 9, `Ø${C(D)}`);
    cotaV(Y(R4), X(T), Y(-R4), X(T), X(T) + 8, desig);
    cotaH(X(0), yBot, X(T), yBot, yBot + 9, C(T));
  }
  if (corte) texto(X(corte[0]) + GAP / 2, yBot + 4.5, "≈", 2.6);

  // ── Detalle del perfil (zona inferior) ──
  const DZ = { x0: 22, x1: 196, y0: 128, y1: 192 };
  const k = 3;
  const pf = perfil(r, k);
  const prof = esT ? pf.tornillo : pf.tuerca;
  const ancho = k * r.p;
  const altoPerfil = r.h3 * 2.2;
  const sd = ESCALAS.find((e) => ancho * e <= DZ.x1 - DZ.x0 - 40 && altoPerfil * e <= DZ.y1 - DZ.y0 - 18) ?? ESCALAS[ESCALAS.length - 1];
  const Rmid = r.d2 / 2;
  const dx0 = DZ.x0 + (DZ.x1 - DZ.x0 - 40 - ancho * sd) / 2 + 12;
  const dyc = (DZ.y0 + DZ.y1) / 2 + 3;
  const Xd = (x: number) => dx0 + x * sd;
  const Yd = (y: number) => dyc - (y - Rmid) * sd;
  texto(DZ.x0 - 4, DZ.y0 - 4, t.detalle(escTxt(sd)), 2.8, { ancla: "start", negrita: true });

  const base = esT ? R3 - 0.7 * r.h3 : R4 + 0.7 * r.h3;
  const cont: [number, number][] = [[0, prof[0][1]], ...prof, [ancho, prof[prof.length - 1][1]]].map(([x, y]) => [Xd(x), Yd(y)]);
  const cerrado: [number, number][] = [...cont, [Xd(ancho), Yd(base)], [Xd(0), Yd(base)]];
  for (const seg of achurado([cerrado], [], 1.8)) linea(seg[0], seg[1], "achura");
  poli(cont, "grueso");
  linea([Xd(ancho), cont[cont.length - 1][1]], [Xd(ancho), Yd(base)], "fino");
  linea([Xd(0), cont[0][1]], [Xd(0), Yd(base)], "fino");
  linea([Xd(0), Yd(base)], [Xd(ancho), Yd(base)], "fino");
  linea([Xd(0) - 4, Yd(Rmid)], [Xd(ancho) + 4, Yd(Rmid)], "eje"); // línea del diámetro medio

  // Cotas del detalle sobre dos filetes completos (centros A y B), con la geometría de la norma
  const A = esT ? 1.25 * r.p : 0.75 * r.p, B = A + r.p;
  const wC = r.crestaAncho, wB = r.p - r.fondoAncho;
  const yCrest = Yd(esT ? R : R1), yBase = Yd(esT ? R3 : R4);
  const lejos = esT ? Math.min(yCrest, yBase) : Math.max(yCrest, yBase); // lado libre del perfil
  const fuera = esT ? -1 : 1;
  cotaH(Xd(A - wC / 2), yCrest, Xd(B - wC / 2), yCrest, lejos + fuera * 9, `P ${C(r.p)}`);
  cotaH(Xd(B - wC / 2), yCrest, Xd(B + wC / 2), yCrest, lejos + fuera * 3.5, C(wC));
  const xUlt = Xd(ancho);
  cotaV(yCrest, Xd(B + wC / 2), yBase, Xd(B + wB / 2), xUlt + 9, C(r.h3));
  const gx1 = Xd(A + wB / 2), gx2 = Xd(B - wB / 2);
  const yF = yBase;
  const yAng = esT ? yCrest - 3 : yCrest + 3;
  const tg = Math.tan((r.alfa * Math.PI) / 180);
  const sube = Math.abs(yAng - yF);
  linea([gx1, yF], [gx1 - tg * sube, yAng], "fino");
  linea([gx2, yF], [gx2 + tg * sube, yAng], "fino");
  texto((gx1 + gx2) / 2, yAng + (esT ? -1 : 2.9), `${+(2 * r.alfa).toFixed(1)}°`, 2.4);
  texto((gx1 + gx2) / 2, yF + (esT ? -1.3 : 3.3), C(r.fondoAncho), 2.3);

  // ── Tabla, notas y rótulo ──
  const tx0 = 210, tx1 = HOJA.ancho - HOJA.margen - 3, tc = 247;
  let ty = 16;
  const fila = (etq: string, val: string, alto = 6) => {
    ents.push({ t: "poli", pts: [[tx0, ty], [tx1, ty], [tx1, ty + alto], [tx0, ty + alto]], cerrado: true, e: "fino" });
    linea([tc, ty], [tc, ty + alto], "fino");
    texto(tx0 + 1.5, ty + alto - 1.8, etq, 2.3, { ancla: "start" });
    texto(tc + 1.5, ty + alto - 1.8, val, 2.3, { ancla: "start", negrita: true });
    ty += alto;
  };
  const dec = (v: number, n = 2) => v.toLocaleString(LOCALE[o.l], { maximumFractionDigits: n });
  const N = NORMAS[r.norma];
  fila(t.designacion, desig);
  fila(t.norma, N.norma);
  fila(t.d, C(r.d));
  fila(t.paso, N.pulgadas ? `${C(r.p)} (${dec(25.4 / r.p)} ${t.hpp})` : C(r.p));
  fila(t.entradas, `${r.n} / ${C(r.lead)}`);
  fila(t.sentido, o.izquierda ? t.izq : t.der);
  ty += 3;
  fila(t.d2, C(r.d2));
  if (esT) fila(t.d3, C(r.d3));
  else { fila(t.D1, C(r.D1)); fila(t.D4, C(r.D4)); }
  fila(t.h3, C(r.h3));
  fila(t.anchos, `${C(r.crestaAncho)} / ${C(r.fondoAncho)}`);
  if (esT) fila(t.alambres(C(r.alambre)), C(r.mAlambres));
  else fila(t.broca, C(r.D1));

  ty += 6;
  const notas = [
    `${t.cantidad}: ${o.cantidad}`,
    `${t.material}: ${o.material}`,
    `${t.tratamiento}: ${o.tratamiento}`,
    esT ? t.chaflanEntrada : t.chaflanTuerca,
  ];
  if (o.izquierda) notas.push(t.lh);
  notas.push(t.sinTol);
  if (esT) notas.push(t.alambreNota);
  notas.push(t.cotas(o.u === "mm" ? t.mm : t.pulg));
  for (const nota of notas) {
    for (const parte of partir(nota, 46)) {
      texto(tx0, ty, parte, 2.3, { ancla: "start" });
      ty += 3.7;
    }
    ty += 0.7;
  }

  const ry0 = 172, ry1 = HOJA.alto - HOJA.margen;
  ents.push({ t: "poli", pts: [[tx0, ry0], [HOJA.ancho - HOJA.margen, ry0], [HOJA.ancho - HOJA.margen, ry1], [tx0, ry1]], cerrado: true, e: "grueso" });
  texto(tx0 + 2, ry0 + 6, `${esT ? t.tornillo : t.tuerca} ${r.designacion}${o.izquierda ? " LH" : ""}`, 3.2, { ancla: "start", negrita: true });
  linea([tx0, ry0 + 9], [HOJA.ancho - HOJA.margen, ry0 + 9], "fino");
  texto(tx0 + 2, ry0 + 14, `${t.ref}: ${o.referencia || "—"}`, 2.5, { ancla: "start" });
  texto(tx0 + 2, ry0 + 19.5, `${t.fecha}: ${o.fecha}`, 2.5, { ancla: "start" });
  texto(tx0 + 2, ry0 + 25, `${t.escala} ${escTxt(s)} · ${t.hoja}`, 2.5, { ancla: "start" });
  texto(HOJA.ancho - HOJA.margen - 2, ry0 + 25, "pinonario.com", 2.5, { ancla: "end", negrita: true });

  const m = HOJA.margen;
  ents.push({ t: "poli", pts: [[m, m], [HOJA.ancho - m, m], [HOJA.ancho - m, HOJA.alto - m], [m, HOJA.alto - m]], cerrado: true, e: "grueso" });
  linea([tx0 - 3, m], [tx0 - 3, HOJA.alto - m], "fino");
  linea([m, 118], [tx0 - 3, 118], "fino");
  texto(m + 2, HOJA.alto - m - 2, t.gen, 2, { ancla: "start" });

  // El DXF reconstruye las medidas reales desde ox/oy/escala de la vista principal
  return { ancho: HOJA.ancho, alto: HOJA.alto, escala: s, escalaTxt: escTxt(s), ox, oy, ents };
}
