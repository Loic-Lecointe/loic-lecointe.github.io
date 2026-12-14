import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-28 sm:px-6 lg:px-8">
      <p className="text-sm font-medium text-primary">Erreur 404</p>
      <h1 className="mt-4 text-4xl leading-[1.02] font-bold sm:text-6xl">
        Cette page n’existe pas
      </h1>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        Revenir à l’accueil
      </Link>
    </section>
  );
}
