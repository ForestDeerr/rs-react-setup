export type Units = 'metric' | 'imperial';

export interface WeatherData {
  temperature: number;
  code: number;
  fetchedAt: number;
  unit: '°C' | '°F';
}

interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function getWeather(
  latitude: number,
  longitude: number,
  units: Units,
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
    timezone: 'auto',
  });

  const response = await fetch(`${FORECAST_URL}?${params}`);

  if (!response.ok) {
    throw new Error('Failed to get weather');
  }

  const data: ForecastResponse = await response.json();

  return {
    temperature: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
    unit: units === 'metric' ? '°C' : '°F',
  };
}
