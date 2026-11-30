"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cadenaPorId } from "@/lib/cadenas";
import { calcularPinon, Z_MAX, Z_MIN, type Hileras } from "@/lib/calculo";
import { descargar, dxfPinon } from "@/lib/dxf";
import { largo, type Unidad } from "@/lib/formato";
import { codigo, type Idioma } from "@/lib/idioma";
import { DibujoPinon } from "./DibujoPinon";
import { Icono } from "./Iconos";
import { PlanoPinon } from "./PlanoPinon";

const TX = {
  es: {
    tit: (c: string) => `Calcula tu piñón ${c}`, sub: "Elige los dientes: medidas al instante, DXF para corte y plano de fabricación.",
    z: "Dientes (Z)", hileras: "Hileras", h: ["", "Simple", "Doble", "Triple"],
    dp: "Ø primitivo", de: "Ø exterior", df: "Ø fondo", mc: "Pie de metro", cubo: "Cubo máx.", bf: "Ancho diente",
    dxf: "Descargar DXF para corte", plano: "Generar plano", completa: "Abrir en la calculadora completa →", archivo: "pinon", calc: "/",
  },
  en: {
    tit: (c: string) => `Calculate your ${c} sprocket`, sub: "Pick the tooth count: instant dimensions, a DXF for cutting and a manufacturing drawing.",
    z: "Teeth (N)", hileras: "Strands", h: ["", "Simplex", "Duplex", "Triplex"],
    dp: "Pitch Ø", de: "Outside Ø", df: "Bottom Ø", mc: "Caliper", cubo: "Max hub", bf: "Tooth width",
    dxf: "Download DXF for cutting", plano: "Create drawing", completa: "Open in the full calculator →", archivo: "sprocket", calc: "/en/",
  },
};

/** Calculadora compacta para las páginas de tabla: lo que la tabla sola no entrega (DXF y plano). */
export function CalcTabla({ cadenaId, l }: { cadenaId: string; l: Idioma }) {
  const t = TX[l];
  const c = cadenaPorId(cadenaId)!;
  const u: Unidad = l === "en" ? "in" : "mm";
  const [z, setZ] = useState(20);
  const [hileras, setHileras] = useState<Hileras>(1);
  const [plano, setPlano] = useState(false);
  const zv = Math.min(Math.max(Math.round(z) || Z_MIN, Z_MIN), Z_MAX);
  const r = useMemo(() => calcularPinon(c, zv, hileras), [c, zv, hileras]);
  const cod = codigo(c, l);
  const agujero = Math.max(Math.round((r.dCuboMax * 0.95 * 0.25) / 5) * 5, 8);
  const dCubo = Math.max(Math.floor(r.dCuboMax * 0.95), 0);
  const L = (mm: number) => `${largo(mm, u, l)}${u === "in" ? '"' : " mm"}`;

  return (
    <section className="calc-tabla no-print" aria-label={t.tit(cod)}>
      <div className="calc-tabla-in">
        <div className="calc-tabla-datos">
          <h2>{t.tit(cod)}</h2>
          <p className="nota">{t.sub}</p>
          <div className="fila2">
            <label className="mini">{t.z}
              <input type="number" min={Z_MIN} max={Z_MAX} value={z} className="num-grande" onChange={(e) => setZ(Number(e.target.value))} onBlur={() => setZ(zv)} />
            </label>
            <div className="mini">{t.hileras}
              <div className="seg chico">
                {([1, 2, 3] as Hileras[]).map((h) => (
                  <button key={h} className={hileras === h ? "on" : ""} onClick={() => setHileras(h)}>{t.h[h]}</button>
                ))}
              </div>
            </div>
          </div>
          <dl className="calc-tabla-res">
            <div><dt>{t.dp}</dt><dd>{L(r.dp)}</dd></div>
            <div className="dest"><dt>{t.de}</dt><dd>{L(r.deRec)}</dd></div>
            <div><dt>{t.df}</dt><dd>{L(r.df)}</dd></div>
            <div><dt>{t.mc}</dt><dd>{L(r.dCalibre)}</dd></div>
            <div><dt>{t.bf}</dt><dd>{L(hileras > 1 ? r.bfTotal : r.bf1)}</dd></div>
            <div><dt>{t.cubo}</dt><dd>{L(r.dCuboMax)}</dd></div>
          </dl>
          <div className="calc-tabla-btns">
            <button className="btn-prim" onClick={() => descargar(`${t.archivo}-${cod.replace(/\s+/g, "")}-${l === "en" ? "N" : "Z"}${zv}.dxf`, dxfPinon({ z: zv, dp: r.dp, de: r.deRec, df: r.df, d1: c.d1, agujero }))}
              data-umami-event="dxf-pinon" data-umami-event-origen="tabla" data-umami-event-cadena={cod} data-umami-event-z={zv} data-umami-event-hileras={hileras}>
              <Icono n="descarga" size={18} /> {t.dxf}
            </button>
            <button className="btn-dxf" onClick={() => setPlano(true)}
              data-umami-event="plano-abrir" data-umami-event-origen="tabla" data-umami-event-cadena={cod} data-umami-event-z={zv}>
              <Icono n="lapiz" size={18} /> {t.plano}
            </button>
          </div>
          <p className="nota"><Link href={`${t.calc}?c=${c.id}&z=${zv}&h=${hileras}&u=${u}`}>{t.completa}</Link></p>
        </div>
        <div className="calc-tabla-dibujo">
          <DibujoPinon z={zv} p={c.p} d1={c.d1} dp={r.dp} de={r.deRec} df={r.df} dCubo={dCubo} agujero={agujero} />
        </div>
      </div>
      {plano && (
        <PlanoPinon l={l} u={u} pieza={{ tipo: "pinon", cadena: c, z: zv, hileras, r }}
          cuboInicial={{ con: true, dCubo, largo: Math.round((r.bfTotal + 1.6 * c.p) / 5) * 5, agujero }}
          onCerrar={() => setPlano(false)} />
      )}
    </section>
  );
}
