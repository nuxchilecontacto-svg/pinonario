import type { Metadata } from "next";
import Link from "next/link";
import { CADENAS, type Cadena } from "@/lib/cadenas";
import { calcularPinon } from "@/lib/calculo";
import { largo, type Unidad } from "@/lib/formato";
import { alternativas, codigo, type Idioma } from "@/lib/idioma";
import { CalcTabla } from "./CalcTabla";

const Z_TABLA = Array.from({ length: 113 }, (_, i) => i + 8); // Z 8 a 120

/** Paso como se nombra en el taller: 1/2" (americano/pulgada) o 8 mm (05B). */
const pasoTxt = (c: Cadena) => (c.medida.includes('"') ? c.medida.split(" x ")[0] : `${c.p} mm`);

const TX = {
  es: {
    titulo: (c: Cadena) => `Piñón y Cadena ${c.codigo} (paso ${pasoTxt(c)}): Medidas Z8 a Z120`,
    desc: (c: Cadena, dp: string, de: string) => `Tabla gratis del piñón ${c.codigo}: Dp, De, fondo, medida de control y cubo máximo de Z8 a Z120. Ej.: Z20 = Dp ${dp} y De ${de} mm. Sin catálogos.`,
    tablas: "Tablas", h1: "Tabla de piñones", cadena: "Cadena", iso: "europea ISO 606 / DIN 8187", asa: "americana ANSI B29.1 (ASA)",
    paso: "paso", rodillo: "rodillo Ø", ancho: "ancho interior", diente: "ancho de diente simple",
    nota: "Medidas en mm. Toca una fila para abrirla en la calculadora (doble, triple, pulgadas, material).",
    z: "Z", thDp: "Diámetro primitivo", thDe: "Diámetro exterior torneado", thDf: "Diámetro de fondo", thMc: "Medida con pie de metro", thCubo: "Diámetro máximo de cubo", cubo: "Cubo máx",
    formula: (iso: boolean) => `Dp = p / sen(180°/Z) · De = ${iso ? "práctica europea dentro del rango ISO 606" : "p·(0,6 + cot(180°/Z))"} · Df = Dp − Ø rodillo · Mc = Df (Z par) o Dp·cos(90°/Z) − Ø rodillo (Z impar).`,
    ver: "Ver también:", base: "/tablas/", calc: "/", u: "mm" as Unidad,
    faq: "Preguntas frecuentes", tablaTit: (c: string) => `Tabla del piñón ${c} de 8 a 120 dientes`,
    q1: (c: string) => `¿Qué diámetro exterior tiene un piñón ${c} de 20 dientes?`,
    a1: (de: string, dp: string, df: string) => `Diámetro exterior ${de}, primitivo ${dp} y de fondo ${df}. Para cualquier número de dientes, Dp = paso ÷ sen(180°/Z); arriba puedes calcularlo y descargar el DXF.`,
    q2: (c: string) => `¿Cómo fabrico un piñón ${c}?`,
    a2: "Elige los dientes en la calculadora de arriba: descarga el DXF para cortar el disco con plasma, láser o agua, o genera el plano en PDF o DXF con cubo, agujero y chavetero para el torno.",
    q0: (c: string) => `¿Qué medidas tiene la cadena ${c}?`,
    a0: (p: string, d1: string, b1: string) => `Paso ${p}, rodillo de ${d1} de diámetro y ancho interior de ${b1}. Son las medidas que definen el piñón: con ellas se calcula el fondo del diente y su ancho.`,
    q3: (c: string) => `¿Sirve un piñón ${c} para otra cadena del mismo paso?`,
    a3: (otras: string) => otras ? `No conviene: ${otras} tiene el mismo paso pero otro rodillo y ancho, y el diente no calza bien. Usa el piñón de la norma de tu cadena.` : "Usa siempre el piñón de la misma cadena: paso, rodillo y ancho deben coincidir.",
  },
  en: {
    titulo: (c: Cadena) => `${codigo(c, "en")} Chain Sprocket Chart (${pasoTxt(c)} Pitch): 8–120 Teeth`,
    desc: (c: Cadena, dp: string, de: string) => `Free ${codigo(c, "en")} sprocket chart: pitch, outside, bottom and caliper diameters plus max hub for 8 to 120 teeth. 20T: PD ${dp}", OD ${de}".`,
    tablas: "Tables", h1: "Sprocket chart", cadena: "Chain", iso: "European ISO 606 / DIN 8187", asa: "American ANSI B29.1",
    paso: "pitch", rodillo: "roller Ø", ancho: "inner width", diente: "simplex tooth width",
    nota: "Dimensions in inches. Tap a row to open it in the calculator (duplex, triplex, mm, material).",
    z: "N", thDp: "Pitch diameter", thDe: "Outside diameter (turned)", thDf: "Bottom diameter", thMc: "Caliper diameter", thCubo: "Max hub diameter", cubo: "Max hub",
    formula: (iso: boolean) => `PD = p / sin(180°/N) · OD = ${iso ? "European practice within the ISO 606 range" : "p·(0.6 + cot(180°/N))"} · BD = PD − roller Ø · CD = BD (even N) or PD·cos(90°/N) − roller Ø (odd N).`,
    ver: "See also:", base: "/en/tables/", calc: "/en/", u: "in" as Unidad,
    faq: "Frequently asked questions", tablaTit: (c: string) => `${c} sprocket chart, 8 to 120 teeth`,
    q1: (c: string) => `What is the outside diameter of a 20-tooth ${c} sprocket?`,
    a1: (de: string, dp: string, df: string) => `Outside diameter ${de}, pitch diameter ${dp} and bottom diameter ${df}. For any tooth count, PD = pitch ÷ sin(180°/N); use the calculator above to get it and download the DXF.`,
    q2: (c: string) => `How do I make a ${c} sprocket?`,
    a2: "Pick the tooth count in the calculator above: download the DXF to cut the blank by plasma, laser or waterjet, or create the PDF or DXF drawing with hub, bore and keyway for the lathe.",
    q0: (c: string) => `What are the ${c} chain dimensions?`,
    a0: (p: string, d1: string, b1: string) => `Pitch ${p}, roller diameter ${d1} and inner width ${b1}. These define the sprocket: the tooth bottom and tooth width are calculated from them.`,
    q3: (c: string) => `Will a ${c} sprocket work with another chain of the same pitch?`,
    a3: (otras: string) => otras ? `Not reliably: ${otras} has the same pitch but a different roller and width, so the tooth form does not match. Use the sprocket made for your chain.` : "Always use a sprocket made for the same chain: pitch, roller and width must match.",
  },
};

