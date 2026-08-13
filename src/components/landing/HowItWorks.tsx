const steps = [
  {
    step: "01",
    title: "Scegli la tua attività",
    description:
      "Seleziona il settore e le funzionalità che ti servono nel configuratore interattivo.",
  },
  {
    step: "02",
    title: "Ricevi un preventivo",
    description:
      "Analizzo la tua richiesta e ti propongo una soluzione su misura con tempi e costi chiari.",
  },
  {
    step: "03",
    title: "Software pronto all'uso",
    description:
      "Sviluppo, test e formazione: il tuo gestionale online, accessibile da qualsiasi dispositivo.",
  },
];

export function HowItWorks() {
  return (
    <section id="come-funziona" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Come funziona
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Dal configuratore al software operativo in tre passaggi.
          </p>
        </div>

        <ol className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <li key={item.step} className="relative">
              <span className="text-5xl font-bold text-indigo-100">
                {item.step}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
