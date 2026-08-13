export type BusinessType =
  | "estetista"
  | "parrucchiere"
  | "ristorante"
  | "studio-medico"
  | "palestra"
  | "altro";

export type FeatureId =
  | "prenotazioni"
  | "crm"
  | "finanze"
  | "magazzino"
  | "reportistica"
  | "notifiche";

export interface ClientRequest {
  id: string;
  createdAt: string;
  businessType: BusinessType;
  businessTypeLabel: string;
  features: FeatureId[];
  featureLabels: string[];
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  notes?: string;
}

export interface ClientRequestInput {
  businessType: BusinessType;
  features: FeatureId[];
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  notes?: string;
}
