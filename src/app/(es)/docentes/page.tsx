import type { Metadata } from "next";
import Link from "next/link";
import { Ejercicio } from "@/components/Ejercicio";
import { alternativas } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "Ejercicios Resueltos de Elementos de Máquinas, Gratis" },
  description:
    "Ejercicios resueltos para clases de elementos de máquinas y taller: cadenas, piñones, engranajes, chavetas, rodamientos y husillos, con calculadora y DXF.",
  alternates: alternativas("/docentes/", "/en/teachers/", "es"),
};

const S = "Ver solución";

export default function Docentes() {
  return (
    <>
      <div className="intro">
        <span className="ceja">Para profesores y estudiantes</span>
        <h1>Ejercicios resueltos de elementos de máquinas</h1>
        <p>
          Seis ejercicios pensados para Elementos de Máquinas, Diseño Mecánico y Taller de Máquinas-Herramienta. Cada uno abre la
          calculadora con los datos cargados, para comprobar el resultado, sacar el DXF para corte o el plano de fabricación.
        </p>
      </div>

      <section className="texto">
        <h2>Cómo usarlos en clase</h2>
        <ul>
          <li>Son <b>gratuitos y sin registro</b>; puede usarlos en clases, guías y pruebas citando pinonario.com.</li>
          <li>Las soluciones están plegadas: proyecte o imprima la página (Ctrl + P) y quedan ocultas.</li>
          <li>
            Proponemos resolver primero con las fórmulas y luego verificar con la herramienta. El plano y el DXF permiten llevar el
            mismo ejercicio al taller o al CAD.
          </li>
          <li>
            Si encuentra un error o quiere sugerir un ejercicio, escríbanos desde <Link href="/contacto/">contacto</Link>.
          </li>
        </ul>

        <h2>Ejercicios</h2>
        <div className="ejercicios">
          <Ejercicio
            n={1}
            titulo="Transmisión por cadena de rodillos"
            ramo="Elementos de Máquinas · transmisiones flexibles"
            enunciado="Un motorreductor gira a 100 rpm y debe mover un eje a 50 rpm con cadena ASA 60 (paso 19,05 mm). El piñón motriz tiene 17 dientes y la distancia entre centros disponible es de unos 600 mm."
            preguntas={[
              "¿Cuántos dientes lleva la corona conducida?",
              "Calcule los diámetros primitivos de ambos piñones.",
              "¿Cuántos eslabones lleva la cadena y cuál es la distancia entre centros exacta?",
              "¿A qué velocidad se mueve la cadena?",
            ]}
            href="/transmision/?c=asa60&z1=17&z2=34&d=600&u=mm&n=100"
            boton="Abrir en la calculadora de cadena"
            solucionTit={S}
            solucion={[
              "Relación 100 / 50 = 2, así que la corona lleva 17 × 2 = 34 dientes.",
              "Dp = p / sen(180°/Z): Z17 → 103,67 mm; Z34 → 206,46 mm.",
              "Largo teórico = 2C/p + (Z1+Z2)/2 + p·((Z2−Z1)/2π)²/C = 88,72 pasos → 90 eslabones (par, para usar eslabón de unión normal). Con 90 eslabones la distancia exacta es 612,19 mm (32 pasos, dentro del rango recomendado de 30 a 50).",
              "v = Z1 · p · n / 60 000 = 17 × 19,05 × 100 / 60 000 ≈ 0,54 m/s.",
            ]}
          />

          <Ejercicio
            n={2}
            titulo="Fabricar el piñón de 17 dientes"
            ramo="Taller de Máquinas-Herramienta · torneado y control"
            enunciado="Con el piñón Z17 ASA 60 del ejercicio anterior, prepare los datos para tornear el disco y controlar el dentado."
            preguntas={[
              "¿A qué diámetro exterior se tornea el disco y cuál es el rango de la norma?",
              "¿Cuál es el diámetro de fondo y cómo se controla con pie de metro si Z es impar?",
              "¿Qué ancho tiene el diente y cuál es el diámetro máximo del cubo para que la cadena no roce?",
              "Genere el plano con cubo a un lado, agujero de 30 mm y chavetero DIN 6885.",
            ]}
            href="/?c=asa60&z=17&h=1&u=mm"
            boton="Abrir en la calculadora de piñones"
            solucionTit={S}
            solucion={[
              "De = 113,34 mm (ANSI B29.1); la norma admite de 109,02 a 115,58 mm.",
              "Df = Dp − Ø rodillo = 91,76 mm. Con Z impar no hay dientes opuestos: se mide de un fondo al fondo más cercano del otro lado, Mc = 91,32 mm.",
              "Ancho de diente bf1 = 11,94 mm; cubo máximo Dg = 82,35 mm.",
              "Botón «Generar plano de fabricación»: el plano trae las cotas, la tabla de datos y el chavetero 8 × 7 que corresponde a Ø30 (ver ejercicio 3).",
            ]}
          />

          <Ejercicio
            n={3}
            titulo="Chaveta del eje de 30 mm"
            ramo="Elementos de Máquinas · uniones eje-cubo"
            enunciado="El piñón del ejercicio 2 va montado en un eje de 30 mm con chaveta paralela DIN 6885 de 40 mm de largo, extremos redondeados (forma A). El cubo es de acero con carga estable (presión admisible 100 MPa)."
            preguntas={[
              "¿Qué chaveta corresponde y qué medidas tiene el chavetero en el eje y en el cubo?",
              "¿Qué medidas se controlan en el taller?",
              "¿Qué par transmite la chaveta? ¿Alcanza para 1,1 kW a 100 rpm?",
            ]}
            href="/chavetas/?d=30"
            boton="Abrir en la calculadora de chavetas"
            solucionTit={S}
            solucion={[
              "Chaveta 8 × 7 mm (eje de más de 22 hasta 30 mm). Eje: ancho 8 N9 (0 / −0,036), t1 = 4 mm. Cubo: ancho 8 JS9 (±0,018), t2 = 3,3 mm.",
              "d − t1 = 26,00 mm en el eje y d + t2 = 33,30 mm en el cubo, medidos desde el lado opuesto.",
              "Par transmisible ≈ 144 N·m. Para 1,1 kW a 100 rpm: T = 9550 × 1,1 / 100 ≈ 105 N·m < 144 N·m, así que sí alcanza (factor ≈ 1,37).",
            ]}
          />

          <Ejercicio
            n={4}
            titulo="Rodamiento del eje de 25 mm"
            ramo="Elementos de Máquinas · rodamientos"
            enunciado="El otro extremo del eje se rebaja a 25 mm y lleva un rodamiento rígido de bolas 6205-2RS C3."
            preguntas={[
              "¿Qué medidas tiene el rodamiento?",
              "¿Qué significa cada parte del código 6205-2RS C3?",
              "¿Qué ajuste lleva el eje y el alojamiento si gira el aro interior?",
            ]}
            href="/rodamientos/6205/"
            boton="Abrir la ficha del 6205"
            solucionTit={S}
            solucion={[
              "25 × 52 × 15 mm (agujero × exterior × ancho), iguales en todas las marcas (ISO 15).",
              "62 = serie (media); 05 × 5 = agujero de 25 mm; 2RS = sellos de goma en ambos lados; C3 = juego interno mayor que el normal (motores, ajustes apretados o temperatura).",
              "Eje Ø25 k5 y alojamiento Ø52 H7.",
            ]}
          />

          <Ejercicio
            n={5}
            titulo="Husillo de una prensa manual"
            ramo="Diseño Mecánico · tornillos de potencia"
            enunciado="Una prensa manual levanta 200 kg con un husillo Tr20×4 de acero y tuerca de bronce lubricada (μ = 0,12). La manivela tiene 150 mm de radio."
            preguntas={[
              "¿Cuáles son los diámetros medio y de núcleo del husillo, y la broca de la tuerca?",
              "¿Qué torque se necesita para subir la carga y qué fuerza se hace en la manivela?",
              "¿Cuál es el rendimiento? ¿Es autoblocante?",
              "¿Cómo se controla el diámetro medio con tres alambres?",
            ]}
            href="/roscas-trapezoidales/?n=tr&d=20&p=4"
            boton="Abrir en la calculadora de husillos"
            solucionTit={S}
            solucion={[
              "d2 = d − P/2 = 18 mm; d3 = d − 2·h3 = 20 − 2 × 2,25 = 15,5 mm; broca de la tuerca D1 = d − P = 16 mm.",
              "T = F·d2/2 · (L + π·μ·d2·sec α)/(π·d2 − μ·L·sec α) con F = 1962 N, L = 4 mm, α = 15°: T ≈ 3,47 N·m. Fuerza en la manivela = 3,47 / 0,15 ≈ 23 N (unos 2,4 kgf).",
              "η = F·L / (2π·T) ≈ 36 %. Sí es autoblocante: el torque para bajar es positivo (≈ 0,94 N·m), la carga no hace girar el husillo sola.",
              "Alambre óptimo Ø2,07 mm; medida básica sobre alambres 20,61 mm, a la que se resta la tolerancia de la clase 7e.",
            ]}
          />

          <Ejercicio
            n={6}
            titulo="Par de engranajes rectos"
            ramo="Elementos de Máquinas · engranajes"
            enunciado="Se requiere una reducción 2:1 con engranajes rectos de módulo 2 y ángulo de presión 20°. El piñón tiene 20 dientes."
            preguntas={[
              "¿Cuántos dientes tiene la rueda y cuál es la distancia entre centros?",
              "Calcule los diámetros primitivo, exterior y de fondo del piñón.",
              "¿Qué medida sobre dientes (Wk) se controla en el piñón con pie de metro?",
              "¿La razón de contacto es adecuada? ¿Hay rebaje en el pie del diente?",
            ]}
            href="/engranajes/?m=2&z=20&z2=40"
            boton="Abrir en la calculadora de engranajes"
            solucionTit={S}
            solucion={[
              "Z2 = 40; a = m·(Z1 + Z2)/2 = 2 × 60 / 2 = 60 mm.",
              "d = m·Z = 40 mm; da = d + 2m = 44 mm; df = d − 2,5m = 35 mm.",
              "W3 = 15,32 mm (sobre 3 dientes).",
              "ε = 1,64, mayor que 1,2: adecuada. Sin rebaje: 20 dientes supera el mínimo teórico de 17 para α = 20° sin corrección.",
            ]}
          />
        </div>
      </section>
    </>
  );
}
