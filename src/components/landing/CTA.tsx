import Link from "next/link";

export function CTA() {
  return (
    <section className="bg-indigo-600 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Pronto a digitalizzare la tua attività?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
          Usa il configuratore per descrivere le tue esigenze: riceverai una
          proposta personalizzata in breve tempo.
        </p>
        <Link
          href="/configuratore"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
        >
          Inizia ora — è gratuito
        </Link>
      </div>
    </section>
  );
}
