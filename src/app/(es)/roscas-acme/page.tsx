import type { Metadata } from "next";
import Link from "next/link";
import { CalcRosca } from "@/components/CalcRosca";
import { DatosApp } from "@/components/DatosApp";
import { TablaAcme } from "@/components/TablasRosca";
import { alternativas } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "Rosca ACME: Medidas, Tabla en Pulgadas y Cálculo Gratis" },
  description:
    "Calcula gratis una rosca ACME o Stub ACME: diámetros de tornillo y tuerca en pulgadas, datos para tornear, torque del husillo, DXF del perfil y plano.",
  alternates: alternativas("/roscas-acme/", "/en/acme-thread/", "es"),
};

export default function RoscasAcme() {
  return (
    <>
      <DatosApp nombre="Calculadora de rosca ACME" descripcion={metadata.description as string} ruta="/roscas-acme/" l="es" />
      <div className="intro">
        <span className="ceja">Husillos y tuercas</span>
        <h1>Calculadora de rosca ACME</h1>
        <p>
          Medidas del tornillo y de la tuerca ACME y Stub ACME en pulgadas, datos para tornear, torque y autoblocante, con DXF del
          perfil y plano de fabricación.
        </p>
      </div>
      <CalcRosca l="es" normaInicial="acme" />

      <section className="texto">
        <h2>Tabla de roscas ACME de uso general (ASME B1.5)</h2>
        <p>
          Medidas básicas en pulgadas para la serie preferida. El tornillo tiene su diámetro mayor igual al nominal; la tuerca queda
          más grande en el fondo por la holgura de 0,020&quot; en diámetro (0,010&quot; con más de 10 hilos por pulgada).
        </p>
        <TablaAcme l="es" />

        <h2>Tabla Stub ACME (ASME B1.8)</h2>
        <p>
          Mismo ángulo de 29° pero con filete más bajo (0,3 × paso en vez de 0,5 × paso). Se usa cuando la pared es delgada, por
          ejemplo en tubos roscados o piezas de poco diámetro.
        </p>
        <TablaAcme l="es" stub />

        <h2>Cómo se lee una rosca ACME</h2>
        <p>
          <b>1/2&quot;-10 ACME-2G</b> es una rosca ACME de 1/2 pulgada de diámetro con 10 hilos por pulgada (paso 0,1&quot;), de uso
          general y clase 2G. Las clases 2G, 3G y 4G van de más holgada a más precisa; la 2G es la habitual. Si tiene varias entradas
          se indica el avance (por ejemplo, <b>1/2&quot;-10 ACME 2 entradas</b> avanza 0,2&quot; por vuelta) y <b>LH</b> para rosca a
          izquierdas.
        </p>

        <h2>Preguntas frecuentes</h2>
        <details open>
          <summary>¿Es lo mismo rosca ACME que rosca trapezoidal Tr?</summary>
          <p>
            No. La ACME tiene flancos a 29° y medidas en pulgadas; la Tr métrica tiene flancos a 30° y medidas en mm. Una tuerca Tr no
            sirve para un tornillo ACME. Para husillos métricos use la{" "}
            <Link href="/roscas-trapezoidales/">calculadora de rosca trapezoidal Tr</Link>.
          </p>
        </details>
        <details>
          <summary>¿Qué broca lleva una tuerca ACME?</summary>
          <p>
            El agujero mínimo de la tuerca es el diámetro nominal menos el paso: para 1/2&quot;-10 son 0,400&quot;; para 3/4&quot;-6, 0,583&quot;;
            para 1&quot;-5, 0,800&quot;. Se taladra un poco por debajo y se termina con la herramienta de interiores.
          </p>
        </details>
        <details>
          <summary>¿Qué ancho de punta lleva la herramienta?</summary>
          <p>
            El ancho del fondo del filete: 0,3707 × paso menos 0,259 × la holgura. Para 10 hilos por pulgada son 0,0319&quot;; la calculadora
            lo da para cualquier paso.
          </p>
        </details>
        <details>
          <summary>¿Cuándo usar Stub ACME en vez de ACME?</summary>
          <p>
            Cuando no hay espesor suficiente para el filete completo, como en tubos o piezas huecas. El Stub ACME transmite menos carga
            por filete porque el contacto es más bajo, así que la tuerca debe ser más larga para la misma carga.
          </p>
        </details>
      </section>
    </>
  );
}
