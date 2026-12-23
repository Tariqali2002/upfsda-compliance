import type { Medicine, StoreInfo } from "./types";

export const STORE_INFO: StoreInfo = {
  name: "Shri Balaji Medical Store",
  tagline: "Authorized Retail Chemist & Druggist",
  proprietor: "Rajesh Kumar Verma",
  address:
    "Shop No. 14, Ground Floor, Aminabad Road, Near Hanuman Mandir, Lucknow, Uttar Pradesh – 226018",
  phone: "+91 98390 12345",
  circularRef: "FSDA/OC/2026-27/3208",
  dlForm20: "UP/LKO/20/2024/008412",
  dlForm20ValidTill: "31 Dec 2029",
  dlForm21: "UP/LKO/21/2024/008413",
  dlForm21ValidTill: "31 Dec 2029",
  pharmacist: {
    name: "Dr. Rajesh Kumar Verma (B.Pharm)",
    uppcRegNo: "UPPC-104829",
    photoSrc: "/pharmacist.jpg",
  },
};

export const QUICK_CATEGORIES = [
  "All",
  "Fever",
  "Gas",
  "Allergy",
  "Diabetes",
  "BP",
  "Antibiotic",
] as const;

export const FORM_CATEGORIES = [
  "Fever",
  "Gas",
  "Allergy",
  "Diabetes",
  "BP",
  "Antibiotic",
  "Supplement",
  "Heart",
  "ORS",
] as const;

export const INITIAL_MEDICINES: Medicine[] = [
  { id: "1", brandName: "Dolo-650", genericSalt: "Paracetamol 650mg", packSize: "15 Tabs", category: "Fever", status: "In Stock" },
  { id: "2", brandName: "Augmentin 625 Duo", genericSalt: "Amoxycillin 500mg + Clavulanic Acid 125mg", packSize: "10 Tabs", category: "Antibiotic", status: "In Stock" },
  { id: "3", brandName: "Pan-40", genericSalt: "Pantoprazole 40mg", packSize: "15 Tabs", category: "Gas", status: "In Stock" },
  { id: "4", brandName: "Azithral 500", genericSalt: "Azithromycin 500mg", packSize: "5 Tabs", category: "Antibiotic", status: "Limited" },
  { id: "5", brandName: "Glycomet-GP 2", genericSalt: "Glimepiride 2mg + Metformin 500mg", packSize: "15 Tabs", category: "Diabetes", status: "In Stock" },
  { id: "6", brandName: "Telma 40", genericSalt: "Telmisartan 40mg", packSize: "30 Tabs", category: "BP", status: "In Stock" },
  { id: "7", brandName: "Montair-LC", genericSalt: "Montelukast 10mg + Levocetirizine 5mg", packSize: "10 Tabs", category: "Allergy", status: "In Stock" },
  { id: "8", brandName: "Shelcal 500", genericSalt: "Calcium Carbonate 500mg + Vitamin D3", packSize: "15 Tabs", category: "Supplement", status: "Limited" },
  { id: "9", brandName: "Ecosprin 75", genericSalt: "Aspirin 75mg", packSize: "14 Tabs", category: "Heart", status: "In Stock" },
  { id: "10", brandName: "Combiflam", genericSalt: "Ibuprofen 400mg + Paracetamol 325mg", packSize: "20 Tabs", category: "Fever", status: "In Stock" },
  { id: "11", brandName: "Electral Powder", genericSalt: "Oral Rehydration Salts (WHO Formula)", packSize: "21.8g", category: "ORS", status: "In Stock" },
  { id: "12", brandName: "Allegra 120", genericSalt: "Fexofenadine 120mg", packSize: "10 Tabs", category: "Allergy", status: "Limited" },
];

export const STORAGE_KEY_MEDS = "upfsda_meds_v3";
export const STORAGE_KEY_DATE = "upfsda_last_updated_v3";

export function loadStoredState(): { medicines: Medicine[]; lastUpdated: string } {
  const fallbackDate = new Date().toISOString();
  if (typeof window === "undefined") {
    return { medicines: INITIAL_MEDICINES, lastUpdated: fallbackDate };
  }
  try {
    const rawMeds = localStorage.getItem(STORAGE_KEY_MEDS);
    const rawDate = localStorage.getItem(STORAGE_KEY_DATE);
    const parsedMeds = rawMeds ? (JSON.parse(rawMeds) as Medicine[]) : INITIAL_MEDICINES;
    return {
      medicines: Array.isArray(parsedMeds) && parsedMeds.length > 0 ? parsedMeds : INITIAL_MEDICINES,
      lastUpdated: rawDate || fallbackDate,
    };
  } catch {
    return { medicines: INITIAL_MEDICINES, lastUpdated: fallbackDate };
  }
}

export function persistMedicines(medicines: Medicine[]): string {
  const nowIso = new Date().toISOString();
  if (typeof window === "undefined") return nowIso;
  try {
    localStorage.setItem(STORAGE_KEY_MEDS, JSON.stringify(medicines));
    localStorage.setItem(STORAGE_KEY_DATE, nowIso);
  } catch {
    // Ignore storage quota errors
  }
  return nowIso;
}

export function formatDateIN(isoDate: string): string {
  if (!isoDate) return "Synced";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Synced";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const STORAGE_EVENT = "upfsda_storage_sync";

export function subscribeStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY_MEDS || e.key === STORAGE_KEY_DATE) {
      callback();
    }
  };
  const onCustom = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, onCustom);
  };
}

const SERVER_SNAPSHOT: Readonly<{ medicines: Medicine[]; lastUpdated: string }> = Object.freeze({
  medicines: INITIAL_MEDICINES,
  lastUpdated: "",
});

export function getServerStorageSnapshot() {
  return SERVER_SNAPSHOT;
}

let cachedRaw = "";
let cachedSnapshot: { medicines: Medicine[]; lastUpdated: string } = SERVER_SNAPSHOT;

export function getStorageSnapshot() {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  try {
    const rawMeds = localStorage.getItem(STORAGE_KEY_MEDS) || "";
    const rawDate = localStorage.getItem(STORAGE_KEY_DATE) || "";
    const composite = `${rawMeds}::${rawDate}`;
    if (composite === cachedRaw) return cachedSnapshot;
    cachedRaw = composite;
    const parsed = rawMeds ? (JSON.parse(rawMeds) as Medicine[]) : INITIAL_MEDICINES;
    cachedSnapshot = {
      medicines: Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MEDICINES,
      lastUpdated: rawDate,
    };
  } catch {
    cachedSnapshot = SERVER_SNAPSHOT;
  }
  return cachedSnapshot;
}

export function notifyStorageUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }
}