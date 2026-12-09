import { useState } from 'react';
import { searchCity, type City } from './api/weatherApi/searchCity';
import { getWeather, type WeatherData } from './api/weatherApi/getWeather';

export function App() {
  const [cityName, setCityName] = useState('');
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    setCities([]);
    setSelectedCity(null);
    setWeather(null);
    setError('');

    try {
      const result = await searchCity(cityName);
      setCities(result);
    } catch {
      setError('Failed to search for city');
    }
  };

  const handleSelectCity = async (city: City) => {
    setSelectedCity(city);
    setWeather(null);
    setError('');

    try {
      const result = await getWeather(city.latitude, city.longitude, 'metric');
      setWeather(result);
    } catch {
      setError('Failed to get weather');
    }
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <input value={cityName} onChange={(event) => setCityName(event.target.value)} />
      <button onClick={handleSearch}>Search</button>

      {error && <p>{error}</p>}

      {cities.map((city) => (
        <button key={city.id} onClick={() => handleSelectCity(city)}>
          {city.name}, {city.country}
        </button>
      ))}
      {selectedCity && (
        <h2>
          {selectedCity.name}, {selectedCity.country}
        </h2>
      )}
      {weather && (
        <p>
          Temperature: {weather.temperature} {weather.unit}
        </p>
      )}
    </main>
  );
}
