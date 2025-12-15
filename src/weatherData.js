async function fetchWeatherData(location) {
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=KWBLL532X2WR83J3M6UM8UH2F&contentType=json`;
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
    return weatherData.days;
  } catch (error) {
    return console.log(error);
  }
}

async function getWeatherData(location) {
  const response = await fetchWeatherData(location);
  const weatherData = await processWeatherDataResponse(response);
  return weatherData;
}

export { getWeatherData };
