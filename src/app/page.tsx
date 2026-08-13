"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Activity =
  | "Centro estetico"
  | "Parrucchiere"
  | "Studio professionale"
  | "Negozio"
  | "Ristorante / Bar"
  | "Altra attività";

type RequestStatus =
  | "Nuova"
  | "In valutazione"
  | "Contattato"
  | "Contratto"
  | "Chiuso";

type PackageId = "Essenziale" | "Professionale" | "Premium" | "Su misura";

type PackageItem = {
  id: PackageId;
  description: string;
  price: number;
  active: boolean;
  features: string[];
};

type RequestItem = {
  id: number;
  createdAt: string;
  activity: Activity;
  features: string[];
  requirements: string;
  name: string;
  email: string;
  phone: string;
  budget: string;
  packageId: PackageId;
  status: RequestStatus;
};

const LOGO_SRC = "/logo-fda.jpeg";

const activities: {
  name: Activity;
  description: string;
  emoji: string;
}[] = [
  {
    name: "Centro estetico",
    description: "Appuntamenti, clienti, trattamenti e cassa",
    emoji: "✦",
  },
  {
    name: "Parrucchiere",
    description: "Agenda, clienti, servizi e gestione staff",
    emoji: "✂",
  },
  {
    name: "Studio professionale",
    description: "Clienti, documenti, appuntamenti e pratiche",
    emoji: "▣",
  },
  {
    name: "Negozio",
    description: "Prodotti, magazzino, vendite e clienti",
    emoji: "◇",
  },
  {
    name: "Ristorante / Bar",
    description: "Prenotazioni, tavoli, ordini e gestione",
    emoji: "◉",
  },
  {
    name: "Altra attività",
    description: "Una soluzione progettata sulle tue esigenze",
    emoji: "＋",
  },
];

const featureGroups = [
  {
    title: "Gestione clienti",
    items: [
      "Anagrafica clienti",
      "Storico attività",
      "Note e preferenze",
      "Importazione clienti",
    ],
  },
  {
    title: "Agenda e appuntamenti",
    items: [
      "Calendario appuntamenti",
      "Promemoria automatici",
      "Gestione disponibilità",
      "Appuntamenti online",
    ],
  },
  {
    title: "Gestione attività",
    items: [
      "Dashboard personalizzata",
      "Gestione prodotti",
      "Magazzino",
      "Fatturazione e pagamenti",
      "Report e statistiche",
    ],
  },
  {
    title: "Automazioni",
    items: [
      "Email automatiche",
      "Notifiche WhatsApp",
      "Messaggi di promemoria",
      "Azioni automatiche",
    ],
  },
];

const initialPackages: PackageItem[] = [
  {
    id: "Essenziale",
    description: "Per attività che vogliono digitalizzare le operazioni principali.",
    price: 990,
    active: true,
    features: [
      "Dashboard base",
      "Gestione clienti",
      "Agenda",
      "Report essenziali",
    ],
  },
  {
    id: "Professionale",
    description: "La soluzione più completa per la gestione quotidiana.",
    price: 1990,
    active: true,
    features: [
      "Dashboard avanzata",
      "Clienti e storico",
      "Agenda condivisa",
      "Automazioni",
      "Report avanzati",
    ],
  },
  {
    id: "Premium",
    description: "Una piattaforma completa con automazioni e funzioni avanzate.",
    price: 3490,
    active: true,
    features: [
      "Tutto Professionale",
      "Magazzino",
      "Pagamenti",
      "Automazioni avanzate",
      "Integrazioni",
    ],
  },
  {
    id: "Su misura",
    description: "Per progetti particolari che richiedono funzionalità dedicate.",
    price: 0,
    active: true,
    features: [
      "Analisi personalizzata",
      "Funzioni custom",
      "Integrazioni dedicate",
      "Preventivo su misura",
    ],
  },
];

