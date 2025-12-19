let isCelsius = false;

function toggleIsCelsius() {
  isCelsius = !isCelsius;
}

function makeCelsiusFalse() {
  isCelsius = false;
}

function makeURL(location, isCelsius) {
  if (isCelsius) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=KWBLL532X2WR83J3M6UM8UH2F&contentType=json`;
    return url;
  } else {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=KWBLL532X2WR83J3M6UM8UH2F&contentType=json`;
    return url;
  }
}

async function fetchWeatherData(url) {
  try {
    const response = await fetch(url);
    console.log(response);
    return response;
  } catch (error) {
    return console.log(error);
  }
}

async function processWeatherDataResponse(response) {
  try {
    const weatherData = await response.json();
    const fifteenDayForecast = weatherData.days;
    console.log(weatherData);
    console.log({ fifteenDayForecast });
    return fifteenDayForecast;
  } catch (error) {
    return console.log(error);
  }
}

async function getWeatherData(url) {
  try {
    const response = await fetchWeatherData(url);
    const weatherData = await processWeatherDataResponse(response);
    return weatherData;
  } catch (error) {
    return console.log(error);
  }
}

export {
  getWeatherData,
  makeURL,
  isCelsius,
  toggleIsCelsius,
  makeCelsiusFalse,
};
