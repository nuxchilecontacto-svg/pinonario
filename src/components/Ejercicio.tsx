import Link from "next/link";

/** Ejercicio resuelto para docentes: enunciado, preguntas, enlace a la herramienta con los datos cargados y solución plegable. */
export function Ejercicio({
  n, titulo, ramo, enunciado, preguntas, href, boton, solucionTit, solucion, nota,
}: {
  n: number;
  titulo: string;
  ramo: string;
  enunciado: React.ReactNode;
  preguntas: string[];
  href: string;
  boton: string;
  solucionTit: string;
  solucion: string[];
  nota?: React.ReactNode;
}) {
  return (
    <article className="ejercicio" id={`ejercicio-${n}`}>
      <header>
        <span className="ejercicio-n">{n}</span>
        <div>
          <h3>{titulo}</h3>
          <p className="ejercicio-ramo">{ramo}</p>
        </div>
      </header>
      <p>{enunciado}</p>
      <ol type="a">
        {preguntas.map((p) => <li key={p}>{p}</li>)}
      </ol>
      <p className="no-print">
        <Link className="btn-prim solo" href={href} data-umami-event="docentes-ejercicio" data-umami-event-n={n}>{boton} →</Link>
      </p>
      <details>
        <summary>{solucionTit}</summary>
        <ol type="a">
          {solucion.map((s) => <li key={s}>{s}</li>)}
        </ol>
        {nota && <p>{nota}</p>}
      </details>
    </article>
  );
}
