import type { Metadata } from "next";
import Link from "next/link";
import { CalcRosca } from "@/components/CalcRosca";
import { DatosApp } from "@/components/DatosApp";
import { TablaTr } from "@/components/TablasRosca";
import { alternativas } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "Rosca Trapezoidal Tr: Medidas, Tabla y Cálculo Gratis" },
  description:
    "Calcula gratis la rosca trapezoidal de tu husillo: diámetros de tornillo y tuerca, datos para tornear, torque y autoblocante, con DXF del perfil y plano.",
  alternates: alternativas("/roscas-trapezoidales/", "/en/trapezoidal-thread/", "es"),
};

export default function RoscasTrapezoidales() {
  return (
    <>
      <DatosApp nombre="Calculadora de rosca trapezoidal" descripcion={metadata.description as string} ruta="/roscas-trapezoidales/" l="es" />
      <div className="intro">
        <span className="ceja">Husillos y tuercas</span>
        <h1>Calculadora de rosca trapezoidal Tr</h1>
        <p>
          Elige el tamaño del husillo y obtén las medidas del tornillo y de la tuerca, lo necesario para tornearla, el torque para mover
          la carga y si es autoblocante. Incluye el DXF del perfil y el plano de fabricación.
        </p>
      </div>
      <CalcRosca l="es" normaInicial="tr" />

      <section className="texto">
        <h2>Tabla de roscas trapezoidales Tr (DIN 103, paso normal)</h2>
        <p>
          Medidas básicas en mm. d2 es el diámetro medio (igual en tornillo y tuerca), d3 el núcleo del tornillo, D1 el agujero de la
          tuerca antes de roscar y D4 el fondo de la rosca de la tuerca. La punta de la herramienta es el ancho del fondo del filete.
        </p>
        <TablaTr l="es" />

        <h2>Cómo se lee la designación Tr</h2>
        <p>
          <b>Tr20×4</b> es una rosca trapezoidal métrica de 20 mm de diámetro y 4 mm de paso, de una entrada y a derechas. Cuando tiene
          varias entradas se escribe el avance y luego el paso: <b>Tr20×8(P4)</b> es de dos entradas, avanza 8 mm por vuelta y su perfil
          es el de paso 4. <b>LH</b> indica rosca a izquierdas y al final va la clase de tolerancia: <b>7H</b> para la tuerca y{" "}
          <b>7e</b> para el tornillo son las más comunes en husillos de uso general.
        </p>

        <h2>Ejemplo resuelto: husillo Tr20×4</h2>
        <ul>
          <li>Ø medio d2 = 20 − 2 = 18 mm; núcleo d3 = 20 − 2 × 2,25 = 15,5 mm.</li>
          <li>Tuerca: agujero D1 = 16 mm (broca de 16) y fondo D4 = 20,5 mm.</li>
          <li>Profundidad de pasada en el torno: 2,25 mm; punta de herramienta de 1,33 mm de ancho afilada a 30°.</li>
          <li>Levantando 200 kg con bronce lubricado (μ = 0,12): 3,5 N·m para subir, rendimiento cercano al 36 % y es autoblocante.</li>
        </ul>

        <h2>Preguntas frecuentes</h2>
        <details open>
          <summary>¿Cuál es la diferencia entre rosca trapezoidal y rosca ACME?</summary>
          <p>
            Las dos tienen perfil trapecial para husillos. La Tr métrica (DIN 103 / ISO 2904) tiene flancos a 30° y medidas en mm; la
            ACME (ASME B1.5) tiene flancos a 29° y se mide en pulgadas e hilos por pulgada. No son intercambiables: una tuerca Tr no
            entra bien en un tornillo ACME aunque el diámetro se parezca. Para ACME, vea la{" "}
            <Link href="/roscas-acme/">calculadora de rosca ACME</Link>.
          </p>
        </details>
        <details>
          <summary>¿Cuándo un husillo es autoblocante?</summary>
          <p>
            Cuando el roce del filete es mayor que la inclinación de la hélice: la carga no puede hacer girar el husillo por sí sola.
            Los husillos Tr de una entrada con tuerca de bronce casi siempre lo son; con varias entradas o roce bajo dejan de serlo. La
            calculadora lo indica para la carga y el coeficiente de roce que ingreses. Con vibraciones conviene no confiar solo en eso
            y usar un freno.
          </p>
        </details>
        <details>
          <summary>¿Qué broca uso para la tuerca?</summary>
          <p>
            El agujero de la tuerca antes de roscar es D1 = d − P. Para Tr20×4 es 16 mm, para Tr24×5 es 19 mm y para Tr30×6 es 24 mm.
            La rosca interior se termina en el torno con una herramienta de interiores o con un macho trapecial.
          </p>
        </details>
        <details>
          <summary>¿Cómo se mide una rosca trapezoidal?</summary>
          <p>
            El diámetro exterior se mide con pie de metro, pero el que define el ajuste es el diámetro medio. Se controla con el método
            de los tres alambres: la calculadora da el diámetro de alambre óptimo y la medida sobre alambres. Para Tr20×4 son alambres
            de 2,07 mm y una medida básica de 20,61 mm, a la que se le resta la tolerancia de la clase.
          </p>
        </details>
        <details>
          <summary>¿De qué material se hacen el husillo y la tuerca?</summary>
          <p>
            Lo habitual es husillo de acero SAE 1045 o inoxidable y tuerca de bronce, porque el par acero-bronce desliza bien y la tuerca
            es la pieza de desgaste que se reemplaza. Para cargas livianas se usan tuercas de POM o nylon.
          </p>
        </details>
      </section>
    </>
  );
}
