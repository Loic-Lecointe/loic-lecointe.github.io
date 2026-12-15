import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section className="container-page py-28">
      <p className="text-sm font-medium text-muted">Erreur 404</p>
      <h1 className="mt-4 text-4xl leading-tight tracking-tight sm:text-5xl">
        Cette page n’existe pas
      </h1>
      <Link href="/" className="button button-primary mt-8">
        Revenir à l’accueil
      </Link>
    </section>
  );
}
