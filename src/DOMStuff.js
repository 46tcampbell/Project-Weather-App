import { searchWeatherAndDisplay } from "./weatherSearch";
import { format, parseISO } from "date-fns";

export function initDOMStuff() {
  bindEvents();
}

// Cache DOM
export const domElements = {};
domElements.form = document.querySelector("#form");
domElements.location = domElements.form.querySelector("#location");
domElements.container = document.querySelector("#container");

// Bind Events

function bindEvents() {
  domElements.form.addEventListener("submit", searchWeatherAndDisplay);
}

export async function displayForecast(forecasts) {
  domElements.container.textContent = "";
  const fragment = document.createDocumentFragment();
  for (const forecast of forecasts) {
    // create new DOM elements and assign weather data
    const singleDayWeatherDataDiv = document.createElement("div");
    singleDayWeatherDataDiv.classList.add("single-day-weather-data-div");
    const dayOfTheWeek = document.createElement("h2");
    // using parseISO for timezone mismatch, I don't fully grasp so Google if needed.
    const parsedDay = parseISO(forecast.datetime);
    dayOfTheWeek.textContent = `${format(parsedDay, "EEEE")}`;
    const weatherIcon = document.createElement("img");
    const weatherIconSource = await import(`./images/${forecast.icon}.svg`);
    weatherIcon.src = weatherIconSource.default;
    const maxTemp = document.createElement("h4");
    maxTemp.textContent = `Max Temp: ${forecast.tempmax}`;
    const maxFeelsLike = document.createElement("p");
    maxFeelsLike.textContent = `Max Feels Like: ${forecast.feelslikemax}`;
    const minTemp = document.createElement("h4");
    minTemp.textContent = `Min Temp: ${forecast.tempmin}`;
    const minFeelsLike = document.createElement("p");
    minFeelsLike.textContent = `Min Feels Like: ${forecast.feelslikemin}`;
    const conditions = document.createElement("h4");
    conditions.textContent = `Conditions: ${forecast.conditions}`;
    const precipitationChance = document.createElement("h4");
    precipitationChance.textContent = `Precipitation Chance: ${forecast.precipprob}`;

    // append elements to new div
    singleDayWeatherDataDiv.appendChild(dayOfTheWeek);
    singleDayWeatherDataDiv.appendChild(weatherIcon);
    singleDayWeatherDataDiv.appendChild(maxTemp);
    singleDayWeatherDataDiv.appendChild(maxFeelsLike);
    singleDayWeatherDataDiv.appendChild(minTemp);
    singleDayWeatherDataDiv.appendChild(minFeelsLike);
    singleDayWeatherDataDiv.appendChild(conditions);
    singleDayWeatherDataDiv.appendChild(precipitationChance);
    fragment.appendChild(singleDayWeatherDataDiv);
  }
  domElements.container.appendChild(fragment);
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
