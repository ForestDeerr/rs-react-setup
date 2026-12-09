import { useEffect, useState } from 'react';
import { searchCity, type City } from './api/weatherApi/searchCity';
import { getWeather, type Units, type WeatherData } from './api/weatherApi/getWeather';

export function App() {
  const [cityName, setCityName] = useState('');
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState('');
  const [units, setUnits] = useState<Units>('metric');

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

  useEffect(() => {
    if (!selectedCity) {
      return;
    }

    const fetchWeather = async () => {
      setWeather(null);
      setError('');

      try {
        const result = await getWeather(selectedCity.latitude, selectedCity.longitude, units);
        setWeather(result);
      } catch {
        setError('Failed to get weather');
      }
    };

    fetchWeather();
  }, [selectedCity, units]);

  const handleSelectCity = async (city: City) => {
    setSelectedCity(city);
    setWeather(null);
    setError('');

    try {
      const result = await getWeather(city.latitude, city.longitude, units);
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
      <div>
        <button onClick={() => setUnits('metric')}>°C</button>
        <button onClick={() => setUnits('imperial')}>°F</button>
      </div>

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
