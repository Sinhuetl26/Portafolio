import { Lab } from "./Lab";
import { Art } from "./Art";
export function Feature({ slug }: { slug: string }) {
  if (slug === "brisa")
    return (
      <figure>
        <div className="movie">
          <video
            controls
            playsInline
            muted
            preload="none"
            poster="/brisa.webp"
            aria-label="Demostración sin audio de Brisa"
            aria-describedby="texto"
          >
            <source src="/brisa.webm" type="video/webm" />
            <source src="/brisa.mp4" type="video/mp4" />
          </video>
        </div>
        <figcaption id="texto">
          Demo original sin audio. La cola agrupa los videos de una lista y
          muestra el progreso, la velocidad de descarga y las pistas terminadas.{" "}
          <a href="/brisa.mp4">Abrir video</a>
        </figcaption>
      </figure>
    );
  if (slug === "nucleo")
    return (
      <figure>
        <Lab />
        <figcaption>
          Mueve los tres canales para probar la conversión de RGB a HSV.
        </figcaption>
      </figure>
    );
  return (
    <figure>
      <Art slug={slug} />
      <figcaption>
        {slug === "overlayed"
          ? "Ilustración del filtro de visibilidad. La implementación se puede consultar en la PR #317."
          : "Recreación del cobro de ejemplo en la prueba de comisiones."}
      </figcaption>
    </figure>
  );
}
