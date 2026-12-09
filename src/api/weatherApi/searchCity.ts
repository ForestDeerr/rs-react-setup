export interface City {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface GeocodingResponse {
  results?: City[];
}

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchCity(cityName: string): Promise<City[]> {
  const name = cityName.trim();

  if (!name) {
    return [];
  }

  const params = new URLSearchParams({
    name,
    count: '5',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${params}`);

  if (!response.ok) {
    throw new Error('Failed to search for city');
  }

  const data: GeocodingResponse = await response.json();

  return data.results ?? [];
}
