import type { Metadata } from "next";
import Link from "next/link";
import { Ejercicio } from "@/components/Ejercicio";
import { alternativas } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "Machine Design Worked Examples for Teachers, Free" },
  description:
    "Free worked examples for machine design and machining classes: chain drives, sprockets, gears, keys, bearings and ACME lead screws, with calculators.",
  alternates: alternativas("/docentes/", "/en/teachers/", "en"),
};

const S = "Show solution";

export default function Teachers() {
  return (
    <>
      <div className="intro">
        <span className="ceja">For teachers and students</span>
        <h1>Machine design worked examples</h1>
        <p>
          Six problems for machine design, mechanical engineering and machining courses. Each one opens the calculator with the data
          loaded, so students can check the result and export a cutting DXF or a manufacturing drawing.
        </p>
      </div>

      <section className="texto">
        <h2>How to use them in class</h2>
        <ul>
          <li><b>Free, no sign-up</b>: use them in lectures, handouts and exams; please credit pinonario.com.</li>
          <li>Solutions are collapsed, so they stay hidden when you project or print the page (Ctrl + P).</li>
          <li>Have students solve with the formulas first, then check with the tool and take the drawing to the shop or CAD.</li>
          <li>Found a mistake or have an idea for a problem? Tell us through the <Link href="/en/contact/">contact page</Link>.</li>
        </ul>

        <h2>Problems</h2>
        <div className="ejercicios">
          <Ejercicio
            n={1}
            titulo="Roller chain drive"
            ramo="Machine design · flexible drives"
            enunciado="A 1750 rpm motor drives a shaft through #40 roller chain (1/2&quot; pitch). The driver sprocket has 15 teeth, the driven sprocket 45 teeth, and the available center distance is about 18 inches."
            preguntas={[
              "What is the speed ratio and the driven shaft speed?",
              "Find the pitch diameters of both sprockets.",
              "How many links does the chain need and what is the exact center distance?",
              "What does the design check say about a 15-tooth driver?",
            ]}
            href="/en/chain-length/?c=asa40&z1=15&z2=45&d=457&u=in&n=1750"
            boton="Open in the chain length calculator"
            solucionTit={S}
            solucion={[
              "Ratio 45 / 15 = 3:1, so the driven shaft turns at 1750 / 3 ≈ 583 rpm.",
              "PD = p / sin(180°/N): 15T → 2.405 in; 45T → 7.168 in.",
              "Theoretical length 102.59 pitches → 104 links (even, for a standard connecting link), 52.000 in of chain. Exact center distance with 104 links: 18.345 in (36.7 pitches).",
              "Chain speed is about 1,094 ft/min; 15 teeth is acceptable at low speed, but 17 or more teeth are recommended for smooth running.",
            ]}
          />

          <Ejercicio
            n={2}
            titulo="Machining the 15-tooth sprocket"
            ramo="Machining · turning and inspection"
            enunciado="Prepare the data to turn the blank and inspect the teeth of the #40 15-tooth sprocket from problem 1."
            preguntas={[
              "What outside diameter do you turn, and what range does the standard allow?",
              "What is the bottom diameter and how do you check it with a caliper when N is odd?",
              "What is the measurement over pins?",
              "Create the drawing with a hub and a keyway.",
            ]}
            href="/en/?c=asa40&z=15&h=1&u=in"
            boton="Open in the sprocket calculator"
            solucionTit={S}
            solucion={[
              "OD = 2.652 in (ANSI B29.1); the standard allows 2.540 to 2.718 in.",
              "Bottom diameter = PD − roller Ø = 2.093 in. With an odd tooth count there are no opposite teeth: measure from one root to the nearest root on the other side, 2.080 in.",
              "Over 0.312 in pins: 2.704 in.",
              "Use “Create manufacturing drawing”: dimensions, data table and keyway come out of the same calculation.",
            ]}
          />

          <Ejercicio
            n={3}
            titulo="Key for a 1 1/4 inch shaft"
            ramo="Machine design · shaft-hub connections"
            enunciado="The driven sprocket is mounted on a 1 1/4 inch shaft with a square key per ANSI B17.1."
            preguntas={[
              "What key size does the standard call for?",
              "What are the keyseat and keyway depths?",
              "What dimensions do you check on the shaft and in the hub?",
            ]}
            href="/en/keyways/"
            boton="Open in the keyway calculator"
            solucionTit={S}
            solucion={[
              "1/4 × 1/4 in square key (shafts over 7/8 to 1 1/4 in).",
              "Half the key in each part: 0.125 in in the shaft and 0.125 in in the hub.",
              "d − t1 = 1.125 in on the shaft and d + t2 = 1.375 in in the hub, measured from the opposite side.",
            ]}
          />

          <Ejercicio
            n={4}
            titulo="Bearing for a 25 mm journal"
            ramo="Machine design · rolling bearings"
            enunciado="One end of the shaft is turned down to 25 mm for a 6205-2RS C3 deep groove ball bearing."
            preguntas={[
              "What are the bearing dimensions, in mm and inches?",
              "What does each part of 6205-2RS C3 mean?",
              "What shaft and housing fits apply when the inner ring rotates?",
            ]}
            href="/en/bearings/6205/"
            boton="Open the 6205 bearing page"
            solucionTit={S}
            solucion={[
              "25 × 52 × 15 mm = 0.9843 × 2.0472 × 0.5906 in; the same for every brand (ISO 15).",
              "62 = series (medium); 05 × 5 = 25 mm bore; 2RS = rubber seals on both sides; C3 = internal clearance larger than normal.",
              "Shaft Ø25 k5 and housing Ø52 H7.",
            ]}
          />

          <Ejercicio
            n={5}
            titulo="ACME lead screw for a lifting table"
            ramo="Machine design · power screws"
            enunciado="A lifting table raises 500 lbf with a 1&quot;-5 ACME steel screw and a lubricated bronze nut (μ = 0.12), driven by a handwheel of 4 inch radius."
            preguntas={[
              "What are the pitch and minor diameters of the screw, and the nut drill size?",
              "What torque is needed to raise the load, and what force at the handwheel rim?",
              "What is the efficiency? Is the screw self-locking?",
              "What wire size and measurement over wires check the pitch diameter?",
            ]}
            href="/en/acme-thread/?n=acme&d=1&p=5"
            boton="Open in the ACME thread calculator"
            solucionTit={S}
            solucion={[
              "Pitch Ø = 1 − 0.2/2 = 0.9000 in; minor Ø = 0.7800 in; nut drill ≈ D − P = 0.8000 in.",
              "T = F·d2/2 · (L + π·μ·d2·sec α)/(π·d2 − μ·L·sec α) with L = 0.2 in and α = 14.5°: T ≈ 44.2 lbf·in. Force at the rim = 44.2 / 4 ≈ 11 lbf.",
              "η = F·L / (2π·T) ≈ 36 %. It is self-locking: the torque to lower is positive (≈ 11.9 lbf·in).",
              "Best wire 0.1033 in; basic measurement over wires 1.0292 in, before the class tolerance.",
            ]}
          />

          <Ejercicio
            n={6}
            titulo="Spur gear pair"
            ramo="Machine design · gears"
            enunciado="A 2:1 reduction uses 10 diametral pitch, 20° pressure angle spur gears. The pinion has 20 teeth."
            preguntas={[
              "How many teeth does the gear have, and what is the center distance?",
              "Find the pinion pitch, outside and root diameters.",
              "What span measurement (Wk) do you check on the pinion?",
              "Is the contact ratio adequate?",
            ]}
            href="/en/gears/?dp=10&z=20&z2=40"
            boton="Open in the gear calculator"
            solucionTit={S}
            solucion={[
              "40 teeth; C = (N1 + N2) / (2·DP) = 60 / 20 = 3.000 in.",
              "PD = N / DP = 2.000 in; OD = (N + 2) / DP = 2.200 in; root = (N − 2.5) / DP = 1.750 in.",
              "Span over 3 teeth W3 = 0.766 in.",
              "Contact ratio 1.64, above 1.2: adequate. No undercut at 20 teeth.",
            ]}
          />
        </div>
      </section>
    </>
  );
}
