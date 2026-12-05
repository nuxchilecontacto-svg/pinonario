"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { rutaEn, type Idioma } from "@/lib/idioma";
import { Icono } from "./Iconos";

/** Piñón del logo: el mismo dibujo del favicon (src/app/icon.svg), sin el fondo. */
const LOGO = "M13.954 2.397L13.097 5.392A1.75 1.75 0 0 0 15.897 6.552L17.409 3.828A9.8 9.8 0 0 1 20.172 6.591L20.172 6.591L17.448 8.103A1.75 1.75 0 0 0 18.608 10.903L21.603 10.046A9.8 9.8 0 0 1 21.603 13.954L21.603 13.954L18.608 13.097A1.75 1.75 0 0 0 17.448 15.897L20.172 17.409A9.8 9.8 0 0 1 17.409 20.172L17.409 20.172L15.897 17.448A1.75 1.75 0 0 0 13.097 18.608L13.954 21.603A9.8 9.8 0 0 1 10.046 21.603L10.046 21.603L10.903 18.608A1.75 1.75 0 0 0 8.103 17.448L6.591 20.172A9.8 9.8 0 0 1 3.828 17.409L3.828 17.409L6.552 15.897A1.75 1.75 0 0 0 5.392 13.097L2.397 13.954A9.8 9.8 0 0 1 2.397 10.046L2.397 10.046L5.392 10.903A1.75 1.75 0 0 0 6.552 8.103L3.828 6.591A9.8 9.8 0 0 1 6.591 3.828L6.591 3.828L8.103 6.552A1.75 1.75 0 0 0 10.903 5.392L10.046 2.397A9.8 9.8 0 0 1 13.954 2.397ZM11.3 9.704L11.3 8.75L12.7 8.75L12.7 9.704A2.4 2.4 0 1 1 11.3 9.704Z";

const NAV: Record<Idioma, { href: string; txt: string }[]> = {
  es: [
    { href: "/", txt: "Piñones" },
    { href: "/transmision/", txt: "Largo de cadena" },
    { href: "/identificar/", txt: "Identificar" },
    { href: "/engranajes/", txt: "Engranajes" },
    { href: "/rodamientos/", txt: "Rodamientos" },
    { href: "/chavetas/", txt: "Chavetas" },
    { href: "/roscas-trapezoidales/", txt: "Husillos" },
    { href: "/tablas/", txt: "Tablas" },
    { href: "/guias/", txt: "Guías" },
  ],
  en: [
    { href: "/en/", txt: "Sprockets" },
    { href: "/en/chain-length/", txt: "Chain length" },
    { href: "/en/identify/", txt: "Identify" },
    { href: "/en/gears/", txt: "Gears" },
    { href: "/en/bearings/", txt: "Bearings" },
    { href: "/en/keyways/", txt: "Keys" },
    { href: "/en/acme-thread/", txt: "Lead screws" },
    { href: "/en/tables/", txt: "Tables" },
    { href: "/en/guides/", txt: "Guides" },
  ],
};

const TX = {
  es: { principal: "Principal", lema: "Herramientas para la transmisión de potencia", claro: "Cambiar a tema claro", oscuro: "Cambiar a tema oscuro", otro: "EN", otroTit: "English version" },
  en: { principal: "Main", lema: "Power transmission tools", claro: "Switch to light theme", oscuro: "Switch to dark theme", otro: "ES", otroTit: "Versión en español" },
};

export function Cabecera({ nombre, l }: { nombre: string; l: Idioma }) {
  const ruta = usePathname() || "/";
  const t = TX[l];
  const inicio = l === "en" ? "/en/" : "/";
  const activo = (href: string) => (href === inicio ? ruta === inicio || ruta === inicio.replace(/\/$/, "") : ruta.startsWith(href.replace(/\/$/, "")));
  const otra = rutaEn(ruta, l === "en" ? "es" : "en");

  return (
    <header className="top no-print">
      <div className="top-in">
        <Link href={inicio} className="marca">
          <svg width={30} height={30} viewBox="0 0 24 24" aria-hidden="true" className="marca-logo"><path fill="currentColor" fillRule="evenodd" d={LOGO} /></svg>
          {nombre}
        </Link>
        <nav aria-label={t.principal}>
          {NAV[l].map((n) => (
            <Link key={n.href} href={n.href} className={activo(n.href) ? "activo" : ""} aria-current={activo(n.href) ? "page" : undefined}>
              {n.txt}
            </Link>
          ))}
        </nav>
        <span className="lema"><Icono n="cadena" size={16} /> {t.lema}</span>
        <a href={otra} className="btn-idioma" hrefLang={l === "en" ? "es" : "en"} title={t.otroTit} aria-label={t.otroTit}>{t.otro}</a>
        <BotonTema t={t} />
      </div>
    </header>
  );
}

function BotonTema({ t }: { t: (typeof TX)["es"] }) {
  const [tema, setTema] = useState<"dark" | "light">("dark");
  useEffect(() => {
    setTema(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);
  const cambiar = () => {
    const nuevo = tema === "dark" ? "light" : "dark";
    setTema(nuevo);
    document.documentElement.dataset.theme = nuevo;
    try {
      localStorage.setItem("tema", nuevo);
    } catch {}
  };
  return (
    <button className="btn-tema" onClick={cambiar} aria-label={tema === "dark" ? t.claro : t.oscuro}>
      <Icono n={tema === "dark" ? "sol" : "luna"} size={19} />
    </button>
  );
}