const initialRequests: RequestItem[] = [
  {
    id: 1001,
    createdAt: "12 Ago 2026, 11:42",
    activity: "Centro estetico",
    features: [
      "Anagrafica clienti",
      "Calendario appuntamenti",
      "Promemoria automatici",
      "Dashboard personalizzata",
    ],
    requirements:
      "Vorrei una gestione completa per il mio centro estetico, con agenda condivisa tra le operatrici, storico trattamenti e promemoria automatici per le clienti.",
    name: "Cliente Demo",
    email: "demo@esempio.it",
    phone: "+39 333 000 0000",
    budget: "1.000 - 2.500 €",
    packageId: "Professionale",
    status: "Nuova",
  },
  {
    id: 1002,
    createdAt: "11 Ago 2026, 16:20",
    activity: "Parrucchiere",
    features: [
      "Anagrafica clienti",
      "Calendario appuntamenti",
      "Gestione disponibilità",
    ],
    requirements:
      "Mi serve un gestionale per appuntamenti, clienti, servizi effettuati e statistiche mensili.",
    name: "Hair Studio",
    email: "info@hairstudio.it",
    phone: "+39 333 111 2222",
    budget: "1.000 - 2.500 €",
    packageId: "Essenziale",
    status: "Contratto",
  },
];

