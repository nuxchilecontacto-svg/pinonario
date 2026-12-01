"use client";

import { useEffect, useMemo, useState } from "react";
import { descargar, dxfPolilineas } from "@/lib/dxf";
import { num } from "@/lib/formato";
import type { Idioma } from "@/lib/idioma";
import { ACME_SERIE, calcularRosca, fraccion, mecanica, NORMAS, perfil, TR_NORMAL, type Norma, type Rosca } from "@/lib/roscas";
import { Icono } from "./Iconos";
import { PlanoRosca } from "./PlanoRosca";

const TX = {
  es: {
    datos: "Datos de la rosca", datosSub: "Elige la norma y el tamaño. Las medidas salen de las fórmulas del perfil básico.",
    norma: "Norma", tr: "Tr métrica (30°)", acme: "ACME (29°)", stub: "Stub ACME",
    tam: "Diámetro nominal", paso: "Paso (mm)", hpp: "Hilos por pulgada", entradas: "Entradas",
    pasoNormal: (p: string) => `Paso normal ISO 2904: ${p} mm`, serie: "Serie preferida",
    tornillo: "Tornillo (husillo)", tuerca: "Tuerca", torno: "Para tornear", alambres: "Medición con 3 alambres", fuerza: "Fuerza y torque",
    dMayor: "Ø mayor d", d2: "Ø medio d2", d3: "Ø núcleo d3", h3: "Profundidad del filete h3", cresta: "Ancho de cresta", fondo: "Ancho de fondo",
    D4: "Ø mayor D4", D1: "Ø menor D1", broca: "Broca para la tuerca (≈ D1)", holgura: "Holgura en cresta ac",
    prof: "Profundidad total de pasada", punta: "Ancho de la punta de la herramienta", avance: "Avance en el torno (paso × entradas)",
    helice: "Ángulo de hélice (en d2)", carro: (a: string) => `Carro superior a ${a} para entrar por el flanco`,
    alambre: "Ø de alambre óptimo", medida: "Medida sobre alambres (d2 básico)",
    alambreNota: "Sin corrección por hélice; con una entrada la diferencia es mínima. Al medir, reste la tolerancia de la clase.",
    carga: "Carga axial (kg)", roce: "Coeficiente de roce μ", rpm: "Velocidad (rpm)",
    roces: [["0,12", 0.12, "acero / bronce lubricado"], ["0,15", 0.15, "acero / acero lubricado"], ["0,19", 0.19, "acero / bronce en seco"]] as [string, number, string][],
    subir: "Torque para subir", bajar: "Torque para bajar", eficiencia: "Rendimiento", autob: "¿Autoblocante?", siCorto: "Sí", noCorto: "No", si: "Autoblocante: la carga no hace girar el husillo por sí sola.", no: "No es autoblocante: la carga puede bajar sola; use freno o motor con retención.",
    velocidad: "Velocidad lineal", potencia: "Potencia al subir",
    fuerzaNota: "Solo roce del filete; sume el roce del collar o rodamiento de empuje si lo hay. μ son valores típicos de referencia.",
    dxf: "DXF del perfil", plano: "Generar plano", perfilTit: "Perfil del tornillo y la tuerca",
    aviso: "Medidas básicas según DIN 103 / ISO 2904 (Tr), ASME B1.5 (ACME) y B1.8 (Stub ACME). No incluyen las tolerancias por clase (7H/7e, 2G…): verifíquelas contra la norma antes de fabricar.",
    archivo: "perfil-rosca",
  },
  en: {
    datos: "Thread data", datosSub: "Pick the standard and size. Dimensions come from the basic profile formulas.",
    norma: "Standard", tr: "Metric Tr (30°)", acme: "ACME (29°)", stub: "Stub ACME",
    tam: "Nominal diameter", paso: "Pitch (mm)", hpp: "Threads per inch", entradas: "Starts",
    pasoNormal: (p: string) => `ISO 2904 normal pitch: ${p} mm`, serie: "Preferred series",
    tornillo: "Screw", tuerca: "Nut", torno: "Lathe threading", alambres: "Three-wire measurement", fuerza: "Force and torque",
    dMayor: "Major Ø d", d2: "Pitch Ø d2", d3: "Minor Ø d3", h3: "Thread depth h3", cresta: "Crest flat", fondo: "Root flat",
    D4: "Major Ø D4", D1: "Minor Ø D1", broca: "Nut drill (≈ D1)", holgura: "Crest clearance ac",
    prof: "Total infeed depth", punta: "Tool tip flat width", avance: "Lathe lead (pitch × starts)",
    helice: "Helix angle (at d2)", carro: (a: string) => `Compound set to ${a} for flank infeed`,
    alambre: "Best wire size", medida: "Measurement over wires (basic d2)",
    alambreNota: "No helix correction; for single-start threads the difference is negligible. Subtract the class tolerance when checking.",
    carga: "Axial load", roce: "Friction coefficient μ", rpm: "Speed (rpm)",
    roces: [["0.12", 0.12, "steel / bronze, lubricated"], ["0.15", 0.15, "steel / steel, lubricated"], ["0.19", 0.19, "steel / bronze, dry"]] as [string, number, string][],
    subir: "Torque to raise", bajar: "Torque to lower", eficiencia: "Efficiency", autob: "Self-locking?", siCorto: "Yes", noCorto: "No", si: "Self-locking: the load will not back-drive the screw.", no: "Not self-locking: the load can back-drive; use a brake or a holding motor.",
    velocidad: "Linear speed", potencia: "Power to raise",
    fuerzaNota: "Thread friction only; add collar or thrust-bearing friction if present. μ values are typical references.",
    dxf: "Profile DXF", plano: "Create drawing", perfilTit: "Screw and nut thread profile",
    aviso: "Basic sizes per DIN 103 / ISO 2904 (Tr), ASME B1.5 (ACME) and B1.8 (Stub ACME). Class tolerances (7H/7e, 2G…) are not included: check them against the standard before machining.",
    archivo: "thread-profile",
  },
};

