import type { BusinessType, FeatureId } from "./types";

export const businessTypes: {
  id: BusinessType;
  label: string;
  description: string;
}[] = [
  {
    id: "estetista",
    label: "Estetista / Centro estetico",
    description: "Agenda trattamenti, schede clienti e promemoria automatici.",
  },
  {
    id: "parrucchiere",
    label: "Parrucchiere / Barber shop",
    description: "Prenotazioni online, gestione operatori e storico servizi.",
  },
  {
    id: "ristorante",
    label: "Ristorante / Bar",
    description: "Tavoli, ordini, incassi e analisi delle performance.",
  },
  {
    id: "studio-medico",
    label: "Studio medico / Ambulatorio",
    description: "Agenda visite, cartelle pazienti e fatturazione.",
  },
  {
    id: "palestra",
    label: "Palestra / Centro fitness",
    description: "Iscrizioni, abbonamenti, presenze e pagamenti ricorrenti.",
  },
  {
    id: "altro",
    label: "Altra attività",
    description: "Soluzione personalizzata in base alle tue esigenze.",
  },
];

export const features: {
  id: FeatureId;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    id: "prenotazioni",
    label: "Prenotazioni",
    description: "Agenda online, promemoria SMS/email e gestione slot.",
    icon: "📅",
  },
  {
    id: "crm",
    label: "CRM Clienti",
    description: "Schede clienti, storico interazioni e segmentazione.",
    icon: "👥",
  },
  {
    id: "finanze",
    label: "Finanze",
    description: "Fatturazione, incassi, spese e report economici.",
    icon: "💰",
  },
  {
    id: "magazzino",
    label: "Magazzino",
    description: "Giacenze, movimenti e alert scorte minime.",
    icon: "📦",
  },
  {
    id: "reportistica",
    label: "Reportistica",
    description: "Dashboard e KPI per decisioni basate sui dati.",
    icon: "📊",
  },
  {
    id: "notifiche",
    label: "Notifiche automatiche",
    description: "Promemoria appuntamenti, follow-up e campagne.",
    icon: "🔔",
  },
];

export const services = [
  {
    title: "Prenotazioni intelligenti",
    description:
      "Agenda digitale su misura: slot, operatori, conferme automatiche e zero overbooking.",
    icon: "📅",
  },
  {
    title: "CRM su misura",
    description:
      "Tutte le informazioni sui clienti in un unico posto: storico, preferenze e comunicazioni.",
    icon: "👥",
  },
  {
    title: "Gestione finanziaria",
    description:
      "Incassi, fatture, spese e report chiari per tenere sotto controllo la tua attività.",
    icon: "💰",
  },
];

export function getBusinessTypeLabel(id: BusinessType): string {
  return businessTypes.find((b) => b.id === id)?.label ?? id;
}

export function getFeatureLabels(ids: FeatureId[]): string[] {
  return ids.map(
    (id) => features.find((f) => f.id === id)?.label ?? id,
  );
}
