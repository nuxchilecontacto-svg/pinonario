import type { Metadata } from "next";
import Link from "next/link";
import { alternativas } from "@/lib/idioma";
import { Calculadora } from "@/components/Calculadora";
import { Icono } from "@/components/Iconos";
import { DatosApp } from "@/components/DatosApp";

export const metadata: Metadata = { alternates: alternativas("/", "/en/", "es") };

const FOTOS = [
  { src: "taller-pinones-eje.jpg", alt: "Piñones montados en eje", w: 760, h: 570, clase: "ancha" },
  { src: "taller-pinon-simple.jpg", alt: "Piñón para cadena simple", w: 570, h: 760, clase: "" },
  { src: "taller-engranajes.jpg", alt: "Engranajes rectos", w: 427, h: 760, clase: "" },
  { src: "taller-eje-pinones.jpg", alt: "Eje con piñones, pintado", w: 428, h: 760, clase: "" },
  { src: "taller-torneado.jpg", alt: "Torneado del cubo", w: 570, h: 760, clase: "" },
  { src: "taller-cnc.jpg", alt: "Mecanizado en centro CNC", w: 760, h: 570, clase: "ancha" },
];

export default function Inicio() {
  return (
    <>
      <DatosApp nombre="Calculadora de piñones para cadena" descripcion={"Elige norma (ISO o ASA), paso y número de dientes y obtén todas las medidas del piñón: Dp, De, Df, calibre, cubo, ancho de diente y DXF para corte."} ruta="/" l="es" portada />
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-foto" src="/img/pinon.jpg" alt="Piñón para cadena de rodillos mecanizado en taller" width={760} height={570} fetchPriority="high" />
        <div className="hero-txt">
          <span className="ceja">Diseño y cálculo</span>
          <h1>Calculadora de piñones para cadena</h1>
          <p>Elige la norma, el paso y el número de dientes (Z): obtienes todas las medidas para fabricar o verificar el piñón.</p>
        </div>
        <ul className="hero-puntos">
          <li><Icono n="lapiz" size={26} /><div><b>Fórmulas de norma</b><span>ISO 606 / DIN 8187 y ANSI B29.1</span></div></li>
          <li><Icono n="regla" size={26} /><div><b>mm y pulgadas</b><span>Cadena simple, doble y triple</span></div></li>
          <li><Icono n="engranaje" size={26} /><div><b>Para el taller</b><span>Control, cubo y material de corte</span></div></li>
        </ul>
      </section>

      <Calculadora />

      <a href="/transmision/" className="cta-herramienta">
        <Icono n="cadena" size={30} />
        <div>
          <b>¿Cuántos eslabones lleva la cadena?</b>
          <span>Calcula el largo de cadena, la distancia exacta entre ejes, la relación y las RPM de tu transmisión.</span>
        </div>
        <span className="cta-flecha">Calcular largo de cadena →</span>
      </a>

      <section className="taller" aria-labelledby="taller-tit">
        <div className="taller-cab">
          <span className="ceja">Del taller</span>
          <h2 id="taller-tit">Piezas reales fabricadas en maestranza</h2>
          <p>Piñones, ejes y engranajes hechos a medida: del cálculo al torno y al centro de mecanizado.</p>
        </div>
        <div className="galeria">
          {FOTOS.map((f) => (
            <figure key={f.src} className={f.clase}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/${f.src}`} alt={f.alt} width={f.w} height={f.h} loading="lazy" />
              <figcaption>{f.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="texto">
        <h2>Preguntas frecuentes</h2>
        <details open>
          <summary>¿Qué diferencia hay entre cadena ISO (europea) y ASA (americana)?</summary>
          <p>
            Para el mismo paso, el rodillo y el ancho interior cambian. Por ejemplo, en paso 1/2" la cadena europea 08B tiene
            rodillo de 8,51 mm y la americana ASA 40 de 7,92 mm. Por eso el diámetro de fondo y el ancho del diente no son
            iguales: un piñón hecho para una no siempre sirve para la otra.
          </p>
        </details>
        <details>
          <summary>¿Cómo se calcula el diámetro primitivo?</summary>
          <p>Dp = paso ÷ sen(180° ÷ Z). Es el círculo donde quedan los centros de los rodillos de la cadena.</p>
        </details>
        <details>
          <summary>¿Cómo mido un piñón con Z impar?</summary>
          <p>
            Con Z impar no hay dos dientes enfrentados, así que el pie de metro no mide el diámetro de fondo directamente. La
            calculadora entrega la “medida con pie de metro” corregida: Dp · cos(90° ÷ Z) − Ø rodillo.
          </p>
        </details>
        <details>
          <summary>¿Sirve para coronas sin cubo?</summary>
          <p>Sí: desmarca “Piñón con cubo” y la calculadora toma el espesor del dentado para el material y el peso.</p>
        </details>
        <details>
          <summary>¿Cómo saco las medidas de un piñón que tengo en la mano?</summary>
          <p>
            Cuenta los dientes, mide el paso entre rodillos de la cadena (o entre dientes) y el diámetro exterior con pie de metro. Con esos
            datos <Link href="/identificar/">identificas la cadena</Link> y la calculadora entrega el resto. Paso a paso en la guía{" "}
            <Link href="/guias/como-medir-un-pinon/">cómo medir un piñón</Link>.
          </p>
        </details>
        <details>
          <summary>¿Cuánto pesa un piñón?</summary>
          <p>
            Depende de la cadena, los dientes y el cubo. En la tarjeta «Material y peso» la calculadora entrega el peso bruto del material
            de partida y el peso aproximado del piñón terminado en acero, con el cubo que elijas. Por ejemplo, un piñón ASA 60 (3/4&quot;) de
            17 dientes con el cubo propuesto pesa cerca de 1,7 kg terminado.
          </p>
        </details>
        <details>
          <summary>¿Cuántos dientes debe tener el piñón?</summary>
          <p>
            Para marcha suave, 17 o más dientes en el piñón chico; con menos, la cadena golpea y se desgasta más rápido. Ver la guía{" "}
            <Link href="/guias/como-elegir-numero-de-dientes/">cómo elegir el número de dientes</Link>.
          </p>
        </details>
      </section>
    </>
  );
}