export function metadataTabla(c: Cadena, l: Idioma): Metadata {
  const t = TX[l];
  const z20 = calcularPinon(c, 20);
  const L = (n: number) => largo(n, t.u, l);
  return {
    title: { absolute: t.titulo(c) },
    description: t.desc(c, L(z20.dp), L(z20.deRec)),
    alternates: alternativas(`/tablas/${c.id}/`, `/en/tables/${c.id}/`, l),
  };
}

export function TablaCadena({ c, l }: { c: Cadena; l: Idioma }) {
  const t = TX[l];
  const filas = Z_TABLA.map((z) => calcularPinon(c, z, 1));
  const L = (n: number) => largo(n, t.u, l);
  const Lmm = (n: number) => largo(n, "mm", l);
  const unidadTxt = t.u === "in" ? '"' : " mm";
  const cod = codigo(c, l);
  const z20 = filas[12]; // Z = 20

  return (
    <div className="pagina">
      <p className="miga no-print"><Link href={t.base}>{t.tablas}</Link> / {cod}</p>
      <h1>{t.h1} {c.medida} — {cod}{c.equivalente ? ` (${c.equivalente})` : ""}</h1>
      <p className="sub">
        {t.cadena} {c.norma === "ISO" ? t.iso : t.asa} · {t.paso} {L(c.p)}{unidadTxt} ({Lmm(c.p)} mm) · {t.rodillo} {L(c.d1)}{unidadTxt} ·{" "}
        {t.ancho} {L(c.b1)}{unidadTxt} · {t.diente} {L(calcularPinon(c, 20).bf1)}{unidadTxt}.
      </p>

      <CalcTabla cadenaId={c.id} l={l} />

      <h2 className="tit-seccion">{t.tablaTit(cod)}</h2>
      <p className="nota">{t.nota}</p>

      <div className="tabla-wrap">
        <table className="tabla">
          <thead>
            <tr>
              <th>{t.z}</th>
              <th title={t.thDp}>{l === "en" ? "PD" : "Dp"}</th>
              <th title={t.thDe}>{l === "en" ? "OD" : "De"}</th>
              <th title={t.thDf}>{l === "en" ? "BD" : "Df"}</th>
              <th title={t.thMc}>{l === "en" ? "CD" : "Mc"}</th>
              <th title={t.thCubo}>{t.cubo}</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((r) => (
              <tr key={r.z}>
                <td><Link href={`${t.calc}?c=${c.id}&z=${r.z}`}>{r.z}</Link></td>
                <td>{L(r.dp)}</td>
                <td>{L(r.deRec)}</td>
                <td>{L(r.df)}</td>
                <td>{L(r.dCalibre)}</td>
                <td>{r.dCuboMax > 0 ? L(r.dCuboMax) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="aviso">{t.formula(c.norma === "ISO")}</p>
      <p className="aviso">{t.ver} {CADENAS.filter((o) => o.p === c.p && o.id !== c.id).map((o) => (
        <Link key={o.id} href={`${t.base}${o.id}/`}>{codigo(o, l)} — {o.medida}</Link>
      ))}</p>

      <section className="texto">
        <h2>{t.faq}</h2>
        <details open>
          <summary>{t.q1(cod)}</summary>
          <p>{t.a1(`${L(z20.deRec)}${unidadTxt}`, `${L(z20.dp)}${unidadTxt}`, `${L(z20.df)}${unidadTxt}`)}</p>
        </details>
        <details>
          <summary>{t.q2(cod)}</summary>
          <p>{t.a2}</p>
        </details>
        <details>
          <summary>{t.q0(cod)}</summary>
          <p>{t.a0(`${L(c.p)}${unidadTxt}`, `${L(c.d1)}${unidadTxt}`, `${L(c.b1)}${unidadTxt}`)}</p>
        </details>
        <details>
          <summary>{t.q3(cod)}</summary>
          <p>{t.a3(CADENAS.filter((o) => o.p === c.p && o.id !== c.id).map((o) => codigo(o, l)).join(", "))}</p>
        </details>
      </section>
    </div>
  );
}
