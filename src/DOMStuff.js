import { startWeatherSearch } from "./weatherSearch";

function initDOMStuff() {
  bindEvents();
}

// Cache DOM
const domElements = {};
domElements.form = document.querySelector("#form");
domElements.location = domElements.form.querySelector("#location");

// Bind Events

function bindEvents() {
  domElements.form.addEventListener("submit", startWeatherSearch);
}

// class DOMStuff {
//   constructor() {
//     this.init();
//   }
//   init() {
//     this.cacheDom();
//     this.bindEvents();
//   }
//   cacheDom() {
//     this.form = document.querySelector("#form");
//     this.location = this.form.querySelector("#location");
//   }
//   bindEvents() {
//     this.form.addEventListener("submit", startWeatherSearch.bind(this));
//   }
// }

export { initDOMStuff, domElements };
