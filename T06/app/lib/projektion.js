// Ganze Welt als Standard-Ausschnitt
export const WELT = { lonMin: -180, lonMax: 180, latMin: -90, latMax: 90 };

// Längengrad → x-Position innerhalb des Ausschnitts
export function lonZuX(lon, breite, ausschnitt = WELT) {
  return ((lon - ausschnitt.lonMin) / (ausschnitt.lonMax - ausschnitt.lonMin)) * breite;
}

// Breitengrad → y-Position innerhalb des Ausschnitts (Norden oben)
export function latZuY(lat, hoehe, ausschnitt = WELT) {
  return ((ausschnitt.latMax - lat) / (ausschnitt.latMax - ausschnitt.latMin)) * hoehe;
}

// Ausschnitt um ein Zentrum berechnen: je größer der Zoom, desto kleiner der Bereich
export function ausschnittUm(zentrum, zoom) {
  const lonSpanne = 360 / zoom;
  const latSpanne = 180 / zoom;

  // klemmen: Ausschnitt darf nicht über den Weltrand hinausragen
  const lonMin = klemmen(zentrum.lon - lonSpanne / 2, -180, 180 - lonSpanne);
  const latMin = klemmen(zentrum.lat - latSpanne / 2, -90, 90 - latSpanne);

  return {
    lonMin,
    lonMax: lonMin + lonSpanne,
    latMin,
    latMax: latMin + latSpanne,
  };
}

// Hilfsfunktion: Wert auf einen Bereich begrenzen (nicht exportiert)
function klemmen(wert, min, max) {
  return Math.min(Math.max(wert, min), max);
}

// Wert von einem Bereich in einen anderen umrechnen (z. B. Breitengrad → Farbton)
export function mapRange(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
