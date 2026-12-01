import { num } from "@/lib/formato";
import type { Idioma } from "@/lib/idioma";

/** Equivalencias DP ↔ módulo, con el módulo normalizado (ISO 54) más cercano para mostrar que no son intercambiables. */
const DPS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 18, 20, 24, 32];
const MODULOS_ISO = [1, 1.125, 1.25, 1.375, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 25, 28, 32];

export function TablaDP({ l }: { l: Idioma }) {
  const en = l === "en";
  const f = (v: number, max: number) => v.toLocaleString(en ? "en-US" : "es-CL", { maximumFractionDigits: max });
  return (
    <div className="tabla-wrap">
      <table className="tabla">
        <thead>
          <tr>
            <th>DP</th>
            <th>{en ? "Equivalent module (mm)" : "Módulo equivalente (mm)"}</th>
            <th>{en ? "Circular pitch (in)" : "Paso circular (pulg.)"}</th>
            <th>{en ? "Whole depth (in)" : "Altura del diente (mm)"}</th>
            <th>{en ? "Nearest standard module" : "Módulo normalizado más cercano"}</th>
          </tr>
        </thead>
        <tbody>
          {DPS.map((dp) => {
            const m = 25.4 / dp;
            const cerca = MODULOS_ISO.reduce((a, b) => (Math.abs(b - m) < Math.abs(a - m) ? b : a));
            return (
              <tr key={dp}>
                <td><b>DP {f(dp, 2)}</b></td>
                <td>{num(m, 3, l)}</td>
                <td>{num(Math.PI / dp, 4, l)}</td>
                <td>{en ? num(2.25 / dp, 4, l) : num(2.25 * m, 2, l)}</td>
                <td>m {f(cerca, 3)} ({num(((cerca - m) / m) * 100, 1, l)} %)</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
