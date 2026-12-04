"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { rutaEn, type Idioma } from "@/lib/idioma";
import { Icono } from "./Iconos";

/** Piñón del logo: el mismo dibujo del favicon (src/app/icon.svg), sin el fondo. */
const LOGO = "M13.533 2.321L12.93 5.073A1.45 1.45 0 0 0 15.319 5.85L16.449 3.268A9.8 9.8 0 0 1 18.93 5.07L18.93 5.07L16.824 6.943A1.45 1.45 0 0 0 18.3 8.975L20.732 7.551A9.8 9.8 0 0 1 21.679 10.467L21.679 10.467L18.875 10.744A1.45 1.45 0 0 0 18.875 13.256L21.679 13.533A9.8 9.8 0 0 1 20.732 16.449L20.732 16.449L18.3 15.025A1.45 1.45 0 0 0 16.824 17.057L18.93 18.93A9.8 9.8 0 0 1 16.449 20.732L16.449 20.732L15.319 18.15A1.45 1.45 0 0 0 12.93 18.927L13.533 21.679A9.8 9.8 0 0 1 10.467 21.679L10.467 21.679L11.07 18.927A1.45 1.45 0 0 0 8.681 18.15L7.551 20.732A9.8 9.8 0 0 1 5.07 18.93L5.07 18.93L7.176 17.057A1.45 1.45 0 0 0 5.7 15.025L3.268 16.449A9.8 9.8 0 0 1 2.321 13.533L2.321 13.533L5.125 13.256A1.45 1.45 0 0 0 5.125 10.744L2.321 10.467A9.8 9.8 0 0 1 3.268 7.551L3.268 7.551L5.7 8.975A1.45 1.45 0 0 0 7.176 6.943L5.07 5.07A9.8 9.8 0 0 1 7.551 3.268L7.551 3.268L8.681 5.85A1.45 1.45 0 0 0 11.07 5.073L10.467 2.321A9.8 9.8 0 0 1 13.533 2.321ZM11.3 9.704L11.3 8.75L12.7 8.75L12.7 9.704A2.4 2.4 0 1 1 11.3 9.704Z";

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
