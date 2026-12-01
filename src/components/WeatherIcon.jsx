import { useState } from 'react';

// Pixel icons by Dhole — https://github.com/Dhole/weather-pixel-icons (CC BY-SA 4.0),
// converted from 32px XBM to SVG and stored in public/icons/.
// Maps OpenWeatherMap icon codes (e.g. "10d") to those files.
// Exact day/night codes are checked first, then the two-digit condition.
const ICONS = {
  '01d': 'sun',
  '01n': 'moon',
  '02d': 'cloud_sun',
  '02n': 'cloud_moon',
  '03': 'cloud',
  '04': 'clouds',
  '09': 'rain2',
  '10d': 'rain1_sun',
  '10n': 'rain1_moon',
  '11': 'rain_lightning',
  '13d': 'snow_sun',
  '13n': 'snow_moon',
  '50': 'cloud_wind',
};

const WeatherIcon = ({ code, description, className = 'h-24 w-24' }) => {
  const [failed, setFailed] = useState(false);
  const name = ICONS[code] || ICONS[code?.slice(0, 2)];

  // If a code isn't mapped, fall back to OpenWeatherMap's icon shown in grayscale.
  const src = name && !failed
    ? `/icons/${name}.svg`
    : `https://openweathermap.org/img/wn/${code}@2x.png`;

  return (
    <img
      src={src}
      alt={description}
      className={`${className} ${failed || !name ? 'grayscale contrast-125' : ''}`}
      onError={() => setFailed(true)}
    />
  );
};

export default WeatherIcon;