export function CalcRosca({ l = "es", normaInicial = "tr" }: { l?: Idioma; normaInicial?: Norma }) {
  const t = TX[l];
  const [norma, setNorma] = useState<Norma>(normaInicial);
  const [dTxt, setDTxt] = useState(normaInicial === "tr" ? "20" : "0.5");
  const [pTxt, setPTxt] = useState(normaInicial === "tr" ? "4" : "10");
  const [n, setN] = useState(1);
  const [carga, setCarga] = useState(l === "en" && normaInicial !== "tr" ? 500 : 200);
  const [mu, setMu] = useState(0.12);
  const [rpm, setRpm] = useState(100);
  const [plano, setPlano] = useState(false);

  const pulg = NORMAS[norma].pulgadas;
  const imperial = l === "en" && pulg; // unidades de fuerza en lbf solo para ACME en inglés

  // Leer ?n=tr&d=20&p=4&e=1
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const nn = q.get("n") as Norma | null;
    if (nn && nn in NORMAS) setNorma(nn);
    if (q.get("d")) setDTxt(q.get("d")!);
    if (q.get("p")) setPTxt(q.get("p")!);
    const e = Number(q.get("e"));
    if (e >= 1 && e <= 8) setN(Math.round(e));
  }, []);

  const leer = (s: string) => {
    const p = s.trim().replace(",", ".").split(/\s+/);
    let v = 0;
    for (const x of p) {
      const [a, b] = x.split("/").map(Number);
      if (!Number.isFinite(a)) return NaN;
      v += b ? a / b : a;
    }
    return v;
  };
  const dNum = leer(dTxt), pNum = leer(pTxt);
  const d = pulg ? dNum * 25.4 : dNum;
  const p = pulg ? 25.4 / pNum : pNum;
  const valido = d > 0 && p > 0 && Number.isFinite(d) && Number.isFinite(p) && p < d / 1.5;
  const r = useMemo(() => (valido ? calcularRosca(norma, d, p, n) : null), [valido, norma, d, p, n]);

  useEffect(() => {
    if (!r) return;
    const q = new URLSearchParams({ n: norma, d: dTxt.trim(), p: pTxt.trim(), ...(n > 1 ? { e: String(n) } : {}) });
    window.history.replaceState(null, "", `${window.location.pathname}?${q}`);
  }, [r, norma, dTxt, pTxt, n]);

  const cambiarNorma = (x: Norma) => {
    setNorma(x);
    if (x === "tr") { setDTxt("20"); setPTxt("4"); } else { setDTxt("1/2"); setPTxt("10"); }
  };
  const elegirSerie = (v: string) => {
    const [a, b] = v.split("|").map(Number);
    if (norma === "tr") { setDTxt(String(a)); setPTxt(String(b)); } else { setDTxt(fraccion(a)); setPTxt(String(b)); }
  };

  const N = (v: number, dec = 2) => num(v, dec, l);
  const L = (mm: number) => (pulg ? `${N(mm / 25.4, 4)}"` : `${mm.toLocaleString(l === "en" ? "en-US" : "es-CL", { maximumFractionDigits: 3 })} mm`);
  const F = imperial ? carga * 4.44822 : carga * 9.80665;
  const mec = r ? mecanica(r, F, mu, rpm) : null;
  const trq = (nm: number) => (imperial ? `${N(nm * 8.85075, 1)} lbf·in` : `${N(nm, 2)} N·m`);
  const pasoNormal = norma === "tr" ? TR_NORMAL.find(([x]) => x === dNum)?.[1] : undefined;

  const bajarDxf = () => {
    if (!r) return;
    const pf = perfil(r, 4);
    const tor: [number, number][] = [[0, pf.tornillo[0][1]], ...pf.tornillo, [4 * r.p, pf.tornillo[pf.tornillo.length - 1][1]]];
    const tue: [number, number][] = [[0, pf.tuerca[0][1]], ...pf.tuerca, [4 * r.p, pf.tuerca[pf.tuerca.length - 1][1]]];
    const nombre = `${t.archivo}-${r.designacion.replace(/[^\w.-]+/g, "")}.dxf`;
    descargar(nombre, dxfPolilineas([
      { capa: "TORNILLO", color: 7, pts: tor },
      { capa: "TUERCA", color: 1, pts: tue },
      { capa: "DIAMETRO_MEDIO", color: 5, pts: [[0, r.d2 / 2], [4 * r.p, r.d2 / 2]] },
    ]));
  };

  return (
    <div className="calc">
      <section className="panel seleccion" aria-label={t.datos}>
        <header className="panel-cab">
          <span className="panel-ico"><Icono n="ajustes" size={22} /></span>
          <div><h2>{t.datos}</h2><p>{t.datosSub}</p></div>
        </header>

        <div className="campo">
          <span className="etq"><b>1</b> {t.norma}</span>
          <div className="seg chico">
            {((normaInicial === "tr" ? ["tr", "acme", "stub"] : ["acme", "stub", "tr"]) as Norma[]).map((x) => (
              <button key={x} className={norma === x ? "on" : ""} onClick={() => cambiarNorma(x)}>{t[x]}</button>
            ))}
          </div>
        </div>

        <div className="campo">
          <span className="etq"><b>2</b> {t.serie}</span>
          <div className="select">
            <select aria-label={t.serie} value={norma === "tr" ? `${dNum}|${pNum}` : `${dNum}|${pNum}`} onChange={(e) => elegirSerie(e.target.value)}>
              {!(norma === "tr" ? TR_NORMAL : ACME_SERIE).some(([a, b]) => a === dNum && b === pNum) && <option value={`${dNum}|${pNum}`}>—</option>}
              {norma === "tr"
                ? TR_NORMAL.map(([a, b]) => <option key={a} value={`${a}|${b}`}>Tr{a}×{String(b).replace(".", l === "es" ? "," : ".")}</option>)
                : ACME_SERIE.map(([a, b]) => <option key={a} value={`${a}|${b}`}>{fraccion(a)}&quot;-{b}</option>)}
            </select>
            <Icono n="chevron" size={18} />
          </div>
        </div>

        <div className="rosca-entradas">
          <label className="campo">
            <span className="etq">{t.tam} ({pulg ? "in" : "mm"})</span>
            <input className="input-grande" type="text" inputMode="decimal" value={dTxt} onChange={(e) => setDTxt(e.target.value)} />
          </label>
          <label className="campo">
            <span className="etq">{pulg ? t.hpp : t.paso}</span>
            <input className="input-grande" type="text" inputMode="decimal" value={pTxt} onChange={(e) => setPTxt(e.target.value)} />
          </label>
          <label className="campo">
            <span className="etq">{t.entradas}</span>
            <input className="input-grande" type="number" min={1} max={8} value={n} onChange={(e) => setN(Math.min(Math.max(Math.round(Number(e.target.value)) || 1, 1), 8))} />
          </label>
        </div>
        {pasoNormal !== undefined && pasoNormal !== pNum && <p className="nota">{t.pasoNormal(N(pasoNormal, 1))}</p>}

        {r && (
          <div className="vista vista-trans">
            <DibujoRosca r={r} etiqueta={t.perfilTit} />
          </div>
        )}
        {r && (
          <div className="calc-tabla-btns">
            <button className="btn-prim" onClick={bajarDxf} data-umami-event="dxf-rosca" data-umami-event-norma={norma} data-umami-event-rosca={r.designacion}>
              <Icono n="descarga" size={18} /> {t.dxf}
            </button>
            <button className="btn-dxf" onClick={() => setPlano(true)} data-umami-event="plano-abrir" data-umami-event-tipo="rosca" data-umami-event-rosca={r.designacion}>
              <Icono n="lapiz" size={18} /> {t.plano}
            </button>
          </div>
        )}
      </section>

      <section className="panel resultados" aria-live="polite">
        {!r ? (
          <div className="vacio"><Icono n="info" size={28} /><p>—</p></div>
        ) : (
          <>
            <div className="resumen">
              <span className="resumen-ico"><Icono n="diametro" size={34} /></span>
              <div className="resumen-txt">
                <h2>{r.designacion}</h2>
                <p>{NORMAS[norma].norma} · {pulg ? `P = ${L(r.p)}` : `P = ${N(r.p, 2)} mm`}{r.n > 1 ? ` · ${r.n} × ${L(r.p)} = ${L(r.lead)}` : ""}</p>
              </div>
            </div>
            <div className="tarjetas">
              <article className="tarjeta">
                <header><h3><Icono n="regla" size={20} className="tarjeta-ico" />{t.tornillo}</h3></header>
                <dl>
                  <D n={t.dMayor} v={L(r.d)} />
                  <D n={t.d2} v={L(r.d2)} dest />
                  <D n={t.d3} v={L(r.d3)} dest />
                  <D n={t.h3} v={L(r.h3)} />
                  <D n={t.cresta} v={L(r.crestaAncho)} />
                </dl>
              </article>
              <article className="tarjeta">
                <header><h3><Icono n="cubo" size={20} className="tarjeta-ico" />{t.tuerca}</h3></header>
                <dl>
                  <D n={t.D4} v={L(r.D4)} />
                  <D n={t.d2} v={L(r.d2)} />
                  <D n={t.D1} v={L(r.D1)} dest />
                  <D n={t.broca} v={L(r.D1)} />
                  <D n={t.holgura} v={L(r.ac)} />
                </dl>
              </article>
              <article className="tarjeta">
                <header><h3><Icono n="ajustes" size={20} className="tarjeta-ico" />{t.torno}</h3></header>
                <dl>
                  <D n={t.prof} v={L(r.h3)} dest />
                  <D n={t.punta} v={L(r.fondoAncho)} dest />
                  <D n={t.avance} v={L(r.lead)} />
                  <D n={t.helice} v={`${N(r.helice, 2)}°`} />
                </dl>
                <p className="nota">{t.carro(`${N(r.alfa, 1)}°`)}</p>
              </article>
              <article className="tarjeta">
                <header><h3><Icono n="calibre" size={20} className="tarjeta-ico" />{t.alambres}</h3></header>
                <dl>
                  <D n={t.alambre} v={L(r.alambre)} />
                  <D n={t.medida} v={L(r.mAlambres)} dest />
                </dl>
                <p className="nota">{t.alambreNota}</p>
              </article>
              <article className="tarjeta tarjeta-ancha">
                <header><h3><Icono n="peso" size={20} className="tarjeta-ico" />{t.fuerza}</h3></header>
                <div className="entradas entradas-3">
                  <label>{imperial ? `${t.carga} (lbf)` : l === "en" ? `${t.carga} (kg)` : t.carga}<input type="number" min={0} value={carga} onChange={(e) => setCarga(Math.max(Number(e.target.value) || 0, 0))} /></label>
                  <label>{t.roce}<input type="number" min={0.01} max={0.5} step={0.01} value={mu} onChange={(e) => setMu(Math.min(Math.max(Number(e.target.value) || 0.01, 0.01), 0.5))} /></label>
                  <label>{t.rpm}<input type="number" min={0} value={rpm} onChange={(e) => setRpm(Math.max(Number(e.target.value) || 0, 0))} /></label>
                </div>
                <div className="seg chico rosca-roces">
                  {t.roces.map(([txt, v, desc]) => (
                    <button key={v} className={mu === v ? "on" : ""} onClick={() => setMu(v)} title={desc}>{txt} · {desc}</button>
                  ))}
                </div>
                {mec && (
                  <dl>
                    <D n={t.subir} v={trq(mec.torqueSubir)} dest />
                    <D n={t.bajar} v={trq(mec.torqueBajar)} />
                    <D n={t.eficiencia} v={`${N(mec.eficiencia * 100, 0)} %`} />
                    <D n={t.autob} v={mec.autoblocante ? t.siCorto : t.noCorto} dest />
                    <D n={t.velocidad} v={imperial ? `${N(mec.velocidad / 25.4, 2)} in/min` : `${N(mec.velocidad, 0)} mm/min`} />
                    <D n={t.potencia} v={imperial ? `${N(mec.potencia / 745.7, 3)} hp` : `${N(mec.potencia, 0)} W`} />
                  </dl>
                )}
                {mec && <p className="nota">{mec.autoblocante ? t.si : t.no}</p>}
                <p className="nota">{t.fuerzaNota}</p>
              </article>
            </div>
            <p className="aviso">{t.aviso}</p>
          </>
        )}
      </section>

      {plano && r && <PlanoRosca l={l} r={r} onCerrar={() => setPlano(false)} />}
    </div>
  );
}

