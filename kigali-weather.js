
const url =
  "https://api.open-meteo.com/v1/forecast?latitude=-1.9441&longitude=30.0619&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Africa%2FKigali";

// Convert weather codes into readable descriptions
const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Thunderstorm with heavy hail",
};

async function getWeather() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Weather request failed: ${response.status}`);
    }

    const data = await response.json();
    const current = data.current;

    console.log("\n KIGALI WEATHER ");
    console.log(`Temperature: ${current.temperature_2m} °C`);
    console.log(`Feels like: ${current.apparent_temperature} °C`);
    console.log(
      `Condition: ${weatherDescriptions[current.weather_code] ?? "Unknown condition"}`
    );
    console.log(`Wind speed: ${current.wind_speed_10m} km/h`);
    console.log(`Humidity: ${current.relative_humidity_2m}%`);
    console.log(`Updated: ${current.time}`);

  } catch (error) {
    console.error("Unable to get Kigali weather:", error.message);
    process.exitCode = 1;
  }
}

getWeather();
