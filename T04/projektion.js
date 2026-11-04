const fs = require("fs");

function mapRange(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

const BREITE_SVG = 720;
const HOEHE_SVG = 360;

function lonZuX(lon, breite) {
  return ((lon + 180) / 360) * breite;
}

function latZuY(lat, hoehe) {
  return ((90 - lat) / 180) * hoehe;
}

const roh = fs.readFileSync("orte.json", "utf-8");
const orte = JSON.parse(roh);
console.log("roh", roh);

for (const ort of orte) {
  const x = lonZuX(ort.lon, BREITE_SVG);
  const y = latZuY(ort.lat, HOEHE_SVG);
  console.log(ort.name, "→ x:", x, "y:", y);
}

// ---- ab hier neu ----

// 1. Positionen für alle Orte vorab berechnen
const punkte = orte.map((ort) => ({
  ...ort,
  x: lonZuX(ort.lon, BREITE_SVG),
  y: latZuY(ort.lat, HOEHE_SVG),
}));

let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${BREITE_SVG}" height="${HOEHE_SVG}">
  <rect width="${BREITE_SVG}" height="${HOEHE_SVG}" fill="#515151ff" stroke="#222"/>`;

// 2. Zeichnen
for (const punkt of punkte) {
  let colorHue;
  if (punkt.lat > 0) {
    colorHue = mapRange(punkt.lat, 90, 0, 200, 360);
  } else {
    colorHue = mapRange(punkt.lat, 0, -90, 360, 200);
  }

  const hatNachbarLinks = punkte.some(
    (andere) =>
      andere !== punkt &&
      andere.x < punkt.x &&
      Math.abs(andere.y - punkt.y) <= 10
  );

  const textY = hatNachbarLinks ? punkt.y - 10 : punkt.y + 14;

  svg += `
  <circle cx="${punkt.x}" cy="${punkt.y}" r="4" fill="hsl(${colorHue}, 100%, 60%)"/>
  <text x="${punkt.x}" y="${textY}" text-anchor="middle" font-family="sans-serif" font-size="11" fill="hsl(${colorHue}, 100%, 75%)">${punkt.name}</text>`;
}

svg += `</svg>`;
fs.writeFileSync("karte.svg", svg);
