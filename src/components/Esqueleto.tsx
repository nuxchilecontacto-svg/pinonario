import { JetBrains_Mono, Manrope } from "next/font/google";
import Link from "next/link";
import { GUIAS, GUIAS_EN } from "@/lib/guias";
import type { Idioma } from "@/lib/idioma";
import { SITIO } from "@/lib/sitio";
import { Cabecera } from "./Cabecera";
import { Instalar } from "./Instalar";

const sans = Manrope({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap", weight: ["500", "600", "700"] });

// Tema oscuro por defecto; se recuerda la elección del visitante (antes de pintar, sin parpadeo)
const scriptTema = `try{var t=localStorage.getItem("tema");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

// Excluir de las estadísticas el propio equipo: abrir el sitio con ?no-contar (y ?contar para volver a contarlo)
const scriptNoContar = `try{var q=location.search;if(/[?&]no-contar(=|&|$)/.test(q)){localStorage.setItem("umami.disabled","1");alert("Listo: las visitas de este navegador ya no se cuentan en las estadísticas.")}else if(/[?&]contar(=|&|$)/.test(q)){localStorage.removeItem("umami.disabled");alert("Listo: este navegador vuelve a contarse en las estadísticas.")}}catch(e){}`;

const PIE = {
  es: {
    aria: "Todas las herramientas", cadena: "Cadena de rodillos", engranajes: "Engranajes y ejes", guiasTit: "Guías",
    links1: [["/", "Calculadora de piñones"], ["/transmision/", "Largo de cadena"], ["/identificar/", "Identificar cadena o piñón"], ["/tablas/", "Tablas de piñones"], ["/cadenas/", "Medidas de cadenas"]],
    links2: [["/engranajes/", "Engranajes por módulo"], ["/cremalleras/", "Cremalleras"], ["/rodamientos/", "Medidas de rodamientos"], ["/chavetas/", "Chavetas DIN 6885"], ["/roscas-trapezoidales/", "Rosca trapezoidal Tr"], ["/roscas-acme/", "Rosca ACME"]],
    links4: [["/docentes/", "Para profesores"], ["/acerca/", "Acerca de"], ["/contacto/", "Contacto"], ["/privacidad/", "Política de privacidad"], ["/en/", "English version"]],
    guias: GUIAS.map((g) => [`/guias/${g.slug}/`, g.titulo]),
    l1: "Herramienta gratuita para maestranzas y talleres.", l2: "Cálculos según ISO 606 / DIN 8187, ANSI B29.1 e ISO 53.",
  },
  en: {
    aria: "All tools", cadena: "Roller chain", engranajes: "Gears and shafts", guiasTit: "Guides",
    links1: [["/en/", "Sprocket calculator"], ["/en/chain-length/", "Chain length calculator"], ["/en/identify/", "Identify a chain or sprocket"], ["/en/tables/", "Sprocket tables"], ["/en/chains/", "Roller chain dimensions"]],
    links2: [["/en/gears/", "Spur gear calculator"], ["/en/racks/", "Gear rack calculator"], ["/en/bearings/", "Bearing size lookup"], ["/en/keyways/", "Keyway size calculator"], ["/en/acme-thread/", "ACME thread calculator"], ["/en/trapezoidal-thread/", "Trapezoidal thread chart"]],
    links4: [["/en/teachers/", "For teachers"], ["/en/about/", "About"], ["/en/contact/", "Contact"], ["/en/privacy/", "Privacy policy"], ["/", "Versión en español"]],
    guias: GUIAS_EN.map((g) => [`/en/guides/${g.slug}/`, g.titulo]),
    l1: "Free tools for machine shops and maintenance teams.", l2: "Calculations per ISO 606 / DIN 8187, ANSI B29.1 and ISO 53.",
  },
};

/** Documento HTML completo de cada idioma: <html lang>, cabecera, contenido y pie. */
export function Esqueleto({ l, children }: { l: Idioma; children: React.ReactNode }) {
  const p = PIE[l];
  const lista = (xs: string[][]) => xs.map(([href, txt]) => <li key={href}><Link href={href}>{txt}</Link></li>);
  return (
    <html lang={l} data-theme="dark" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="manifest" href={l === "en" ? "/en/manifest.webmanifest" : "/manifest.webmanifest"} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Piñonario" />
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
        <script dangerouslySetInnerHTML={{ __html: scriptNoContar }} />
        {/* Estadísticas sin cookies (Umami); los clics marcados con data-umami-event se cuentan como eventos; exclude-search: cambiar valores de la calculadora (?z=…) no suma páginas vistas */}
        <script defer src="https://cloud.umami.is/script.js" data-website-id={SITIO.umami} data-domains="pinonario.com" data-exclude-search="true" />
      </head>
      <body>
        <Cabecera nombre={SITIO.nombre} l={l} />
        <main>{children}</main>
        <footer className="pie no-print">
          <nav className="pie-links" aria-label={p.aria}>
            <div><h4>{p.cadena}</h4><ul>{lista(p.links1)}</ul></div>
            <div><h4>{p.engranajes}</h4><ul>{lista(p.links2)}</ul></div>
            <div><h4>{p.guiasTit}</h4><ul>{lista(p.guias)}</ul></div>
            <div><h4>{SITIO.nombre}</h4><ul>{lista(p.links4)}</ul></div>
          </nav>
          <div className="pie-in">
            <span>{SITIO.nombre} · {p.l1}</span>
            <span>{p.l2}</span>
            <Instalar l={l} />
          </div>
        </footer>
      </body>
    </html>
  );
}
