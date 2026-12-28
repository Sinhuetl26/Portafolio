import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap works">
      <h1>Página no encontrada</h1>
      <Link href="/">Ir al inicio</Link>
    </section>
  );
}