function Logo({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative flex items-center overflow-hidden ${className}`}
    >
      {!failed ? (
        <img
          src={LOGO_SRC}
          alt="FDA Digital Solutions"
          className="h-full w-full object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className={`flex h-full w-full items-center gap-2 ${
            dark ? "text-white" : "text-[#071936]"
          }`}
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-sm font-black text-white">
            FDA
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-cyan-300" />
          </div>
          <div className="leading-none">
            <div className="text-sm font-black tracking-tight">
              FDA
            </div>
            <div className="mt-1 text-[8px] font-semibold tracking-[0.15em] opacity-70">
              DIGITAL SOLUTIONS
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ArrowRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function Check() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function Sparkles() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.4 4.6L6 9l4.6 1.4L12 15l1.4-4.6L18 9l-4.6-1.4L12 3Z" />
      <path d="m19 15-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15Z" />
    </svg>
  );
}

function Users() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function Calendar() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function BarChart() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19V5" />
      <path d="M4 19h17" />
      <path d="M8 16v-4" />
      <path d="M12 16V8" />
      <path d="M16 16v-6" />
      <path d="M20 16v-9" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m16.5 9.4-9-5.19" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="M3.27 6.96 12 12.01l8.73-5.05" />
      <path d="M12 22.08V12" />
    </svg>
  );
}

function EuroIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10h11" />
      <path d="M4 14h9" />
      <path d="M18 6.5A6.5 6.5 0 1 0 18 17.5" />
    </svg>
  );
}

function FileText() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h6" />
    </svg>
  );
}

function formatEuro(value: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("home");

  const [selectedActivity, setSelectedActivity] =
    useState<Activity>("Centro estetico");

  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "Anagrafica clienti",
    "Calendario appuntamenti",
    "Dashboard personalizzata",
  ]);

  const [selectedPackage, setSelectedPackage] =
    useState<PackageId>("Professionale");

  const [requirements, setRequirements] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");

  // Stato con persistenza localStorage per richieste e pacchetti
  const [requests, setRequests] = useState<RequestItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("fda_requests");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          // fallback
        }
      }
    }
    return initialRequests;
  });

  useEffect(() => {
    localStorage.setItem("fda_requests", JSON.stringify(requests));
  }, [requests]);

  const [packages, setPackages] = useState<PackageItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("fda_packages");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          // fallback
        }
      }
    }
    return initialPackages;
  });

  useEffect(() => {
    localStorage.setItem("fda_packages", JSON.stringify(packages));
  }, [packages]);

  const [showSuccess, setShowSuccess] = useState(false);
  const [adminToast, setAdminToast] = useState<string | null>(null);

  const [adminFilter, setAdminFilter] =
    useState<"Tutte" | RequestStatus>("Tutte");

  const [adminTab, setAdminTab] = useState<
    "overview" | "requests" | "packages" | "revenue"
  >("overview");

  const [search, setSearch] = useState("");

  const activePackages = packages.filter((item) => item.active);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesFilter =
        adminFilter === "Tutte" ||
        request.status === adminFilter;

      const term = search.trim().toLowerCase();

      if (!term) return matchesFilter;

      const matchesSearch =
        request.name.toLowerCase().includes(term) ||
        request.email.toLowerCase().includes(term) ||
        request.activity.toLowerCase().includes(term) ||
        request.requirements.toLowerCase().includes(term) ||
        request.packageId.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [requests, adminFilter, search]);

  const contractedRequests = requests.filter(
    (request) => request.status === "Contratto"
  );

  const estimatedRevenue = contractedRequests.reduce((total, request) => {
    const selected = packages.find(
      (item) => item.id === request.packageId
    );

    return total + (selected?.price ?? 0);
  }, 0);

  const pipelineRevenue = requests
    .filter(
      (request) =>
        request.status === "Nuova" ||
        request.status === "In valutazione" ||
        request.status === "Contattato"
    )
    .reduce((total, request) => {
      const selected = packages.find(
        (item) => item.id === request.packageId
      );

      return total + (selected?.price ?? 0);
    }, 0);

  const packageSales = packages.map((item) => ({
    ...item,
    sales: requests.filter(
      (request) =>
        request.packageId === item.id &&
        request.status === "Contratto"
    ).length,
  }));

  function showToast(message: string) {
    setAdminToast(message);
    setTimeout(() => {
      setAdminToast(null);
    }, 3500);
  }

  function goTo(section: string) {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function goToAdmin(
    tab: "overview" | "requests" | "packages" | "revenue"
  ) {
    setAdminTab(tab);
    setActiveSection("admin");

    setTimeout(() => {
      document.getElementById("admin")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }

  function toggleFeature(feature: string) {
    setSelectedFeatures((current) =>
      current.includes(feature)
        ? current.filter((item) => item !== feature)
        : [...current, feature]
    );
  }

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !requirements.trim()) {
      return;
    }

    const newRequest: RequestItem = {
      id: Date.now(),
      createdAt: new Date().toLocaleString("it-IT", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      activity: selectedActivity,
      features: selectedFeatures,
      requirements: requirements.trim(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      budget,
      packageId: selectedPackage,
      status: "Nuova",
    };

    setRequests((current) => [newRequest, ...current]);

    setRequirements("");
    setName("");
    setEmail("");
    setPhone("");
    setBudget("");

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  }

  function updateStatus(id: number, status: RequestStatus) {
    setRequests((current) =>
      current.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
    showToast("Stato richiesta aggiornato con successo");
  }

  function updateRequestPackage(id: number, packageId: PackageId) {
    setRequests((current) =>
      current.map((request) =>
        request.id === id ? { ...request, packageId } : request
      )
    );
    showToast("Pacchetto assegnato aggiornato");
  }

  function updatePackagePrice(id: PackageId, value: string) {
    const parsed = Number(value);
    if (Number.isNaN(parsed) || parsed < 0) return;

    setPackages((current) =>
      current.map((item) =>
        item.id === id ? { ...item, price: parsed } : item
      )
    );
  }

  function togglePackage(id: PackageId) {
    setPackages((current) =>
      current.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
    showToast("Disponibilità pacchetto aggiornata");
  }

  function resetDemoData() {
    if (confirm("Vuoi ripristinare i dati iniziali di esempio?")) {
      setRequests(initialRequests);
      setPackages(initialPackages);
      localStorage.removeItem("fda_requests");
      localStorage.removeItem("fda_packages");
      showToast("Dati ripristinati correttamente");
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f8fc] text-[#0b1b3a] selection:bg-blue-600 selection:text-white">
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        body {
          margin: 0;
          background: #f6f8fc;
        }
        ::selection {
          background: #2563eb;
          color: white;
        }
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="group flex items-center"
            aria-label="Torna alla home"
          >
            <Logo className="h-14 w-[180px]" />
          </button>

          <nav className="hidden items-center gap-7 lg:flex">
            {[
              ["home", "Home"],
              ["configuratore", "Configuratore"],
              ["vantaggi", "Soluzioni"],
              ["richiesta", "Richiedi"],
              ["admin", "Admin"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => goTo(id)}
                className={`text-sm font-semibold transition ${
                  activeSection === id
                    ? "text-blue-700"
                    : "text-slate-600 hover:text-blue-700"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => goTo("richiesta")}
            className="hidden items-center gap-2 rounded-xl bg-[#0b1b3a] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/10 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:flex"
          >
            Parliamone
            <ArrowRight />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative scroll-mt-20 overflow-hidden bg-[#071936]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(37,99,235,0.4),transparent_34%),radial-gradient(circle_at_10%_80%,rgba(14,165,233,0.15),transparent_30%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
              Software su misura
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Il gestionale che si adatta{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                al tuo lavoro.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Progettiamo applicazioni web moderne e personalizzate per
              estetiste, parrucchieri, studi professionali, negozi e
              piccole attività.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => goTo("configuratore")}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-blue-900/30 transition hover:-translate-y-1 hover:from-blue-500 hover:to-cyan-500"
              >
                Configura il tuo gestionale
                <ArrowRight />
              </button>

              <button
                type="button"
                onClick={() => goToAdmin("overview")}
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Apri area Admin
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300">
              {[
                "100% personalizzato",
                "Interfaccia semplice",
                "Dashboard amministrativa",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="text-cyan-400">
                    <Check />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[32px] bg-blue-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white p-3 shadow-2xl shadow-black/30">
              <div className="flex min-h-[300px] items-center justify-center overflow-hidden rounded-[23px] bg-slate-100 p-8">
                <Logo className="h-48 w-full max-w-[520px]" />
              </div>
              <div className="grid grid-cols-3 gap-3 p-3">
                {[
                  ["01", "Analisi"],
                  ["02", "Sviluppo"],
                  ["03", "Supporto"],
                ].map(([number, text]) => (
                  <div key={number} className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs font-black text-blue-600">
                      {number}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#0b1b3a]">
                      {text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 px-5 sm:grid-cols-4 lg:px-8">
          {[
            ["100%", "Su misura"],
            ["∞", "Possibilità"],
            ["24/7", "Online"],
            ["1", "Unico gestionale"],
          ].map(([value, label]) => (
            <div key={label} className="px-4 py-7 text-center sm:py-9">
              <div className="text-2xl font-black text-[#0b1b3a]">
                {value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONFIGURATORE */}
      <section
        id="configuratore"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <Sparkles />
          </div>

          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            Configuratore interattivo
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0b1b3a] sm:text-4xl">
            Costruiamo insieme il tuo software
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Scegli l'attività, le funzioni, il pacchetto che ti interessa
            e raccontaci liberamente tutto ciò che vuoi ottenere.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
            <div className="mb-5 text-xs font-black uppercase tracking-[0.16em] text-slate-400">
              Il tuo progetto
            </div>

            <div className="space-y-2">
              {[
                ["01", "La tua attività"],
                ["02", "Funzionalità"],
                ["03", "Pacchetto"],
                ["04", "Le tue richieste"],
              ].map(([number, title]) => (
                <div key={number} className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-xs font-bold text-blue-600">
                    STEP {number}
                  </div>
                  <div className="mt-1 font-bold text-[#0b1b3a]">
                    {title}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-[#071936] p-5 text-white">
              <div className="text-xs text-blue-300">CONFIGURAZIONE</div>
              <div className="mt-2 text-3xl font-black">
                {selectedFeatures.length}
              </div>
              <div className="text-sm text-slate-300">
                funzioni selezionate
              </div>
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="text-xs text-slate-400">Pacchetto</div>
                <div className="mt-1 text-sm font-bold">{selectedPackage}</div>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            {/* ATTIVITÀ */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-blue-600">
                  01 / Attività
                </div>
                <h3 className="mt-2 text-2xl font-black text-[#0b1b3a]">
                  Che tipo di attività gestisci?
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {activities.map((activity) => {
                  const active = selectedActivity === activity.name;
                  return (
                    <button
                      key={activity.name}
                      type="button"
                      onClick={() => setSelectedActivity(activity.name)}
                      className={`group relative rounded-2xl border p-5 text-left transition ${
                        active
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/10"
                          : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                      }`}
                    >
                      {active && (
                        <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                          <Check />
                        </span>
                      )}
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg transition ${
                          active
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-[#0b1b3a] group-hover:bg-blue-100 group-hover:text-blue-700"
                        }`}
                      >
                        {activity.emoji}
                      </div>
                      <div className="mt-4 font-black text-[#0b1b3a]">
                        {activity.name}
                      </div>
                      <div className="mt-1 text-sm leading-5 text-slate-500">
                        {activity.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FUNZIONI */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-blue-600">
                  02 / Funzionalità
                </div>
                <h3 className="mt-2 text-2xl font-black text-[#0b1b3a]">
                  Cosa deve fare il tuo gestionale?
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Puoi selezionare quante funzioni vuoi.
                </p>
              </div>

              <div className="space-y-7">
                {featureGroups.map((group) => (
                  <div key={group.title}>
                    <div className="mb-3 text-sm font-black text-slate-700">
                      {group.title}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {group.items.map((feature) => {
                        const checked = selectedFeatures.includes(feature);
                        return (
                          <button
                            key={feature}
                            type="button"
                            onClick={() => toggleFeature(feature)}
                            className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition ${
                              checked
                                ? "border-blue-500 bg-blue-50 text-blue-800"
                                : "border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50"
                            }`}
                          >
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                checked
                                  ? "border-blue-600 bg-blue-600 text-white"
                                  : "border-slate-300 bg-white"
                              }`}
                            >
                              {checked && <Check />}
                            </span>
                            {feature}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PACCHETTI */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-blue-600">
                  03 / Pacchetto
                </div>
                <h3 className="mt-2 text-2xl font-black text-[#0b1b3a]">
                  Quale soluzione ti interessa?
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  È un'indicazione iniziale. Il preventivo finale verrà confermato insieme.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {activePackages.map((item) => {
                  const active = selectedPackage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPackage(item.id)}
                      className={`group relative rounded-2xl border p-5 text-left transition ${
                        active
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/10"
                          : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                      }`}
                    >
                      {active && (
                        <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                          <Check />
                        </span>
                      )}
                      <div className="text-lg font-black text-[#0b1b3a]">
                        {item.id}
                      </div>
                      <div className="mt-1 text-sm text-slate-500">
                        {item.description}
                      </div>
                      <div className="mt-4 text-2xl font-black text-blue-600">
                        {item.price > 0 ? formatEuro(item.price) : "Su misura"}
                      </div>
                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                        {item.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2 text-xs font-semibold text-slate-600"
                          >
                            <span className="text-blue-600">
                              <Check />
                            </span>
                            {feat}
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RICHIESTA / CONTATTO */}
            <div
              id="richiesta"
              className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="mb-6">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-blue-600">
                  04 / Contatto e richieste
                </div>
                <h3 className="mt-2 text-2xl font-black text-[#0b1b3a]">
                  Raccontaci le tue esigenze
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Compila il modulo per inviarci la richiesta o fissare una consulenza.
                </p>
              </div>

              <form onSubmit={submitRequest} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Nome o Nome Attività *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0b1b3a] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                      placeholder="Es. Maria Rossi"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0b1b3a] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                      placeholder="email@esempio.it"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Telefono
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0b1b3a] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                      placeholder="+39 333 000 0000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Budget previsto
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0b1b3a] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                    >
                      <option value="">Seleziona budget</option>
                      <option value="Fino a 1.000 €">Fino a 1.000 €</option>
                      <option value="1.000 - 2.500 €">1.000 - 2.500 €</option>
                      <option value="2.500 - 5.000 €">2.500 - 5.000 €</option>
                      <option value="Oltre 5.000 €">Oltre 5.000 €</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Dettagli ed esigenze specifiche *
                  </label>
                  <textarea
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    rows={4}
                    className="mt-1 w-full rounded-xl border border-slate-200 p-4 text-sm font-semibold text-[#0b1b3a] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                    placeholder="Descrivi esigenze particolari, flussi di lavoro o integrazioni desiderate..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Invia richiesta di progetto
                </button>

                {showSuccess && (
                  <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm font-bold text-green-700">
                    Richiesta inviata con successo! Ti ricontatteremo presto.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* VANTAGGI */}
      <section
        id="vantaggi"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <Users />
          </div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            Perché sceglierci
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0b1b3a] sm:text-4xl">
            Soluzioni pensate per far crescere la tua attività
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Software su misura ottimizzati per la tua operatività quotidiana.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <Sparkles />,
              title: "100% Personalizzato",
              description:
                "Ogni funzione è progettata attorno ai tuoi reali flussi di lavoro, senza fronzoli.",
            },
            {
              icon: <Calendar />,
              title: "Efficienza e Controllo",
              description:
                "Gestisci appuntamenti, clienti, scorte e pagamenti da un'unica dashboard centralizzata.",
            },
            {
              icon: <BarChart />,
              title: "Scalabile e Sicuro",
              description:
                "Tecnologie web moderne e performanti per garantire affidabilità e protezione dei dati.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                {item.icon}
              </div>
              <div className="mt-5 text-xl font-black text-[#0b1b3a]">
                {item.title}
              </div>
              <div className="mt-2 text-sm leading-6 text-slate-500">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADMIN */}
      <section
        id="admin"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
              Pannello di controllo
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0b1b3a]">
              Area Amministrazione
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ["overview", "Panoramica", <BarChart />],
                ["requests", "Richieste", <FileText />],
                ["packages", "Pacchetti e Prezzi", <PackageIcon />],
                ["revenue", "Fatturato", <EuroIcon />],
              ] as const
            ).map(([tab, label, icon]) => (
              <button
                key={tab}
                type="button"
                onClick={() => setAdminTab(tab)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  adminTab === tab
                    ? "bg-[#0b1b3a] text-white shadow-md"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {icon}
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={resetDemoData}
              title="Ripristina dati iniziali"
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
            >
              Reset Demo
            </button>
          </div>
        </div>

        {/* Toast Notifica Admin */}
        {adminToast && (
          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700 shadow-sm">
            {adminToast}
          </div>
        )}

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {/* OVERVIEW TAB */}
          {adminTab === "overview" && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="text-xs font-bold text-slate-500">
                    Richieste Totali
                  </div>
                  <div className="mt-2 text-3xl font-black text-[#0b1b3a]">
                    {requests.length}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="text-xs font-bold text-slate-500">
                    Contratti Chiusi
                  </div>
                  <div className="mt-2 text-3xl font-black text-green-600">
                    {contractedRequests.length}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="text-xs font-bold text-slate-500">
                    Fatturato Acquisito
                  </div>
                  <div className="mt-2 text-3xl font-black text-blue-600">
                    {formatEuro(estimatedRevenue)}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="text-xs font-bold text-slate-500">
                    Pipeline in trattativa
                  </div>
                  <div className="mt-2 text-3xl font-black text-amber-600">
                    {formatEuro(pipelineRevenue)}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-black text-[#0b1b3a]">
                  Ultime richieste ricevute
                </h3>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-400">
                        <th className="pb-3 pr-4">Data</th>
                        <th className="pb-3 px-4">Cliente</th>
                        <th className="pb-3 px-4">Attività</th>
                        <th className="pb-3 px-4">Pacchetto</th>
                        <th className="pb-3 px-4">Stato</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-600">
                      {requests.slice(0, 5).map((r) => (
                        <tr key={r.id}>
                          <td className="py-3.5 pr-4 text-xs text-slate-400">
                            {r.createdAt}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-[#0b1b3a]">
                            {r.name}
                          </td>
                          <td className="py-3.5 px-4">{r.activity}</td>
                          <td className="py-3.5 px-4 font-semibold text-blue-600">
                            {r.packageId}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                                r.status === "Contratto"
                                  ? "bg-green-100 text-green-700"
                                  : r.status === "Nuova"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {r.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* REQUESTS TAB */}
          {adminTab === "requests" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      "Tutte",
                      "Nuova",
                      "In valutazione",
                      "Contattato",
                      "Contratto",
                      "Chiuso",
                    ] as const
                  ).map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setAdminFilter(filter)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        adminFilter === filter
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cerca per nome, email, attività..."
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0b1b3a] focus:border-blue-500 focus:outline-none sm:w-72"
                />
              </div>

              <div className="space-y-4">
                {filteredRequests.length === 0 ? (
                  <div className="py-12 text-center text-sm text-slate-400">
                    Nessuna richiesta trovata.
                  </div>
                ) : (
                  filteredRequests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-2xl border border-slate-200 p-5 transition hover:shadow-md"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="text-base font-black text-[#0b1b3a]">
                              {req.name}
                            </span>
                            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-600">
                              {req.activity}
                            </span>
                            <span className="text-xs text-slate-400">
                              {req.createdAt}
                            </span>
                          </div>

                          <div className="mt-1 text-sm text-slate-500">
                            Email:{" "}
                            <span className="font-semibold text-slate-700">
                              {req.email}
                            </span>{" "}
                            | Tel:{" "}
                            <span className="font-semibold text-slate-700">
                              {req.phone || "Non specificato"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <select
                            value={req.status}
                            onChange={(e) =>
                              updateStatus(
                                req.id,
                                e.target.value as RequestStatus
                              )
                            }
                            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#0b1b3a] focus:outline-none"
                          >
                            <option value="Nuova">Nuova</option>
                            <option value="In valutazione">
                              In valutazione
                            </option>
                            <option value="Contattato">Contattato</option>
                            <option value="Contratto">Contratto</option>
                            <option value="Chiuso">Chiuso</option>
                          </select>

                          <select
                            value={req.packageId}
                            onChange={(e) =>
                              updateRequestPackage(
                                req.id,
                                e.target.value as PackageId
                              )
                            }
                            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-blue-600 focus:outline-none"
                          >
                            <option value="Essenziale">Essenziale</option>
                            <option value="Professionale">
                              Professionale
                            </option>
                            <option value="Premium">Premium</option>
                            <option value="Su misura">Su misura</option>
                          </select>
                        </div>
                      </div>

                      <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                        <div className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Requisiti / Note:
                        </div>
                        {req.requirements}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {req.features.map((f) => (
                          <span
                            key={f}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* PACKAGES TAB */}
          {adminTab === "packages" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-[#0b1b3a]">
                  Gestione Pacchetti e Prezzi
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Modifica i prezzi o attiva/disattiva i pacchetti offerti. Le modifiche si riflettono in tempo reale.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="space-y-4 rounded-2xl border border-slate-200 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-black text-[#0b1b3a]">
                        {pkg.id}
                      </div>
                      <label className="relative inline-flex cursor-pointer items-center">
                        <input
                          type="checkbox"
                          checked={pkg.active}
                          onChange={() => togglePackage(pkg.id)}
                          className="peer sr-only"
                        />
                        <div className="peer h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-focus:outline-none"></div>
                      </label>
                    </div>

                    <p className="text-sm text-slate-500">{pkg.description}</p>

                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-400">
                        Prezzo (€)
                      </label>
                      <input
                        type="number"
                        value={pkg.price}
                        onChange={(e) =>
                          updatePackagePrice(pkg.id, e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-[#0b1b3a] focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REVENUE TAB */}
          {adminTab === "revenue" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-[#0b1b3a]">
                  Statistiche di Fatturato
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Analisi economica basata sui contratti chiusi e sulle vendite per pacchetto.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Fatturato Acquisito (Contratti)
                  </div>
                  <div className="mt-2 text-4xl font-black text-[#0b1b3a]">
                    {formatEuro(estimatedRevenue)}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Pipeline Potenziale
                  </div>
                  <div className="mt-2 text-4xl font-black text-[#0b1b3a]">
                    {formatEuro(pipelineRevenue)}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="mb-4 text-md font-bold text-[#0b1b3a]">
                  Vendite per Pacchetto
                </h4>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {packageSales.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl border border-slate-200 p-5"
                    >
                      <div className="font-bold text-[#0b1b3a]">{p.id}</div>
                      <div className="mt-2 flex items-baseline justify-between">
                        <span className="text-2xl font-black text-blue-600">
                          {p.sales}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                          contratti chiusi
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-[140px]" />
          </div>

          <div className="text-sm font-medium text-slate-500">
            © {new Date().getFullYear()} FDA Digital Solutions. Tutti i diritti riservati.
          </div>

          <div className="flex gap-6 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => goTo("home")}
              className="hover:text-blue-600"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => goTo("configuratore")}
              className="hover:text-blue-600"
            >
              Configuratore
            </button>
            <button
              type="button"
              onClick={() => goToAdmin("overview")}
              className="hover:text-blue-600"
            >
              Admin
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}