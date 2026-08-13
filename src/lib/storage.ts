import { promises as fs } from "fs";
import path from "path";
import type { ClientRequest, ClientRequestInput } from "./types";
import { getBusinessTypeLabel, getFeatureLabels } from "./data";

const DATA_DIR = path.join(process.cwd(), "data");
const REQUESTS_FILE = path.join(DATA_DIR, "requests.json");

async function ensureDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(REQUESTS_FILE);
  } catch {
    await fs.writeFile(REQUESTS_FILE, "[]", "utf-8");
  }
}

async function readRequests(): Promise<ClientRequest[]> {
  await ensureDataFile();
  const raw = await fs.readFile(REQUESTS_FILE, "utf-8");
  return JSON.parse(raw) as ClientRequest[];
}

async function writeRequests(requests: ClientRequest[]): Promise<void> {
  await ensureDataFile();
  await fs.writeFile(REQUESTS_FILE, JSON.stringify(requests, null, 2), "utf-8");
}

export async function getAllRequests(): Promise<ClientRequest[]> {
  const requests = await readRequests();
  return requests.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function createRequest(
  input: ClientRequestInput,
): Promise<ClientRequest> {
  const requests = await readRequests();
  const request: ClientRequest = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    businessType: input.businessType,
    businessTypeLabel: getBusinessTypeLabel(input.businessType),
    features: input.features,
    featureLabels: getFeatureLabels(input.features),
    contactName: input.contactName,
    contactEmail: input.contactEmail,
    contactPhone: input.contactPhone,
    notes: input.notes,
  };
  requests.push(request);
  await writeRequests(requests);
  return request;
}
