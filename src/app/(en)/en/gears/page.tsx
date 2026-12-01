import type { Metadata } from "next";
import { CalcEngranajes } from "@/components/CalcEngranajes";
import { alternativas } from "@/lib/idioma";
import { DatosApp } from "@/components/DatosApp";
import { TablaDP } from "@/components/TablaDP";

export const metadata: Metadata = {
  title: { absolute: "Free Spur Gear Calculator (DP or Module): Sizes and DXF" },
  description:
    "Enter diametral pitch or module and teeth to get pitch and outside diameters, span over k teeth, center distance and a DXF of the profile. Free.",
  alternates: alternativas("/engranajes/", "/en/gears/", "en"),
  openGraph: {
    title: "Free Spur Gear Calculator (DP or Module): Sizes and DXF",
    description: "Spur gear dimensions, span measurement, chordal thickness, gear pair and DXF for cutting. DP or module.",
    images: [{ url: "/img/taller-engranajes.jpg", width: 427, height: 760 }],
  },
};

export default function Gears() {
  return (
    <>
      <DatosApp nombre="Spur gear calculator" descripcion={metadata.description as string} ruta="/en/gears/" l="en" />
      <div className="intro">
        <span className="ceja">Spur gears</span>
        <h1>Spur gear calculator</h1>
        <p>Diametral pitch (or module) and number of teeth: every dimension to cut and inspect the gear, the gear pair and the DXF of the profile.</p>
      </div>
      <CalcEngranajes l="en" />

      <section className="texto">
        <h2>Spur gear formulas</h2>
        <p>
          For spur gears with a standard full-depth involute form (AGMA / ISO 53) and no profile shift (x = 0). N = number of teeth,
          φ = pressure angle (usually 20°).
        </p>
        <div className="tabla-wrap">
          <table className="tabla tabla-formulas">
            <thead><tr><th>Dimension</th><th>Diametral pitch P (inches)</th><th>Module m (mm)</th></tr></thead>
            <tbody>
              <tr><td>Pitch diameter</td><td>D = N ÷ P</td><td>d = m · N</td></tr>
              <tr><td>Outside diameter</td><td>OD = (N + 2) ÷ P</td><td>da = m · (N + 2)</td></tr>
              <tr><td>Root diameter</td><td>(N − 2.5) ÷ P</td><td>df = m · (N − 2.5)</td></tr>
              <tr><td>Addendum</td><td>a = 1 ÷ P</td><td>ha = m</td></tr>
              <tr><td>Dedendum</td><td>b = 1.25 ÷ P</td><td>hf = 1.25 · m</td></tr>
              <tr><td>Whole depth</td><td>2.25 ÷ P</td><td>h = 2.25 · m</td></tr>
              <tr><td>Circular pitch</td><td>p = π ÷ P</td><td>p = π · m</td></tr>
              <tr><td>Tooth thickness at pitch line</td><td>t = π ÷ (2 · P)</td><td>s = π · m ÷ 2</td></tr>
              <tr><td>Base diameter</td><td colSpan={2}>Db = D · cos φ</td></tr>
              <tr><td>Center distance</td><td>C = (N1 + N2) ÷ (2 · P)</td><td>a = m · (N1 + N2) ÷ 2</td></tr>
              <tr><td>Conversion</td><td>P = 25.4 ÷ m</td><td>m = 25.4 ÷ P</td></tr>
              <tr><td>Teeth spanned for Wk (φ = 20°)</td><td colSpan={2}>k = N ÷ 9 + 0.5, rounded to the nearest whole number</td></tr>
              <tr><td>Span measurement</td><td colSpan={2}>Wk = m · cos φ · [π · (k − 0.5) + N · inv φ], with inv 20° = 0.014904 (divide by 25.4 for inches)</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Worked example: 10 DP spur gear with 20 teeth</h2>
        <p>Diametral pitch 10, N = 20, 20° pressure angle, no profile shift:</p>
        <ul>
          <li>Pitch diameter: D = 20 ÷ 10 = <b>2.000&quot;</b>.</li>
          <li>Outside diameter (blank to turn): OD = (20 + 2) ÷ 10 = <b>2.200&quot;</b>.</li>
          <li>Root diameter: (20 − 2.5) ÷ 10 = <b>1.750&quot;</b>; whole depth 2.25 ÷ 10 = 0.225&quot;.</li>
          <li>Circular pitch: π ÷ 10 = 0.3142&quot;; tooth thickness at the pitch line 0.1571&quot;.</li>
          <li>Caliper check: k = 20 ÷ 9 + 0.5 = 2.72 → <b>3 teeth</b>; W3 = <b>0.766&quot;</b>.</li>
          <li>Gear tooth caliper: chordal thickness 0.157&quot; at a chordal addendum of 0.103&quot;.</li>
        </ul>

        <h2>Worked example: 20 and 40 tooth gear pair, 10 DP</h2>
        <ul>
          <li>Ratio: 40 ÷ 20 = <b>2 : 1</b>.</li>
          <li>Center distance: C = (20 + 40) ÷ (2 × 10) = <b>3.000&quot;</b>.</li>
          <li>Contact ratio: 1.64 (above 1.2 the mesh runs smoothly; the calculator shows it when you enter the mating gear).</li>
        </ul>
        <p>
          In metric it works the same way: module 2 with 40 teeth gives d = 80 mm, da = 84 mm, df = 75 mm and W5 = 27.69 mm.
        </p>

        <h2>DP to module conversion chart</h2>
        <p>
          Module (mm) = 25.4 ÷ DP. The two systems are not interchangeable: the nearest standard module is always a little off, and that
          small pitch error adds up after a few teeth. Replace a DP gear with the same DP, and a module gear with the same module.
        </p>
        <TablaDP l="en" />

        <h2>Frequently asked questions</h2>
        <details>
          <summary>How do I convert diametral pitch to module?</summary>
          <p>
            Divide 25.4 by the diametral pitch: DP 10 = module 2.54, DP 4 = module 6.35, DP 3 = module 8.467. To go the other way,
            DP = 25.4 ÷ module. The chart above lists the common pitches with the nearest standard module and how far off it is.
          </p>
        </details>
        <details open>
          <summary>How do you calculate the outside diameter of a spur gear?</summary>
          <p>
            In diametral pitch: pitch diameter = N ÷ DP and outside diameter = (N + 2) ÷ DP. A 10 DP gear with 20 teeth has a 2.000" pitch
            diameter and a 2.200" outside diameter. In metric: d = m·N and da = m·(N + 2).
          </p>
        </details>
        <details>
          <summary>How do I find the diametral pitch of a gear I have?</summary>
          <p>
            Measure the outside diameter and count the teeth: DP ≈ (N + 2) ÷ OD (in inches). Round to the nearest standard DP (4, 5, 6, 8,
            10, 12, 16…). If it does not land on a standard value, it may be a metric gear: module m ≈ OD ÷ (N + 2) in mm.
          </p>
        </details>
        <details>
          <summary>What is the span measurement (Wk)?</summary>
          <p>
            It is the practical way to check tooth thickness with a caliper: span k teeth with the flat jaws. For 20° and no profile shift,
            k ≈ N/9 + 0.5. The calculator gives k and the exact value of Wk.
          </p>
        </details>
        <details>
          <summary>What is profile shift (x)?</summary>
          <p>
            Moving the cutter out (positive x) or in (negative x) when generating the teeth. It avoids undercut on pinions with few teeth
            (below 17 at 20°) or adjusts the center distance. It changes the outside and root diameters, tooth thickness and Wk.
          </p>
        </details>
        <details>
          <summary>What is the minimum number of teeth to avoid undercut?</summary>
          <p>
            17 teeth at 20° with no profile shift (14 is usually accepted in practice), and about 32 at 14.5°. For fewer teeth use a positive
            profile shift x ≥ 1 − N · sin²φ ÷ 2: a 12-tooth pinion at 20° needs x ≥ 0.30. The calculator warns you when there is undercut.
          </p>
        </details>
        <details>
          <summary>What are the standard diametral pitches and modules?</summary>
          <p>
            Common coarse and fine diametral pitches are 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 and 32. Preferred metric
            modules (ISO 54, series 1) are 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20 and 25.
          </p>
        </details>
      </section>
    </>
  );
}
