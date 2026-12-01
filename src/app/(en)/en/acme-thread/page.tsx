import type { Metadata } from "next";
import Link from "next/link";
import { CalcRosca } from "@/components/CalcRosca";
import { DatosApp } from "@/components/DatosApp";
import { TablaAcme } from "@/components/TablasRosca";
import { alternativas } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "ACME Thread Calculator and Chart: Sizes, Torque, DXF" },
  description:
    "Free ACME and Stub ACME thread calculator: screw and nut diameters, thread depth, tool tip width, 3-wire measurement and lead screw torque, plus DXF.",
  alternates: alternativas("/roscas-acme/", "/en/acme-thread/", "en"),
};

export default function AcmeThread() {
  return (
    <>
      <DatosApp nombre="ACME thread calculator" descripcion={metadata.description as string} ruta="/en/acme-thread/" l="en" />
      <div className="intro">
        <span className="ceja">Lead screws and nuts</span>
        <h1>ACME thread calculator</h1>
        <p>
          Pick a size to get the screw and nut dimensions, the numbers you need to cut it on a lathe, the torque to move the load and
          whether it self-locks. Download the thread profile as DXF or create a manufacturing drawing.
        </p>
      </div>
      <CalcRosca l="en" normaInicial="acme" />

      <section className="texto">
        <h2>General purpose ACME thread chart (ASME B1.5)</h2>
        <p>
          Basic dimensions in inches for the preferred series. The screw major diameter equals the nominal size; the nut is cut larger
          at the root by a 0.020&quot; diametral clearance (0.010&quot; for finer than 10 TPI).
        </p>
        <TablaAcme l="en" />

        <h2>Stub ACME thread chart (ASME B1.8)</h2>
        <p>
          Same 29° included angle with a shallower thread (0.3 × pitch instead of 0.5 × pitch), for thin walls such as tubes or small
          hollow parts.
        </p>
        <TablaAcme l="en" stub />

        <h2>How to read an ACME thread callout</h2>
        <p>
          <b>1/2&quot;-10 ACME-2G</b> is a 1/2 inch ACME thread with 10 threads per inch (0.1&quot; pitch), general purpose, class 2G.
          Classes 2G, 3G and 4G go from more to less backlash; 2G is the usual choice. Multi-start threads state the lead (a two-start
          1/2&quot;-10 advances 0.2&quot; per turn) and <b>LH</b> marks a left-hand thread.
        </p>

        <h2>Worked example: 1/2&quot;-10 ACME</h2>
        <ul>
          <li>Pitch diameter 0.450&quot;, screw minor diameter 0.380&quot;, thread depth 0.060&quot;.</li>
          <li>Nut: minor (bore) 0.400&quot;, major 0.520&quot;.</li>
          <li>Tool tip flat 0.0319&quot;, ground to a 29° included angle.</li>
          <li>Three-wire check: 0.0516&quot; wires, 0.5146&quot; over wires at the basic pitch diameter.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        <details open>
          <summary>What is the difference between ACME and trapezoidal threads?</summary>
          <p>
            Both are trapezoidal power-screw threads. ACME (ASME B1.5) has a 29° included angle and inch sizes; metric trapezoidal Tr
            (DIN 103 / ISO 2904) has a 30° angle and millimeter sizes. They are not interchangeable even when the diameters look close.
            For metric lead screws, use the <Link href="/en/trapezoidal-thread/">trapezoidal thread calculator</Link>.
          </p>
        </details>
        <details>
          <summary>How do you calculate lead screw torque?</summary>
          <p>
            Torque to raise = F × d2 / 2 × (L + π μ d2 sec α) / (π d2 − μ L sec α), where F is the load, d2 the pitch diameter, L the
            lead, μ the thread friction and α half the thread angle. The calculator also gives the torque to lower, the efficiency and
            whether the screw self-locks. Collar or thrust-bearing friction is not included.
          </p>
        </details>
        <details>
          <summary>What tap drill size for an ACME nut?</summary>
          <p>
            The nut minor diameter is the nominal size minus the pitch: 0.400&quot; for 1/2&quot;-10, 0.583&quot; for 3/4&quot;-6 and 0.800&quot; for
            1&quot;-5. Drill slightly under and finish with a boring bar or an ACME tap.
          </p>
        </details>
        <details>
          <summary>When should I use Stub ACME?</summary>
          <p>
            When there is not enough wall for a full-depth thread. Stub ACME carries less load per thread because the flank contact is
            shorter, so the nut needs to be longer for the same load.
          </p>
        </details>
        <details>
          <summary>Is an ACME lead screw self-locking?</summary>
          <p>
            Usually, for single-start screws with a bronze nut: thread friction is larger than the helix angle, so the load cannot
            back-drive the screw. Multi-start screws and low-friction nuts often are not. The calculator checks it for your load and
            friction; under vibration, add a brake rather than relying on it.
          </p>
        </details>
      </section>
    </>
  );
}
