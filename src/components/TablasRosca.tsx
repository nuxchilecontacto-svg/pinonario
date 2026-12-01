import { num } from "@/lib/formato";
import type { Idioma } from "@/lib/idioma";
import { ACME_SERIE, calcularRosca, fraccion, TR_NORMAL } from "@/lib/roscas";

/** Tabla de roscas Tr con paso normal (ISO 2904), medidas básicas DIN 103 en mm. */
export function TablaTr({ l }: { l: Idioma }) {
  const N = (v: number) => num(v, 2, l);
  const en = l === "en";
  return (
    <div className="tabla-wrap">
      <table className="tabla">
        <thead>
          <tr>
            <th>{en ? "Size" : "Rosca"}</th>
            <th>{en ? "Pitch Ø d2" : "Ø medio d2"}</th>
            <th>{en ? "Screw minor Ø d3" : "Ø núcleo d3"}</th>
            <th>{en ? "Nut minor Ø D1" : "Ø menor tuerca D1"}</th>
            <th>{en ? "Nut major Ø D4" : "Ø mayor tuerca D4"}</th>
            <th>{en ? "Thread depth h3" : "Prof. filete h3"}</th>
            <th>{en ? "Tool tip flat" : "Punta herramienta"}</th>
          </tr>
        </thead>
        <tbody>
          {TR_NORMAL.map(([d, p]) => {
            const r = calcularRosca("tr", d, p);
            return (
              <tr key={d}>
                <td><b>{r.designacion.replace(".", en ? "." : ",")}</b></td>
                <td>{N(r.d2)}</td><td>{N(r.d3)}</td><td>{N(r.D1)}</td><td>{N(r.D4)}</td><td>{N(r.h3)}</td><td>{N(r.fondoAncho)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Tabla ACME de uso general (ASME B1.5) o Stub ACME (B1.8): medidas básicas en pulgadas. */
export function TablaAcme({ l, stub = false }: { l: Idioma; stub?: boolean }) {
  const N = (v: number) => num(v / 25.4, 4, l);
  const en = l === "en";
  return (
    <div className="tabla-wrap">
      <table className="tabla">
        <thead>
          <tr>
            <th>{en ? "Size – TPI" : "Medida – hilos/pulg."}</th>
            <th>{en ? "Pitch P" : "Paso P"}</th>
            <th>{en ? "Pitch Ø (basic)" : "Ø medio (básico)"}</th>
            <th>{en ? "Screw minor Ø" : "Ø menor tornillo"}</th>
            <th>{en ? "Nut minor Ø" : "Ø menor tuerca"}</th>
            <th>{en ? "Nut major Ø" : "Ø mayor tuerca"}</th>
            <th>{en ? "Thread depth" : "Prof. filete"}</th>
          </tr>
        </thead>
        <tbody>
          {ACME_SERIE.map(([d, hpp]) => {
            const r = calcularRosca(stub ? "stub" : "acme", d * 25.4, 25.4 / hpp);
            return (
              <tr key={d}>
                <td><b>{fraccion(d)}&quot;-{hpp}</b></td>
                <td>{N(r.p)}</td><td>{N(r.d2)}</td><td>{N(r.d3)}</td><td>{N(r.D1)}</td><td>{N(r.D4)}</td><td>{N(r.h3)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
