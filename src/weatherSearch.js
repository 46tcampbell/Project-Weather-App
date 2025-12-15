import { getWeatherData } from "./weatherData";
import { domElements } from "./DOMStuff";

function startWeatherSearch(e) {
  e.preventDefault();
  getWeatherData(domElements.location.value);
}

export { startWeatherSearch };
