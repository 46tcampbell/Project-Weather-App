import "./styles.css";

// class WeatherForecast {

// }

const form = document.querySelector("#form");
form.addEventListener("submit", startWeatherSearch);
// const location = form.querySelector("#location");

async function getWeatherData(location) {
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=KWBLL532X2WR83J3M6UM8UH2F&contentType=json`;
    const response = await fetch(url);
    const weatherData = await response.json();
    const fifteenDayForecast = weatherData.days;
    console.log(weatherData);
    return console.log({ fifteenDayForecast });
  } catch (error) {
    return console.log(error);
  }
}

function startWeatherSearch(e) {
  e.preventDefault();
  const location = form.querySelector("#location");
  const locationValue = location.value;
  getWeatherData(locationValue);
}

// getWeatherData("chicago");
