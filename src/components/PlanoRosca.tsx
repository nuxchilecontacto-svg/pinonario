"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { descargar, dxfPlano } from "@/lib/dxf";
import { LOCALE, type Idioma } from "@/lib/idioma";
import { svgPlano } from "@/lib/plano";
import { generarPlanoRosca } from "@/lib/planoRosca";
import { NORMAS, type Rosca } from "@/lib/roscas";
import { Icono } from "./Iconos";

const TX = {
  es: {
    titulo: "Plano de fabricación", sub: "Husillo o tuerca con la rosca calculada. Ajuste los largos y diámetros de la pieza.",
    cerrar: "Cerrar", pieza: "Pieza", tornillo: "Husillo", tuerca: "Tuerca",
    largoTotal: "Largo total", largoRosca: "Largo roscado", munon: "Ø parte lisa", dExt: "Ø exterior", largo: "Largo",
    clase: "Clase de tolerancia", izq: "Rosca a izquierdas (LH)",
    cantidad: "Cantidad", material: "Material", tratamiento: "Tratamiento térmico", referencia: "Referencia / cliente (opcional)",
    pdf: "Imprimir o guardar PDF", dxf: "Descargar DXF del plano", ampliar: "Ampliar plano", reducir: "Ver plano completo", desliza: "Desliza para recorrer el plano.",
    archivo: { tornillo: "plano-husillo", tuerca: "plano-tuerca" },
    av: {
      munon: "La parte lisa no puede ser más gruesa que la rosca: se dibuja igual al Ø nominal.",
      largo: "El largo roscado es mayor que el total: se dibuja roscado completo.",
      pared: "Pared delgada: el Ø exterior de la tuerca deja poco material sobre la rosca.",
    },
    bloqueado: "No se pudo abrir la ventana de impresión. Permita las ventanas emergentes para este sitio.",
    materialesT: ["Acero SAE 1045", "Acero SAE 4140", "Acero inoxidable AISI 304", "Acero inoxidable AISI 316", "Acero SAE 1020"],
    materialesN: ["Bronce SAE 660", "Bronce fosforado", "Fundición gris", "Acero SAE 1045", "Nylon / poliamida", "POM (acetal)"],
    tratamientos: ["Sin tratamiento", "Bonificado", "Templado por inducción", "Nitrurado"],
  },
  en: {
    titulo: "Manufacturing drawing", sub: "Lead screw or nut with the calculated thread. Adjust the part lengths and diameters.",
    cerrar: "Close", pieza: "Part", tornillo: "Lead screw", tuerca: "Nut",
    largoTotal: "Overall length", largoRosca: "Thread length", munon: "Plain end Ø", dExt: "Outside Ø", largo: "Length",
    clase: "Tolerance class", izq: "Left-hand thread (LH)",
    cantidad: "Quantity", material: "Material", tratamiento: "Heat treatment", referencia: "Reference / customer (optional)",
    pdf: "Print or save PDF", dxf: "Download drawing DXF", ampliar: "Zoom in", reducir: "Fit to screen", desliza: "Swipe to move around the drawing.",
    archivo: { tornillo: "lead-screw-drawing", tuerca: "nut-drawing" },
    av: {
      munon: "The plain end cannot be larger than the thread: it is drawn at the nominal diameter.",
      largo: "Thread length exceeds the overall length: drawn fully threaded.",
      pared: "Thin wall: the nut outside diameter leaves little material over the thread.",
    },
    bloqueado: "Could not open the print window. Please allow pop-ups for this site.",
    materialesT: ["1045 steel", "4140 steel", "304 stainless steel", "316 stainless steel", "1018 steel"],
    materialesN: ["SAE 660 bronze", "Phosphor bronze", "Gray cast iron", "1045 steel", "Nylon", "Acetal (POM)"],
    tratamientos: ["None", "Quenched and tempered", "Induction hardened", "Nitrided"],
  },
};

