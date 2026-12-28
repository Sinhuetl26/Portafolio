import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import { Art } from "@/components/Art";
import { projects, github } from "@/data/projects";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Desarrollo de software</p>
          <h1>Sinhue Buenrostro</h1>
          <p className="lead">
            Creo aplicaciones para Windows y la web.
            <br />
            Estudio Ingeniería en Sistemas en el Tec de Colima.
          </p>
          <a className="button down" href="#proyectos">
            Explorar proyectos <Arrow />
          </a>
        </div>
        <Image priority alt="" src="/silk.webp" width="2400" height="846" />
      </section>
      <section id="proyectos" className="wrap works">
        <h2>Proyectos seleccionados</h2>
        <div className="grid">
          {projects.map((p) => (
            <Link
              className="project"
              key={p.slug}
              href={"/proyectos/" + p.slug + "/"}
            >
              <Art slug={p.slug} />
              <div className="info">
                <small>{p.status}</small>
                <h3>
                  {p.name}
                  <Arrow />
                </h3>
                <p>{p.intro}</p>
                <div className="tech">{p.tech}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap profile" id="perfil">
        <h2>Perfil</h2>
        <div>
          <p>
            Estudio Ingeniería en Sistemas Computacionales en el Tec de Colima.
            También he trabajado con fibra óptica y en el diagnóstico y
            reparación de equipos.
          </p>
          <p>
            Dos de mis proyectos nacieron de problemas que encontré en mi propia
            computadora. Quería organizar descargas sin perder la cola y decidir
            en qué juegos aparecía una superposición.
          </p>
          <a href={github}>
            Mi trabajo en GitHub <Arrow />
          </a>
        </div>
      </section>
    </>
  );
}
