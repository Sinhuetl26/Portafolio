import { GeistSans } from "geist/font/sans";
import Link from "next/link";
import { github, linkedin } from "@/data/projects";
import { Arrow } from "@/components/Arrow";
import "./globals.css";
export const metadata = {
  title: {
    default: "Sinhue Buenrostro · Desarrollo de software",
    template: "%s · Sinhue Buenrostro",
  },
  description:
    "Aplicaciones de Windows, proyectos web y contribuciones de Sinhue Buenrostro desde Colima, México.",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body className={GeistSans.className}>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <header>
          <nav className="wrap">
            <Link
              className="logo"
              aria-label="SB, Sinhue Buenrostro, inicio"
              href="/"
            >
              SB
            </Link>
            <Link href="/#proyectos">Proyectos</Link>
            <Link href="/#perfil">Perfil</Link>
            <a className="contact" href="#contacto">
              Contacto
              <Arrow />
            </a>
          </nav>
        </header>
        <main id="contenido">{children}</main>
        <footer id="contacto">
          <div className="wrap">
            <h2>Hablemos.</h2>
            <div className="row">
              <a className="button" href={linkedin}>
                LinkedIn <Arrow />
              </a>
              <a href={github}>
                GitHub <Arrow />
              </a>
            </div>
            <div className="foot">
              <span>Sinhue Buenrostro</span>
              <a href="#contenido">
                Volver arriba <Arrow />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
