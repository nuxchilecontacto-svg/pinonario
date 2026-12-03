"use client";

import { useEffect, useState } from "react";
import type { Idioma } from "@/lib/idioma";

type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

const TX = {
  es: {
    boton: "Instalar como app", ios: "Para instalar en iPhone o iPad: en Safari toca Compartir y luego «Agregar a inicio».",
    listo: "App instalada: ábrela desde tu pantalla de inicio.",
  },
  en: {
    boton: "Install as an app", ios: "To install on iPhone or iPad: in Safari tap Share, then “Add to Home Screen”.",
    listo: "App installed: open it from your home screen.",
  },
};

/**
 * Botón del pie para instalar el sitio como app (PWA) y registro del service worker.
 * En Chrome, Edge y Android aparece solo cuando el navegador ofrece instalar; en iPhone/iPad muestra cómo hacerlo desde Safari.
 */
export function Instalar({ l }: { l: Idioma }) {
  const t = TX[l];
  const [evento, setEvento] = useState<EventoInstalar | null>(null);
  const [ios, setIos] = useState(false);
  const [verIos, setVerIos] = useState(false);
  const [instalada, setInstalada] = useState(false);

  useEffect(() => {
    // Solo en producción: en desarrollo los archivos de /_next/static/ cambian sin cambiar de nombre
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    const enApp = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (enApp) return;
    setIos(/iPhone|iPad|iPod/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent));
    const alOfrecer = (e: Event) => { e.preventDefault(); setEvento(e as EventoInstalar); };
    const alInstalar = () => { setEvento(null); setInstalada(true); };
    window.addEventListener("beforeinstallprompt", alOfrecer);
    window.addEventListener("appinstalled", alInstalar);
    return () => {
      window.removeEventListener("beforeinstallprompt", alOfrecer);
      window.removeEventListener("appinstalled", alInstalar);
    };
  }, []);

  if (instalada) return <p className="instalar-nota">{t.listo}</p>;
  if (evento) {
    return (
      <button className="instalar-btn" data-umami-event="app-instalar" onClick={async () => {
        await evento.prompt();
        await evento.userChoice;
        setEvento(null);
      }}>⬇ {t.boton}</button>
    );
  }
  if (ios) {
    return (
      <div>
        <button className="instalar-btn" data-umami-event="app-instalar-ios" onClick={() => setVerIos(!verIos)}>⬇ {t.boton}</button>
        {verIos && <p className="instalar-nota">{t.ios}</p>}
      </div>
    );
  }
  return null;
}
