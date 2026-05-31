import { Vehicle } from "../types/vehicle";

const API_URL = process.env.API_URL;

function sanitise(raw: unknown): Vehicle | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const parseNumber = (value: unknown): number =>
    typeof value === "number" ? value : Number(value);

  const parseString = (value: unknown): string =>
    typeof value === "string" ? value.trim() : "";

  const id = parseNumber(r.id);
  const make = parseString(r.make);
  const model = parseString(r.model);
  const year = parseNumber(r.year);

  if (!isFinite(id) || !make || !model || !isFinite(year)) return null;

  return {
    id,
    make,
    model,
    year,
    colour: parseString(r.colour) || null,
    location_id: parseNumber(r.location_id),
    location_description: parseString(r.location_description) || null,
  };
}


function safeParseJSON(text: string): unknown {
  const trimmed = text.trim().replace(/^,+/, ""); 
  return JSON.parse(trimmed);
}


function extractArray(parsed: unknown): unknown[] {
  if (Array.isArray(parsed)) return parsed;
  
  if (typeof parsed === 'object' && parsed !== null && 'data' in parsed) {
    const data = (parsed as Record<string, unknown>).data;
    if (Array.isArray(data)) return data;
  }
  
  return [];
}

export async function fetchVehicles(): Promise<Vehicle[]> {
  try {
    if (!API_URL) throw new Error("API_URL not configured");

    const res = await fetch(API_URL, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const text = await res.text();
    const parsed = safeParseJSON(text);
    const raw = extractArray(parsed);
    const vehicles = raw.map(sanitise).filter((v): v is Vehicle => v !== null);

    if (vehicles.length === 0) throw new Error("Empty payload");
    return vehicles;

  } catch (err) {
    console.warn("[vehicles] API unavailable, using fallback data:", err);
    throw new Error("Failed to fetch vehicles");
  }
}
