import { searchWeatherAndDisplay, toggleWeatherUnits } from "./weatherSearch";
import { format, parseISO } from "date-fns";
import { searchDisplay } from "./weatherData";

export function initDOMStuff() {
  bindEvents();
}

// Cache DOM
export const domElements = {};
domElements.form = document.querySelector("#form");
domElements.location = domElements.form.querySelector("#location");
domElements.container = document.querySelector("#container");
domElements.celsiusButton = document.querySelector("#celsius-button");
domElements.searchDisplay = document.querySelector("#search-display");

// Bind Events

function bindEvents() {
  domElements.form.addEventListener("submit", searchWeatherAndDisplay);
  domElements.celsiusButton.addEventListener("click", toggleWeatherUnits);
}

export async function displayForecast(forecasts) {
  domElements.container.textContent = "";
  const fragment = document.createDocumentFragment();

  for (const forecast of forecasts) {
    // create new DOM elements and assign weather data
    const singleDayWeatherDataDiv = document.createElement("div");
    singleDayWeatherDataDiv.classList.add("single-day-weather-data-div");
    updateBackgroundColorWithWeatherIcon(
      singleDayWeatherDataDiv,
      `${forecast.icon}`,
    );
    const dayOfTheWeek = document.createElement("h3");
    dayOfTheWeek.classList.add("day-of-the-week");
    // using parseISO for timezone mismatch, I don't fully grasp so Google if needed.
    const parsedDay = parseISO(forecast.datetime);
    dayOfTheWeek.textContent = `${format(parsedDay, "EEEE")} the ${format(parsedDay, "do")}`;
    const weatherIcon = document.createElement("img");
    const weatherIconSource = await import(`./images/${forecast.icon}.svg`);
    weatherIcon.src = weatherIconSource.default;
    weatherIcon.classList.add("weather-icon");
    const maxTemptDiv = document.createElement("div");
    maxTemptDiv.classList.add("max-temp-div");
    const maxTemp = document.createElement("h4");
    maxTemp.textContent = `Max: ${forecast.tempmax}°`;
    const maxFeelsLike = document.createElement("p");
    maxFeelsLike.textContent = `${forecast.feelslikemax}°`;
    const minTemptDiv = document.createElement("div");
    minTemptDiv.classList.add("min-temp-div");
    const minTemp = document.createElement("h4");
    minTemp.textContent = `Min: ${forecast.tempmin}°`;
    const minFeelsLike = document.createElement("p");
    minFeelsLike.textContent = ` ${forecast.feelslikemin}°`;
    const conditions = document.createElement("h4");
    conditions.textContent = `${forecast.conditions}`;
    conditions.classList.add("conditions");
    const precipitationChance = document.createElement("h4");
    precipitationChance.textContent = `Precipitation Chance: ${forecast.precipprob}%`;
    precipitationChance.classList.add("precipitation-chance");
    domElements.searchDisplay.textContent = `Displaying weather for ${searchDisplay}`;
    // append inside card elements to respective divs
    maxTemptDiv.appendChild(maxTemp);
    maxTemptDiv.appendChild(maxFeelsLike);
    minTemptDiv.appendChild(minTemp);
    minTemptDiv.appendChild(minFeelsLike);

    // append elements to card div
    singleDayWeatherDataDiv.appendChild(dayOfTheWeek);
    singleDayWeatherDataDiv.appendChild(weatherIcon);
    singleDayWeatherDataDiv.appendChild(maxTemptDiv);
    singleDayWeatherDataDiv.appendChild(minTemptDiv);
    singleDayWeatherDataDiv.appendChild(conditions);
    singleDayWeatherDataDiv.appendChild(precipitationChance);
    fragment.appendChild(singleDayWeatherDataDiv);
  }
  domElements.container.appendChild(fragment);
  domElements.celsiusButton.classList.remove("hidden");
}

export function toggleCelsiusButtonText() {
  domElements.celsiusButton.textContent =
    domElements.celsiusButton.textContent === "Display in Celsius"
      ? "Display in Fahrenheit"
      : "Display in Celsius";
}

function updateBackgroundColorWithWeatherIcon(DOMElement, icon) {
  // Remove previous color classes and add the new one
  DOMElement.classList.remove(
    "clear-day",
    "clear-night",
    "cloudy",
    "partly-cloudy-day",
    "partly-cloudy-night",
    "fog",
    "rain",
    "snow",
    "wind",
  );

  if (icon === "clear-day") {
    DOMElement.classList.add("clear-day");
  } else if (icon === "clear-night") {
    DOMElement.classList.add("clear-night");
  } else if (icon === "cloudy") {
    DOMElement.classList.add("cloudy");
  } else if (icon === "partly-cloudy-day") {
    DOMElement.classList.add("partly-cloudy-day");
  } else if (icon === "partly-cloudy-night") {
    DOMElement.classList.add("partly-cloudy-night");
  } else if (icon === "fog") {
    DOMElement.classList.add("fog");
  } else if (icon === "rain") {
    DOMElement.classList.add("rain");
  } else if (icon === "snow") {
    DOMElement.classList.add("snow");
  } else if (icon === "wind") {
    DOMElement.classList.add("wind");
  }
}
