import { getWeatherData } from "./weatherData";
import { domElements } from "./DOMStuff";
import { displayForecast } from "./DOMStuff";

export async function startWeatherSearch() {
  const weatherData = await getWeatherData(domElements.location.value);
  domElements.location.value = "";
  return weatherData;
}

export async function searchWeatherAndDisplay(e) {
  try {
    e.preventDefault();
    const fifteenDayForecast = await startWeatherSearch();
    displayForecast(fifteenDayForecast);
  } catch (error) {
    return console.log(error);
  }
}
