import WeatherDisplay from './components/WeatherDisplay';
import useWeather from './hooks/useWeather';
import { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const { fetchWeather, loading } = useWeather();

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <div className="min-h-screen bg-[#faf6ee] px-4 py-10 text-neutral-900">
      <div className="mx-auto w-full max-w-xl rounded-3xl border border-stone-300 bg-transparent p-6 sm:p-8">
        <h1 className="mb-6 text-center text-3xl font-bold sm:text-4xl">Weather App</h1>
        <form onSubmit={handleSearch} className="mb-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="city" className="sr-only">City</label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter a city name"
            className="flex-1 rounded-xl border border-stone-300 bg-transparent px-4 py-3 text-neutral-900 placeholder-neutral-500 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
          />
          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="rounded-xl bg-neutral-900 px-6 py-3 font-semibold text-[#faf6ee] transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Search
          </button>
        </form>
        <WeatherDisplay />
      </div>
      <footer className="mt-6 text-center text-xs text-neutral-500">
        Weather icons by{' '}
        <a href="https://github.com/Dhole/weather-pixel-icons" className="underline hover:text-neutral-900">Dhole</a>
        {' '}(
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline hover:text-neutral-900">CC BY-SA 4.0</a>
        )
      </footer>
    </div>
  );
}

export default App;
