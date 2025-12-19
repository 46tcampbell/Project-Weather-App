import {
  getWeatherData,
  makeURL,
  isCelsius,
  toggleIsCelsius,
} from "./weatherData";
import { domElements } from "./DOMStuff";
import { displayForecast } from "./DOMStuff";

export let searchLocation;

export function setSearchLocation(location) {
  searchLocation = location;
  console.log(searchLocation);
}

export async function startWeatherSearch() {
  if (domElements.location.value) {
    setSearchLocation(domElements.location.value);
  }
  console.log(searchLocation);
  console.log(typeof searchLocation);
  const url = makeURL(searchLocation, isCelsius);
  console.log(url);
  const weatherData = await getWeatherData(url);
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

export async function toggleWeatherUnits() {
  try {
    toggleIsCelsius();
    const fifteenDayForecast = await startWeatherSearch();
    displayForecast(fifteenDayForecast);
  } catch (error) {
    return console.log(error);
  }
}
