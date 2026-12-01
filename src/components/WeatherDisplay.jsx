import useWeather from '../hooks/useWeather';
import WeatherIcon from './WeatherIcon';

const Stat = ({ label, value }) => (
  <div className="rounded-xl border border-stone-300 bg-transparent p-3 text-center">
    <p className="text-xs uppercase tracking-wide text-neutral-500">{label}</p>
    <p className="mt-1 text-lg font-semibold">{value}</p>
  </div>
);

const WeatherDisplay = () => {
  const { data, loading, error } = useWeather();

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-10 text-neutral-600" role="status">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <p className="rounded-xl border border-neutral-900 p-4 text-center text-neutral-900" role="alert">
        Error: {error}
      </p>
    );
  }

  if (data) {
    const { name, sys, main, weather, wind } = data;
    const condition = weather?.[0];

    return (
      <section className="text-neutral-900">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {name}
            {sys?.country && <span className="ml-2 text-lg font-medium text-neutral-500">{sys.country}</span>}
          </h2>
          {condition && (
            <WeatherIcon code={condition.icon} description={condition.description} className="my-2 h-24 w-24" />
          )}
          <p className="text-6xl font-extralight">{Math.round(main.temp)}°F</p>
          <p className="mt-1 capitalize text-neutral-600">{condition?.description}</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Feels like" value={`${Math.round(main.feels_like)}°F`} />
          <Stat label="High / Low" value={`${Math.round(main.temp_max)}° / ${Math.round(main.temp_min)}°`} />
          <Stat label="Humidity" value={`${main.humidity}%`} />
          <Stat label="Wind" value={`${Math.round(wind?.speed ?? 0)} mph`} />
        </div>
      </section>
    );
  }

  return <p className="py-8 text-center text-neutral-600">Please search for a city to display weather data.</p>;
};

export default WeatherDisplay;
