import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="servizi" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Servizi principali
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Moduli pensati per le esigenze reali delle piccole e medie attività.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-8 transition-all hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100"
            >
              <span className="text-3xl" role="img" aria-hidden="true">
                {service.icon}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
