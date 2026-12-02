const cities = {
  Kathmandu: { latitude: 27.7172, longitude: 85.3240 },
  London: { latitude: 51.5072, longitude: -0.1276 },
  Tokyo: { latitude: 35.6762, longitude: 139.6503 },
  "New York": { latitude: 40.7128, longitude: -74.0060 },
  Sydney: { latitude: -33.8688, longitude: 151.2093 },
};

export const cityList = Object.keys(cities);

export async function getWeather(city, signal) {
  const location = cities[city];

  if (!location) {
    throw new Error("City not found.");
  }

  const url = new URL("https://api.open-meteo.com/v1/forecast");

  url.search = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: "temperature_2m,relative_humidity_2m,weather_code,is_day",
    timezone: "auto",
  });

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Unable to retrieve weather information.");
  }

  const data = await response.json();

  if (!data.current) {
    throw new Error("Weather data is unavailable.");
  }

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
    isDay: data.current.is_day,
    time: data.current.time,
  };
}

export function getWeatherDescription(code) {
  if (code === 0) return "Clear Sky";
  if (code === 1) return "Mainly Clear";
  if (code === 2) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55].includes(code)) return "Drizzle";
  if ([56, 57].includes(code)) return "Freezing Drizzle";
  if ([61, 63, 65].includes(code)) return "Rainy";
  if ([66, 67].includes(code)) return "Freezing Rain";
  if ([71, 73, 75, 77].includes(code)) return "Snowy";
  if ([80, 81, 82].includes(code)) return "Rain Showers";
  if ([85, 86].includes(code)) return "Snow Showers";
  if (code === 95) return "Thunderstorm";
  if ([96, 99].includes(code)) return "Thunderstorm with Hail";

  return "Unknown Conditions";
}

export function getWeatherIcon(code, isDay) {
  if (code === 0) return isDay ? "☀️" : "🌙";
  if ([1, 2].includes(code)) return isDay ? "🌤️" : "☁️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 85 && code <= 86) return "🌨️";
  if (code >= 95) return "⛈️";

  return "🌡️";
}
