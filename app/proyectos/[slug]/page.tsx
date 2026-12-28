import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Feature } from "@/components/Feature";
import { Arrow } from "@/components/Arrow";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
function lookup(slug: string) {
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const p = lookup((await params).slug);
  return {
    title: p.name,
    description: p.intro,
    openGraph: {
      type: "article",
      title: p.name + " · Sinhue Buenrostro",
      description: p.intro,
    },
  };
}
export default async function Case({ params }: Props) {
  const p = lookup((await params).slug);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap case">
      <Link className="back" href="/#proyectos">
        <Arrow /> Todos los proyectos
      </Link>
      <div className="caseHead">
        <div>
          <small>{p.status}</small>
          <h1>{p.name}</h1>
          <p>{p.intro}</p>
          <div className="tech">{p.tech}</div>
          <a className="button" href={p.links[0][1]}>
            {p.links[0][0]} <Arrow />
          </a>
        </div>
        <Feature slug={p.slug} />
      </div>
      <div className="story">
        <aside>
          <h2>Fuentes</h2>
          {p.links.map(([name, url]) => (
            <a key={url} href={url}>
              {name}
              <Arrow />
            </a>
          ))}
        </aside>
        <div>
          <h2>{p.question}</h2>
          {p.sections.map(([name, text]) => (
            <section key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>
      <Link className="next" href={"/proyectos/" + next.slug + "/"}>
        <small>Siguiente proyecto</small>
        <h2>
          {next.name} <Arrow />
        </h2>
      </Link>
    </article>
  );
}
