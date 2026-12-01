import { useContext } from 'react';
import WeatherContext from '../context/WeatherContext';

const weather_api_url = '/api/search';

const useWeather = () => {
  const { state, dispatch } = useContext(WeatherContext);

  const fetchWeather = async (city) => {
    const query = city?.trim();
    if (!query) return;
    dispatch({ type: 'FETCH_START' });

    try {
      const response = await fetch(`${weather_api_url}/${encodeURIComponent(query)}`);
      const body = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(body?.message || `Request failed (${response.status})`);
      }

      dispatch({ type: 'FETCH_SUCCESS', payload: body });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message || 'Something went wrong' });
    }
  };

  return { ...state, fetchWeather };
};

export default useWeather;
