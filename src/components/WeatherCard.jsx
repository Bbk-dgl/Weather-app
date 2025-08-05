import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather, onBack }) => {
  if (!weather) return null;

  const formatDateTime = (unix) => {
    const d = new Date(unix * 1000);
    return `${d.getDate().toString().padStart(2,'0')}/${(d.getMonth()+1).toString().padStart(2,'0')}/${d.getFullYear()}, ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
  };

  return (
    <div className="weather-card">
      <h1>Weather App</h1>
      <button className="back-btn" onClick={onBack}>New Search</button>

      <div className="city-row">
        <h2 className="city-name">{weather.name}</h2>
        <button className="temp-toggle">°C</button>
      </div>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather icon"
        className="weather-icon"
      />

      <h1 className="temp">{weather.main.temp.toFixed(1)} °C</h1>

      <div className="info-row">
        <div className="info-item">
          <p>💧 Humidity</p>
          <span>{weather.main.humidity}% (Moderate)</span>
        </div>
        <div className="info-item">
          <p>💨 Wind</p>
          <span>{weather.wind.speed.toFixed(2)} m/s ({weather.wind.deg}°)</span>
        </div>
        <div className="info-item">
          <p>🔍 Visibility</p>
          <span>{(weather.visibility / 1000).toFixed(1)} km</span>
        </div>
      </div>

      <div className="info-row">
        <div className="info-item">
          <p>🌅 Sunrise</p>
          <span>{formatDateTime(weather.sys.sunrise)}</span>
        </div>
        <div className="info-item">
          <p>🌇 Sunset</p>
          <span>{formatDateTime(weather.sys.sunset)}</span>
        </div>
      </div>

      <div className="bottom-info">
        <div className="bottom-info-item">
          <p>Feels Like</p>
          <span>{weather.main.feels_like.toFixed(1)} °C</span>
        </div>
        <div className="bottom-info-item">
          <p>Pressure</p>
          <span>{weather.main.pressure} hPa</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
