// karte.js – lädt Daten, liest Slider, zeichnet (Seiteneffekte)

import { lonZuX, latZuY, mapRange, ausschnittUm } from "./projektion.js";
import { orteImUmkreis, nachEntfernung } from "./entfernung.js";

// HTML-Elemente holen
const sliderBreite = document.querySelector("#sliderBreite");
const sliderZoom = document.querySelector("#sliderZoom");
const anzeigeZoom = document.querySelector("#anzeigeZoom");
const sliderUmkreis = document.querySelector("#sliderUmkreis");
const anzeigeUmkreis = document.querySelector("#anzeigeUmkreis");
const karte = document.querySelector("#karte");
const liste = document.querySelector("#liste");

// Daten laden (ersetzt fs.readFileSync + JSON.parse)
const responseOrte = await fetch("orte.json");
const orte = await responseOrte.json();

// Zentrum für Umkreis und Entfernung
const zentrum = orte.find((ort) => ort.name === "Schwäbisch Gmünd");

function zeichneKarte() {
  const breite = Number(sliderBreite.value);
  const hoehe = breite / 2;
  const radius = Number(sliderUmkreis.value);
  const zoom = 2 ** Number(sliderZoom.value); // NEU

  anzeigeUmkreis.textContent = `${radius} km`;
  anzeigeZoom.textContent = `${zoom.toFixed(1)}×`; // NEU

  const ausschnitt = ausschnittUm(zentrum, zoom); // NEU: Zoompunkt = Gmünd

  const sichtbar = orteImUmkreis(orte, zentrum, radius);

  const punkte = sichtbar.map((ort) => ({
    ...ort,
    x: lonZuX(ort.lon, breite, ausschnitt), // NEU: ausschnitt
    y: latZuY(ort.lat, hoehe, ausschnitt), // NEU: ausschnitt
  }));

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${breite}" height="${hoehe}">
    <rect width="${breite}" height="${hoehe}" fill="#515151ff" stroke="#222"/>`;

  // 3. Zeichnen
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
        Math.abs(andere.y - punkt.y) <= 10,
    );

    const textY = hatNachbarLinks ? punkt.y - 10 : punkt.y + 14;

    svg += `
    <circle cx="${punkt.x}" cy="${punkt.y}" r="4" fill="hsl(${colorHue}, 100%, 60%)"/>
    <text x="${punkt.x}" y="${textY}" text-anchor="middle" font-family="sans-serif" font-size="11" fill="hsl(${colorHue}, 100%, 75%)">${punkt.name}</text>`;
  }

  svg += `</svg>`;
  karte.innerHTML = svg; // ersetzt fs.writeFileSync("karte.svg", svg)

  // 4. Liste nach Entfernung (Aufgabe 2)
  const sortiert = nachEntfernung(sichtbar, zentrum);
  liste.innerHTML = sortiert
    .map((ort) => `<li>${ort.name} – ${ort.km.toFixed(1)} km</li>`)
    .join("");
}

sliderBreite.addEventListener("input", zeichneKarte);
sliderZoom.addEventListener("input", zeichneKarte);
sliderUmkreis.addEventListener("input", zeichneKarte);
zeichneKarte();
