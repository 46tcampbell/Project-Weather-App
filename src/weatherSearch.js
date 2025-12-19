import {
  getWeatherData,
  makeURL,
  isCelsius,
  toggleIsCelsius,
  makeCelsiusFalse,
} from "./weatherData";
import {
  domElements,
  toggleCelsiusButtonText,
  displayForecast,
} from "./DOMStuff";

let searchLocation;

function setSearchLocation(location) {
  searchLocation = location;
}

async function startWeatherSearch() {
  if (domElements.location.value) {
    setSearchLocation(domElements.location.value);
  }
  const url = makeURL(searchLocation, isCelsius);
  const weatherData = await getWeatherData(url);
  domElements.location.value = "";
  return weatherData;
}

export async function searchWeatherAndDisplay(e) {
  try {
    e.preventDefault();
    makeCelsiusFalse();
    const fifteenDayForecast = await startWeatherSearch();
    displayForecast(fifteenDayForecast);
  } catch (error) {
    return console.log(error);
  }
}

export async function toggleWeatherUnits() {
  try {
    toggleIsCelsius();
    toggleCelsiusButtonText();
    const fifteenDayForecast = await startWeatherSearch();
    displayForecast(fifteenDayForecast);
  } catch (error) {
    return console.log(error);
  }
}
