// Cœur déterministe du nouveau système de réservation (sans IA).
// Géocodage + itinéraire + tarification officielle, côté serveur uniquement.
import { geocodeGoogle, routeGoogle } from "@/lib/google.server";
import { detaillerPrix, type DetailPrix } from "@/lib/tarif";

export type ResolvedPlace = { label: string; lat: number; lng: number };

export type RideQuote = {
  depart: ResolvedPlace;
  arrivee: ResolvedPlace;
  distanceKm: number;
  dureeS: number;
  pickupIso: string;
  prix: DetailPrix;
  vehicule: "berline";
};

export async function resolvePlace(
  input: string,
  coords?: { lat: number; lng: number } | null,
): Promise<ResolvedPlace | null> {
  const label = (input ?? "").trim();
  if (coords && Number.isFinite(coords.lat) && Number.isFinite(coords.lng)) {
    return { label: label || `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`, lat: coords.lat, lng: coords.lng };
  }
  if (label.length < 3) return null;
  const g = await geocodeGoogle(label);
  if (!g) return null;
  return { label: g.label, lat: g.lat, lng: g.lng };
}

/** Flotte : BMW iX1 / Audi Q6 e-tron uniquement (plus de van). 4 passagers et 4 bagages max. */
export const MAX_PASSAGERS = 4;
export const MAX_BAGAGES = 4;

export function pickVehicle(_passagers: number, _bagages: number): "berline" {
  return "berline";
}

export async function computeQuote(args: {
  depart: string;
  departCoord?: { lat: number; lng: number } | null;
  arrivee: string;
  arriveeCoord?: { lat: number; lng: number } | null;
  pickupIso: string;
  passagers: number;
  bagages: number;
}): Promise<RideQuote> {
  const [from, to] = await Promise.all([
    resolvePlace(args.depart, args.departCoord),
    resolvePlace(args.arrivee, args.arriveeCoord),
  ]);
  if (args.passagers > MAX_PASSAGERS || args.bagages > MAX_BAGAGES) throw new Error("CAPACITY_EXCEEDED");
  if (!from) throw new Error("DEPART_UNRESOLVED");
  if (!to) throw new Error("ARRIVEE_UNRESOLVED");

  const route = await routeGoogle({ lat: from.lat, lng: from.lng }, { lat: to.lat, lng: to.lng }, args.pickupIso);
  if (!route || !(route.distanceKm > 0)) throw new Error("ROUTE_FAILED");

  const dureeMin = Math.max(Math.round(route.dureeS / 60), 1);
  const prix = detaillerPrix(route.distanceKm, args.pickupIso, dureeMin);

  return {
    depart: from,
    arrivee: to,
    distanceKm: Number(route.distanceKm.toFixed(1)),
    dureeS: route.dureeS,
    pickupIso: args.pickupIso,
    prix,
    vehicule: pickVehicle(args.passagers, args.bagages),
  };
}
