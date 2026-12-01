import type { Metadata } from "next";
import { alternativas } from "@/lib/idioma";
import { CalcEngranajes } from "@/components/CalcEngranajes";
import { DatosApp } from "@/components/DatosApp";
import { TablaDP } from "@/components/TablaDP";

export const metadata: Metadata = {
  title: { absolute: "Calculadora de Engranajes: Módulo o DP, Medidas y DXF" },
  description:
    "Calcula gratis engranajes por módulo o diametral pitch (DP): diámetros, medida Wk para el pie de metro, distancia entre centros, plano y DXF del perfil.",
  alternates: alternativas("/engranajes/", "/en/gears/", "es"),
  openGraph: {
    title: "Calculadora de Engranajes: Módulo o DP, Medidas y DXF",
    description: "Engranajes rectos ISO 53: diámetros, Wk, espesor cordal, pareja y DXF para corte. Módulo o diametral pitch.",
    images: [{ url: "/img/taller-engranajes.jpg", width: 427, height: 760 }],
  },
};

export default function Engranajes() {
  return (
    <>
      <DatosApp nombre="Calculadora de engranajes rectos" descripcion={metadata.description as string} ruta="/engranajes/" l="es" />
      <div className="intro">
        <span className="ceja">Engranajes rectos</span>
        <h1>Calculadora de engranajes por módulo o diametral pitch</h1>
        <p>Módulo o diametral pitch (DP) y número de dientes: todas las medidas para tallar y controlar el engranaje, la pareja, el plano de fabricación y el DXF del perfil.</p>
      </div>
      <CalcEngranajes />

      <section className="texto">
        <h2>Fórmulas de engranajes rectos</h2>
        <p>
          Para engranajes de dientes rectos con perfil de evolvente normalizado (ISO 53 / AGMA de profundidad completa), sin
          desplazamiento de perfil (x = 0). Z = número de dientes, α = ángulo de presión (normalmente 20°).
        </p>
        <div className="tabla-wrap">
          <table className="tabla tabla-formulas">
            <thead><tr><th>Medida</th><th>Por módulo m (mm)</th><th>Por diametral pitch DP (pulgadas)</th></tr></thead>
            <tbody>
              <tr><td>Diámetro primitivo</td><td>d = m · Z</td><td>D = Z ÷ DP</td></tr>
              <tr><td>Diámetro exterior</td><td>da = m · (Z + 2)</td><td>OD = (Z + 2) ÷ DP</td></tr>
              <tr><td>Diámetro de fondo</td><td>df = m · (Z − 2,5)</td><td>(Z − 2,5) ÷ DP</td></tr>
              <tr><td>Altura de cabeza</td><td>ha = m</td><td>1 ÷ DP</td></tr>
              <tr><td>Altura de pie</td><td>hf = 1,25 · m</td><td>1,25 ÷ DP</td></tr>
              <tr><td>Altura total del diente</td><td>h = 2,25 · m</td><td>2,25 ÷ DP</td></tr>
              <tr><td>Paso circular</td><td>p = π · m</td><td>π ÷ DP</td></tr>
              <tr><td>Espesor del diente en el primitivo</td><td>s = π · m ÷ 2</td><td>π ÷ (2 · DP)</td></tr>
              <tr><td>Diámetro base</td><td colSpan={2}>db = d · cos α</td></tr>
              <tr><td>Distancia entre centros</td><td>a = m · (Z1 + Z2) ÷ 2</td><td>C = (Z1 + Z2) ÷ (2 · DP)</td></tr>
              <tr><td>Conversión</td><td>m = 25,4 ÷ DP</td><td>DP = 25,4 ÷ m</td></tr>
              <tr><td>Dientes a abarcar para Wk (α = 20°)</td><td colSpan={2}>k = Z ÷ 9 + 0,5, redondeado al entero más cercano</td></tr>
              <tr><td>Medida sobre k dientes</td><td colSpan={2}>Wk = m · cos α · [π · (k − 0,5) + Z · inv α], con inv 20° = 0,014904</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Ejemplo resuelto: engranaje módulo 2 de 40 dientes</h2>
        <p>Módulo 2, Z = 40, α = 20°, sin desplazamiento:</p>
        <ul>
          <li>Diámetro primitivo: d = 2 × 40 = <b>80 mm</b>.</li>
          <li>Diámetro exterior (a tornear): da = 2 × (40 + 2) = <b>84 mm</b>.</li>
          <li>Diámetro de fondo: df = 2 × (40 − 2,5) = <b>75 mm</b>; altura del diente h = 2,25 × 2 = 4,5 mm.</li>
          <li>Paso circular: p = π × 2 = 6,283 mm; espesor del diente en el primitivo 3,142 mm.</li>
          <li>Control con pie de metro: k = 40 ÷ 9 + 0,5 = 4,94 → <b>5 dientes</b>; W5 = 2 × 0,9397 × (π × 4,5 + 40 × 0,014904) = <b>27,69 mm</b>.</li>
          <li>Con calibre de dientes: espesor cordal 3,14 mm medido a una altura cordal de 2,03 mm.</li>
        </ul>

        <h2>Ejemplo: pareja de 20 y 40 dientes, módulo 2</h2>
        <ul>
          <li>Relación de transmisión: 40 ÷ 20 = <b>2 : 1</b>.</li>
          <li>Distancia entre centros: a = 2 × (20 + 40) ÷ 2 = <b>60 mm</b>.</li>
          <li>Piñón de 20 dientes: d = 40 mm, da = 44 mm, df = 35 mm, W3 = 15,32 mm.</li>
          <li>Razón de contacto: 1,64 (sobre 1,2 el engrane es suave; la calculadora la entrega al ingresar el compañero).</li>
        </ul>
        <p>
          En diametral pitch funciona igual: DP 10 con 20 dientes da diámetro primitivo 2,000&quot;, exterior 2,200&quot; y W3 = 0,766&quot;.
        </p>

        <h2>Engranajes en diametral pitch (DP)</h2>
        <p>
          El diametral pitch es el sistema americano: cuántos dientes hay por cada pulgada de diámetro primitivo. Es muy común en
          maquinaria de origen estadounidense (minería, agrícola, máquinas-herramienta) y en México. Un DP mayor es un diente más chico:
          DP 3 es un diente grande, como un módulo 8,5; DP 20 es fino, como un módulo 1,27. En la calculadora elija
          «Diametral pitch» y, si quiere, las cotas en pulgadas: la página recuerda su elección.
        </p>
        <TablaDP l="es" />

        <h2>Ejemplo resuelto: DP 10 con 28 dientes</h2>
        <ul>
          <li>Diámetro primitivo: D = 28 ÷ 10 = <b>2,800&quot;</b> (71,12 mm).</li>
          <li>Diámetro exterior: (28 + 2) ÷ 10 = <b>3,000&quot;</b> (76,20 mm).</li>
          <li>Diámetro de fondo: (28 − 2,5) ÷ 10 = <b>2,550&quot;</b> (64,77 mm).</li>
          <li>Módulo equivalente: 25,4 ÷ 10 = 2,54 mm. Medida sobre 4 dientes: <b>W4 = 27,24 mm</b> (1,072&quot;).</li>
        </ul>

        <h2>Preguntas frecuentes</h2>
        <details>
          <summary>¿Cómo sé si un engranaje es de módulo o de diametral pitch?</summary>
          <p>
            Mida el diámetro exterior y cuente los dientes. Calcule m = da ÷ (Z + 2) en mm y DP = (Z + 2) ÷ da en pulgadas: el que dé un
            valor redondo es el correcto. Por ejemplo, 28 dientes y 76,2 mm (3,000&quot;): m = 2,54 (no es normalizado) y DP = 30 ÷ 3 = 10
            exacto, así que es DP 10.
          </p>
        </details>
        <details>
          <summary>¿Cuántos dientes lleva un engranaje de cierto diámetro?</summary>
          <p>
            Depende del módulo. Si el diámetro es el primitivo, Z = d ÷ m; si es el exterior, Z = da ÷ m − 2. Por ejemplo, para 300 mm de
            diámetro exterior: módulo 3 da 98 dientes, módulo 5 da 58 y módulo 6 da 48. En DP, Z = DP × diámetro exterior (pulg.) − 2.
          </p>
        </details>
        <details>
          <summary>¿Cómo se mide el espesor del diente con calibre (espesor cordal)?</summary>
          <p>
            Con un calibre de dientes: se ajusta la altura cordal hc desde la punta y se mide el espesor cordal sc. Sin desplazamiento,
            sc = d · sen(90° ÷ Z) y hc = m + d ÷ 2 · (1 − cos(90° ÷ Z)). Para módulo 2 y 20 dientes, sc = 3,14 mm y hc = 2,06 mm. La
            calculadora los entrega para cualquier engranaje, junto con la medida Wk para el pie de metro.
          </p>
        </details>
        <details>
          <summary>¿Qué ancho de diente (ancho de cara) debe tener un engranaje?</summary>
          <p>
            Como regla práctica, entre 8 y 12 veces el módulo: para módulo 2, de 16 a 24 mm. Más ancho reparte mejor la carga pero exige
            más precisión de alineación; el piñón suele hacerse algo más ancho que la rueda.
          </p>
        </details>
        <details>
          <summary>¿Puedo reemplazar un engranaje DP por uno de módulo?</summary>
          <p>
            No, aunque se parezcan. DP 10 equivale a módulo 2,54, y el módulo normalizado más cercano es 2,5: el paso difiere 1,6 % y
            después de unos pocos dientes ya no engranan bien. El repuesto debe tallarse con el mismo DP (o el mismo módulo) y el mismo
            ángulo de presión que su pareja.
          </p>
        </details>
        <details open>
          <summary>¿Cómo se calcula el diámetro exterior de un engranaje?</summary>
          <p>
            Con módulo m y Z dientes: diámetro primitivo d = m·Z y diámetro exterior da = m·(Z + 2). Por ejemplo, módulo 2 y 20 dientes:
            d = 40 mm y da = 44 mm. El diámetro de fondo es df = m·(Z − 2,5) = 35 mm.
          </p>
        </details>
        <details>
          <summary>¿Cómo saco el módulo de un engranaje que tengo en la mano?</summary>
          <p>
            Mide el diámetro exterior y cuenta los dientes: m ≈ da ÷ (Z + 2). Redondea al módulo normalizado más cercano (1; 1,25; 1,5;
            2; 2,5; 3…). Si da un valor raro, puede ser diametral pitch (americano): DP = 25,4 ÷ m.
          </p>
        </details>
        <details>
          <summary>¿Qué es la medida sobre k dientes (Wk)?</summary>
          <p>
            Es la forma práctica de controlar el espesor de los dientes con un pie de metro: se abarcan k dientes con las caras planas del
            instrumento. Para 20° y sin desplazamiento, k ≈ Z/9 + 0,5. La calculadora entrega k y el valor exacto de Wk.
          </p>
        </details>
        <details>
          <summary>¿Qué es el desplazamiento de perfil (x)?</summary>
          <p>
            Es correr la herramienta hacia afuera (x positivo) o adentro (x negativo) al tallar. Sirve para evitar el rebaje en piñones de
            pocos dientes (bajo 17 a 20°) o para ajustar la distancia entre centros. Cambia da, df, el espesor del diente y Wk.
          </p>
        </details>
        <details>
          <summary>¿Cuántos dientes mínimo para que no haya rebaje?</summary>
          <p>
            Con 20° y sin desplazamiento, 17 dientes (en la práctica se aceptan 14). Con 14,5°, unos 32. Si necesitas menos dientes, usa
            desplazamiento positivo x ≥ 1 − Z · sen²α ÷ 2: un piñón de 12 dientes a 20° necesita x ≥ 0,30. La calculadora avisa cuando hay rebaje.
          </p>
        </details>
        <details>
          <summary>¿Qué módulos son normalizados?</summary>
          <p>
            Según ISO 54, la serie 1 (preferente) es 1; 1,25; 1,5; 2; 2,5; 3; 4; 5; 6; 8; 10; 12; 16; 20 y 25, y la serie 2 agrega
            1,125; 1,375; 1,75; 2,25; 2,75; 3,5; 4,5; 5,5; 7; 9; 11; 14; 18 y 22. Conviene usar la serie 1: hay más herramientas disponibles.
          </p>
        </details>
      </section>
    </>
  );
}
