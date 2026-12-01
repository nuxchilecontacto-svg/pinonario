import type { Metadata } from "next";
import Link from "next/link";
import { CalcRosca } from "@/components/CalcRosca";
import { DatosApp } from "@/components/DatosApp";
import { TablaTr } from "@/components/TablasRosca";
import { alternativas } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "Trapezoidal Thread Calculator: Tr Sizes, Chart and DXF" },
  description:
    "Free metric trapezoidal (Tr) thread calculator and chart: screw and nut diameters, thread depth, lathe data, lead screw torque, profile DXF and drawing.",
  alternates: alternativas("/roscas-trapezoidales/", "/en/trapezoidal-thread/", "en"),
};

export default function TrapezoidalThread() {
  return (
    <>
      <DatosApp nombre="Trapezoidal thread calculator" descripcion={metadata.description as string} ruta="/en/trapezoidal-thread/" l="en" />
      <div className="intro">
        <span className="ceja">Lead screws and nuts</span>
        <h1>Trapezoidal thread calculator (Tr)</h1>
        <p>
          Metric trapezoidal lead screw threads per DIN 103 / ISO 2904: screw and nut dimensions, lathe data, three-wire measurement,
          torque and self-locking, with a profile DXF and a manufacturing drawing.
        </p>
      </div>
      <CalcRosca l="en" normaInicial="tr" />

      <section className="texto">
        <h2>Metric trapezoidal thread chart (DIN 103, normal pitch)</h2>
        <p>
          Basic dimensions in mm. d2 is the pitch diameter (same on screw and nut), d3 the screw minor diameter, D1 the nut bore before
          threading and D4 the nut major diameter. The tool tip flat is the width of the thread root.
        </p>
        <TablaTr l="en" />

        <h2>How to read a Tr designation</h2>
        <p>
          <b>Tr20×4</b> is a 20 mm metric trapezoidal thread with 4 mm pitch, single start, right hand. Multi-start threads give the
          lead and then the pitch: <b>Tr20×8(P4)</b> has two starts, advances 8 mm per turn and uses the pitch-4 profile. The common
          3D-printer <b>T8</b> lead screw is Tr8×8(P2), four starts. <b>LH</b> means left hand; the tolerance class goes last, usually{" "}
          <b>7H</b> for the nut and <b>7e</b> for the screw.
        </p>

        <h2>Worked example: Tr20×4</h2>
        <ul>
          <li>Pitch diameter d2 = 18 mm; minor diameter d3 = 15.5 mm; thread depth 2.25 mm.</li>
          <li>Nut bore D1 = 16 mm and nut major diameter D4 = 20.5 mm.</li>
          <li>Tool tip flat 1.33 mm, ground to 30°.</li>
          <li>Lifting 200 kg with a lubricated bronze nut (μ = 0.12): 3.5 N·m to raise, about 36 % efficiency, self-locking.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        <details open>
          <summary>Trapezoidal vs ACME thread: what is the difference?</summary>
          <p>
            Metric trapezoidal threads have a 30° included angle and mm sizes; ACME threads have 29° and inch sizes. They do not mate.
            For inch lead screws, see the <Link href="/en/acme-thread/">ACME thread calculator</Link>.
          </p>
        </details>
        <details>
          <summary>What drill size for a trapezoidal nut?</summary>
          <p>
            The nut bore is D1 = d − P: 16 mm for Tr20×4, 19 mm for Tr24×5 and 24 mm for Tr30×6. The thread is then single-point cut
            on the lathe or finished with a trapezoidal tap.
          </p>
        </details>
        <details>
          <summary>How do I measure the pitch diameter?</summary>
          <p>
            With three wires. For Tr20×4 the best wire is 2.07 mm and the basic measurement over wires is 20.61 mm, before subtracting
            the class tolerance. The calculator gives both for any size.
          </p>
        </details>
        <details>
          <summary>Which trapezoidal lead screws are self-locking?</summary>
          <p>
            Single-start Tr screws with bronze nuts almost always are, because the thread friction exceeds the helix angle.
            Multi-start screws such as Tr8×8 usually are not and will back-drive under load.
          </p>
        </details>
      </section>
    </>
  );
}
