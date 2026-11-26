// entfernung.js – reine Rechenfunktionen, keine Seiteneffekte

const ERDRADIUS_KM = 6371;

// Luftlinie zwischen zwei Orten in km (Haversine-Formel)
export function entfernung(a, b) {
  const rad = (grad) => (grad * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * ERDRADIUS_KM * Math.asin(Math.sqrt(h));
}

// Aufgabe 1: nur Orte, die höchstens radiusKm vom Zentrum entfernt sind
export function orteImUmkreis(orte, zentrum, radiusKm) {
  return orte.filter((ort) => entfernung(zentrum, ort) <= radiusKm);
}

// Aufgabe 2: jedem Ort das Feld km geben und nach Entfernung sortieren
export function nachEntfernung(orte, zentrum) {
  return orte
    .map((ort) => ({ ...ort, km: entfernung(zentrum, ort) }))
    .sort((a, b) => a.km - b.km);
}
