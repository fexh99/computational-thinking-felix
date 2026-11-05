console.log("test");

//const fs = require("fs"); --> jetzt arbeiten wir im brwoser

function mapRange(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

const BREITE_SVG = 720;
const HOEHE_SVG = 360;
const sliderBreite = document.querySelector("#breite");

function lonZuX(lon, breite) {
  return ((lon + 180) / 360) * breite;
}

function latZuY(lat, hoehe) {
  return ((90 - lat) / 180) * hoehe;
}

// const roh = fs.readFileSync("orte.json", "utf-8"); --> jetzt arbeiten wir im brwoser
// const orte = JSON.parse(roh); --> jetzt arbeiten wir im brwoser
// console.log("roh", roh); --> jetzt arbeiten wir im brwoser
const responseOrte = await fetch("orte.json"); //fetch bindet an die URL "orte.json" und holt die Datei / await brauchen wir weil fetch länger braucht als die const definieren
const orte = await responseOrte.json(); //.json() ist eine funktion die den Text in ein JSON-Objekt umwandelt / await brauchen wir weil .json() länger braucht als die const definieren
console.log(orte);

for (const ort of orte) {
  const x = lonZuX(ort.lon, BREITE_SVG);
  const y = latZuY(ort.lat, HOEHE_SVG);
  console.log(ort.name, "→ x:", x, "y:", y);
}

function zeichneKarte() {
  const breite = sliderBreite.value; //holt den Wert des Sliders
  const hoehe = breite / 2; //berechnet die Höhe der Karte

  // ---- ab hier neu ----

  // 1. Positionen für alle Orte vorab berechnen
  const punkte = orte.map((ort) => ({
    ...ort,
    x: lonZuX(ort.lon, breite),
    y: latZuY(ort.lat, hoehe),
  }));

  console.log(punkte);

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${breite}" height="${hoehe}">
    <rect width="${breite}" height="${hoehe}" fill="#515151ff" stroke="#222"/>`;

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
        Math.abs(andere.y - punkt.y) <= 10,
    );

    const textY = hatNachbarLinks ? punkt.y - 10 : punkt.y + 14;

    svg += `
    <circle cx="${punkt.x}" cy="${punkt.y}" r="4" fill="hsl(${colorHue}, 100%, 60%)"/>
    <text x="${punkt.x}" y="${textY}" text-anchor="middle" font-family="sans-serif" font-size="11" fill="hsl(${colorHue}, 100%, 75%)">${punkt.name}</text>`;
  }

  svg += `</svg>`;
  //fs.writeFileSync("karte.svg", svg); --> Browser kann keine Dateien schreiben, daher wird das SVG in der Konsole ausgegeben
  document.querySelector("#karte").innerHTML = svg; //fügt das SVG in das HTML-Dokument ein
}

sliderBreite.addEventListener("input", zeichneKarte); //fügt einen Event-Listener hinzu, der die Funktion zeichneKarte aufruft, wenn der Slider bewegt wird
zeichneKarte(); //ruft die Funktion zeichneKarte auf, um die Karte beim Laden der Seite zu zeichnen
