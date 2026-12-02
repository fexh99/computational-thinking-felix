<script setup>
import { lonZuX, latZuX, zoomeAus } from './lib/projektion.js';
import { orteImUmkreis, nachEntfernung } from "./lib/entfernung.js";
const breite = ref(750);
const hoehe = computed(() => breite.value / 2);
</script>

<template>
  <div>
    <h1>KARTENANSICHT</h1>
    <label>
      breite
      <input class="slider" type="range" id="sliderBreite" min="200" max="1400" value="750" />
      <!-- type gibt die art des inputs an (zb slider hier)-->
    </label>

    <label>
      Zoom
      <input type="range" id="sliderZoom" min="0" max="7" step="0.1" value="0" />
    </label>
    <span id="anzeigeZoom">1.0×</span>

    <label>Umkreis
      <input type="range" id="sliderUmkreis" min="0" max="20000" step="100" value="6000" />
    </label>
    <span id="anzeigeUmkreis">6000 km</span>
  </div>
    <svg xmlns="http://www.w3.org/2000/svg" :width="breite" :height="hoehe" id="svg">
      <rect :width="breite" :height="hoehe" fill="#777777" stroke="#000000" />
    </svg>
  <div>
    <div id="karte"></div>
    <ol id="liste"></ol>
    <script type="module" src="karte.js"></script>
  </div>
</template>