function D({ n, v, dest }: { n: string; v: string; dest?: boolean }) {
  return (
    <div className={`dato ${dest ? "dest" : ""}`}>
      <dt>{n}</dt>
      <dd>{v}</dd>
    </div>
  );
}

/** Corte axial: 2,5 filetes del tornillo (abajo) y de la tuerca (arriba), a escala. */
function DibujoRosca({ r, etiqueta }: { r: Rosca; etiqueta: string }) {
  const k = 3;
  const pf = perfil(r, k);
  const W = 240, H = 150;
  const ancho = k * r.p;
  const alto = r.h3 * 4.2;
  const s = Math.min((W - 30) / ancho, (H - 20) / alto);
  const Rm = r.d2 / 2;
  const x0 = (W - ancho * s) / 2;
  const X = (x: number) => x0 + x * s;
  const Y = (y: number) => H / 2 - (y - Rm) * s;
  const yTor = Y(r.d3 / 2 - r.h3 * 0.9), yTue = Y(r.D4 / 2 + r.h3 * 0.9);
  const tor = `M${X(0)} ${yTor}V${Y(pf.tornillo[0][1])}${pf.tornillo.map(([x, y]) => `L${X(x)} ${Y(y)}`).join("")}L${X(ancho)} ${Y(pf.tornillo[pf.tornillo.length - 1][1])}V${yTor}Z`;
  const tue = `M${X(0)} ${yTue}V${Y(pf.tuerca[0][1])}${pf.tuerca.map(([x, y]) => `L${X(x)} ${Y(y)}`).join("")}L${X(ancho)} ${Y(pf.tuerca[pf.tuerca.length - 1][1])}V${yTue}Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="dibujo-svg" role="img" aria-label={etiqueta}>
      <path d={tue} className="d-cuerpo" />
      <path d={tor} className="d-cuerpo d-eje-chav" />
      <path d={`M${X(0) - 8} ${Y(Rm)}H${X(ancho) + 8}`} className="d-eje-trans" />
      <text x={X(ancho) + 4} y={Y(Rm) - 3} fontSize="9" className="d-txt" textAnchor="end">d2</text>
    </svg>
  );
}
