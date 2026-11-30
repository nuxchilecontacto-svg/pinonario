import type { Metadata } from "next";
import Link from "next/link";
import { CADENAS } from "@/lib/cadenas";
import { largo } from "@/lib/formato";
import { alternativas, codigo } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "Roller Chain Size Chart: ANSI #25–#240 and ISO 05B–48B" },
  description:
    "Free roller chain size chart: pitch, roller diameter, inner width and plate height for 24 ANSI and ISO chains, in inches and mm. Tell #40 from 08B fast.",
  alternates: alternativas("/cadenas/", "/en/chains/", "en"),
};

export default function Chains() {
  const I = (n: number) => largo(n, "in", "en");
  const M = (n: number) => largo(n, "mm", "en");
  const ansi = CADENAS.filter((c) => c.norma === "ASA");
  const iso = CADENAS.filter((c) => c.norma === "ISO");
  const paso = (c: (typeof CADENAS)[number]) => (c.medida.includes('"') ? c.medida.split(" x ")[0] : `${M(c.p)} mm`);
  return (
    <div className="pagina">
      <span className="ceja">Roller chain</span>
      <h1>Roller chain size chart</h1>
      <p className="sub">
        Every standard roller chain size with pitch, roller diameter, inner width and plate height, in inches and mm. Have a chain in your
        hand? <Link href="/en/identify/">Identify it with three caliper readings →</Link>
      </p>

      <h2 className="tit-seccion">ANSI roller chain sizes (American standard, ANSI B29.1)</h2>
      <div className="tabla-wrap">
        <table className="tabla">
          <thead>
            <tr>
              <th>Chain size</th><th>Pitch</th><th>Roller Ø</th><th>Inner width</th><th>Plate height</th><th>Multi-strand pitch</th><th>ISO equiv.</th>
            </tr>
          </thead>
          <tbody>
            {ansi.map((c) => (
              <tr key={c.id}>
                <td><Link href={`/en/tables/${c.id}/`}><b>#{c.codigo.replace("ASA ", "")}</b></Link></td>
                <td>{paso(c)} <small>({M(c.p)} mm)</small></td>
                <td>{I(c.d1)}&quot; <small>({M(c.d1)})</small></td>
                <td>{I(c.b1)}&quot; <small>({M(c.b1)})</small></td>
                <td>{I(c.h2)}&quot;</td>
                <td>{I(c.pt)}&quot;</td>
                <td>{c.equivalente}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="aviso">#25 and #35 are rollerless (bushing) chains: the roller value is the bushing diameter. Click a size for its full sprocket chart.</p>

      <h2 className="tit-seccion">ISO / British Standard roller chain sizes (B series, ISO 606 / DIN 8187)</h2>
      <div className="tabla-wrap">
        <table className="tabla">
          <thead>
            <tr>
              <th>Chain size</th><th>Pitch</th><th>Roller Ø</th><th>Inner width</th><th>Plate height</th><th>Multi-strand pitch</th>
            </tr>
          </thead>
          <tbody>
            {iso.map((c) => (
              <tr key={c.id}>
                <td><Link href={`/en/tables/${c.id}/`}><b>{codigo(c, "en")}</b></Link></td>
                <td>{paso(c)} <small>({M(c.p)} mm)</small></td>
                <td>{M(c.d1)} mm <small>({I(c.d1)}&quot;)</small></td>
                <td>{M(c.b1)} mm <small>({I(c.b1)}&quot;)</small></td>
                <td>{M(c.h2)} mm</td>
                <td>{M(c.pt)} mm</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="aviso">Values from ANSI B29.1 and ISO 606. Inner width is the minimum between inner plates; plate height is the maximum.</p>

      <section className="texto">
        <h2>How to read a roller chain number</h2>
        <p>
          <b>ANSI chain:</b> the digits before the last one give the pitch in eighths of an inch. #40 → 4/8 = 1/2&quot; pitch; #60 → 6/8 =
          3/4&quot;; #80 → 8/8 = 1&quot;; #100 → 10/8 = 1 1/4&quot;. The last digit tells the type: 0 is standard roller chain, 1 is a
          lightweight chain (#41) and 5 is rollerless bushing chain (#25, #35).
        </p>
        <ul>
          <li><b>H</b> (for example 80H): heavy series with thicker plates; same pitch, rollers and sprockets as the standard chain.</li>
          <li><b>-2, -3</b> (for example 60-2): duplex or triplex chain. It needs a multi-strand sprocket spaced at the multi-strand pitch.</li>
          <li><b>SS, NP</b>: stainless steel or nickel plated versions, same dimensions.</li>
        </ul>
        <p>
          <b>ISO chain:</b> the number gives the pitch in sixteenths of an inch: 08B → 8/16 = 1/2&quot;; 12B → 12/16 = 3/4&quot;; 16B → 1&quot;.
          The letter is the series: <b>A</b> is the ISO version of ANSI chain (08A = #40) and <b>B</b> is the European / British Standard
          chain. The suffix -1, -2 or -3 is the number of strands.
        </p>

        <h2>Is #40 the same as 08B?</h2>
        <p>
          No. Both have a 1/2&quot; pitch, but 08B has a larger roller (8.51 mm vs 7.92 mm) and a slightly different width, so the tooth form
          does not match. They can run together briefly in an emergency, but wear fast.{" "}
          <Link href="/en/guides/08b-vs-ansi-40/">Full comparison: 08B vs ANSI 40 →</Link>
        </p>

        <h2>How to measure a chain to find its size</h2>
        <ol>
          <li>
            <b>Pitch:</b> measure from the center of one pin to the center of another 10 pitches away and divide by 10 (more accurate than
            measuring a single link). A new 1/2&quot; pitch chain reads 5.00&quot; over 10 pitches.
          </li>
          <li><b>Roller diameter:</b> measure across one roller with a caliper. This tells ANSI from ISO B for the same pitch.</li>
          <li><b>Inner width:</b> measure between the inner plates. A 1/2&quot; pitch chain with a 1/4&quot; width is #41, not #40.</li>
        </ol>
        <p>
          Enter those readings in the <Link href="/en/identify/">chain identifier</Link> and it tells you the chain size and how worn
          (stretched) it is. Over 3% elongation, replace the chain.
        </p>

        <h2>Frequently asked questions</h2>
        <details open>
          <summary>What size is #40 roller chain?</summary>
          <p>1/2&quot; pitch, 0.312&quot; roller diameter and 5/16&quot; inner width. Its ISO equivalent is 08A.</p>
        </details>
        <details>
          <summary>What pitch is #50, #60 and #80 chain?</summary>
          <p>#50 is 5/8&quot;, #60 is 3/4&quot; and #80 is 1&quot;. Divide the chain number by 80 to get the pitch in inches.</p>
        </details>
        <details>
          <summary>What is the difference between #40 and #41 chain?</summary>
          <p>
            Same 1/2&quot; pitch, but #41 is a lightweight chain with a narrower 1/4&quot; inner width and a smaller roller. It needs its own
            sprockets; it does not run well on #40 sprockets.
          </p>
        </details>
        <details>
          <summary>Which sprocket do I need for my chain?</summary>
          <p>
            One made for the same chain size. Use the <Link href="/en/">sprocket calculator</Link> to get every dimension and a DXF, or open
            the <Link href="/en/tables/">sprocket charts</Link> for your chain.
          </p>
        </details>
      </section>
    </div>
  );
}
