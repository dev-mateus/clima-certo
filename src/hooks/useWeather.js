import { useState } from 'react';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export default function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const isApiKeyMissing = !API_KEY;

  const fetchWeather = async (city) => {
    if (!API_KEY) return;
    setLoading(true);
    setError(null);

    try {
      const { data } = await axios.get(BASE_URL, {
        params: { q: city, appid: API_KEY, units: 'metric', lang: 'pt_br' },
      });
      setWeather(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Não foi possível encontrar a cidade. Verifique o nome e tente novamente.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    if (!API_KEY) return;
    setLoading(true);
    setError(null);

    try {
      const { data } = await axios.get(BASE_URL, {
        params: { lat, lon, appid: API_KEY, units: 'metric', lang: 'pt_br' },
      });
      setWeather(data);
    } catch (err) {
      setError('Erro ao obter dados da localização.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchDemo = () => {
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setWeather({
        name: 'São Paulo',
        sys: { country: 'BR' },
        main: { temp: 24, feels_like: 23, temp_min: 20, temp_max: 28, humidity: 65 },
        weather: [{ description: 'céu limpo', icon: '01d' }],
      });
      setLoading(false);
    }, 800);
  };

  return { weather, loading, error, isApiKeyMissing, fetchWeather, fetchWeatherByCoords, fetchDemo };
}