export function PlanoRosca({ l, r, onCerrar }: { l: Idioma; r: Rosca; onCerrar: () => void }) {
  const t = TX[l];
  const pulg = NORMAS[r.norma].pulgadas;
  const u = pulg ? "in" : "mm";
  const k = pulg ? 25.4 : 1; // unidades del formulario → mm
  const red = (mm: number, paso: number) => Math.round(mm / k / paso) * paso;
  const ref = useRef<HTMLDialogElement>(null);
  const [pieza, setPieza] = useState<"tornillo" | "tuerca">("tornillo");
  const [largoTotal, setLargoTotal] = useState(red(Math.max(r.d * 15, 100), pulg ? 1 : 10));
  const [largoRosca, setLargoRosca] = useState(red(Math.max(r.d * 12, 80), pulg ? 1 : 10));
  const [dMunon, setDMunon] = useState(pulg ? Math.floor((r.d3 / 25.4) * 8) / 8 : Math.floor(r.d3));
  const [dExt, setDExt] = useState(red(r.d * 1.6 + 10, pulg ? 0.25 : 5));
  const [largoTuerca, setLargoTuerca] = useState(red(r.d * 1.5, pulg ? 0.25 : 5));
  const claseIni = (p: "tornillo" | "tuerca") => (r.norma === "tr" ? (p === "tornillo" ? "7e" : "7H") : r.norma === "acme" ? "2G" : "");
  const [clase, setClase] = useState(claseIni("tornillo"));
  const [izq, setIzq] = useState(false);
  const [cantidad, setCantidad] = useState(1);
  const [material, setMaterial] = useState(t.materialesT[0]);
  const [tratamiento, setTratamiento] = useState(t.tratamientos[0]);
  const [referencia, setReferencia] = useState("");
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const cambiarPieza = (p: "tornillo" | "tuerca") => {
    setPieza(p);
    setClase(claseIni(p));
    setMaterial(p === "tornillo" ? t.materialesT[0] : t.materialesN[0]);
  };

  const plano = useMemo(
    () =>
      generarPlanoRosca({
        l, u, r, pieza, izquierda: izq, clase: clase.trim(),
        largoTotal: largoTotal * k, largoRosca: largoRosca * k, dMunon: dMunon * k,
        dExt: dExt * k, largoTuerca: largoTuerca * k,
        cantidad, material, tratamiento, referencia: referencia.trim(),
        fecha: new Date().toLocaleDateString(LOCALE[l]),
      }),
    [l, u, r, pieza, izq, clase, largoTotal, largoRosca, dMunon, dExt, largoTuerca, k, cantidad, material, tratamiento, referencia],
  );
  const svg = useMemo(() => svgPlano(plano), [plano]);

  const avisos: string[] = [];
  if (pieza === "tornillo" && largoRosca < largoTotal && dMunon * k > r.d + 1e-6) avisos.push(t.av.munon);
  if (pieza === "tornillo" && largoRosca > largoTotal) avisos.push(t.av.largo);
  if (pieza === "tuerca" && (dExt * k - r.D4) / 2 < Math.max(3, 0.12 * r.d)) avisos.push(t.av.pared);

  const nombre = `${t.archivo[pieza]}-${r.designacion.replace(/[^\w.-]+/g, "")}${izq ? "-LH" : ""}`;
  const imprimir = () => {
    const w = window.open("", "_blank");
    if (!w) return alert(t.bloqueado);
    w.document.write(
      `<!doctype html><html><head><meta charset="utf-8"><title>${nombre}</title><style>@page{size:A4 landscape;margin:0}html,body{margin:0;background:#fff}svg{display:block;width:297mm;height:210mm}</style></head><body>${svg}<script>window.onload=function(){window.print()}<\/script></body></html>`,
    );
    w.document.close();
  };
  const num = (v: string) => Math.max(Number(v.replace(",", ".")) || 0, 0);
  const un = ` (${u})`;

  return (
    <dialog ref={ref} className="plano-dlg" onClose={onCerrar} aria-labelledby="plano-rosca-tit">
      <header className="plano-cab">
        <div>
          <h2 id="plano-rosca-tit">{t.titulo}</h2>
          <p>{t.sub}</p>
        </div>
        <button className="plano-x" onClick={() => ref.current?.close()} aria-label={t.cerrar}>×</button>
      </header>

      <div className="plano-cuerpo">
        <form className="plano-form" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>{t.pieza}</legend>
            <div className="seg chico">
              {(["tornillo", "tuerca"] as const).map((p) => (
                <button type="button" key={p} className={pieza === p ? "on" : ""} onClick={() => cambiarPieza(p)}>{t[p]}</button>
              ))}
            </div>
            {pieza === "tornillo" ? (
              <>
                <div className="plano-par">
                  <label>{t.largoTotal}{un}<input type="number" min={0} step="any" value={largoTotal} onChange={(e) => setLargoTotal(num(e.target.value))} /></label>
                  <label>{t.largoRosca}{un}<input type="number" min={0} step="any" value={largoRosca} onChange={(e) => setLargoRosca(num(e.target.value))} /></label>
                </div>
                {largoRosca < largoTotal && (
                  <label>{t.munon}{un}<input type="number" min={0} step="any" value={dMunon} onChange={(e) => setDMunon(num(e.target.value))} /></label>
                )}
              </>
            ) : (
              <div className="plano-par">
                <label>{t.dExt}{un}<input type="number" min={0} step="any" value={dExt} onChange={(e) => setDExt(num(e.target.value))} /></label>
                <label>{t.largo}{un}<input type="number" min={0} step="any" value={largoTuerca} onChange={(e) => setLargoTuerca(num(e.target.value))} /></label>
              </div>
            )}
            <div className="plano-par">
              <label>{t.clase}<input type="text" value={clase} maxLength={8} onChange={(e) => setClase(e.target.value)} /></label>
            </div>
            <label className="check-mini">
              <input type="checkbox" checked={izq} onChange={(e) => setIzq(e.target.checked)} />
              {t.izq}
            </label>
          </fieldset>

          <fieldset>
            <div className="plano-par">
              <label>{t.cantidad}<input type="number" min={1} value={cantidad} onChange={(e) => setCantidad(Math.max(Math.round(Number(e.target.value)) || 1, 1))} /></label>
            </div>
            <label>{t.material}<input type="text" list="pr-materiales" value={material} onChange={(e) => setMaterial(e.target.value)} /></label>
            <label>{t.tratamiento}<input type="text" list="pr-tratamientos" value={tratamiento} onChange={(e) => setTratamiento(e.target.value)} /></label>
            <label>{t.referencia}<input type="text" value={referencia} maxLength={60} onChange={(e) => setReferencia(e.target.value)} /></label>
            <datalist id="pr-materiales">{(pieza === "tornillo" ? t.materialesT : t.materialesN).map((x) => <option key={x} value={x} />)}</datalist>
            <datalist id="pr-tratamientos">{t.tratamientos.map((x) => <option key={x} value={x} />)}</datalist>
          </fieldset>

          {avisos.length > 0 && (
            <ul className="plano-avisos">
              {avisos.map((a) => <li key={a}>{a}</li>)}
            </ul>
          )}
        </form>

        <div className="plano-der">
          <div className={`plano-vista${zoom ? " zoom" : ""}`} onClick={() => !zoom && setZoom(true)} dangerouslySetInnerHTML={{ __html: svg }} />
          <div className="plano-zoom">
            <button type="button" className="plano-zoom-btn" onClick={() => setZoom(!zoom)} data-umami-event={zoom ? undefined : "plano-zoom"}>
              {zoom ? t.reducir : <>🔍 {t.ampliar}</>}
            </button>
            {zoom && <span className="nota">{t.desliza}</span>}
          </div>
          <div className="plano-btns">
            <button className="btn-prim" onClick={imprimir} data-umami-event="plano-pdf" data-umami-event-tipo="rosca" data-umami-event-pieza={pieza} data-umami-event-rosca={r.designacion}><Icono n="impresora" size={18} /> {t.pdf}</button>
            <button className="btn-dxf" onClick={() => descargar(`${nombre}.dxf`, dxfPlano(plano))} data-umami-event="plano-dxf" data-umami-event-tipo="rosca" data-umami-event-pieza={pieza} data-umami-event-rosca={r.designacion}><Icono n="descarga" size={18} /> {t.dxf}</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
