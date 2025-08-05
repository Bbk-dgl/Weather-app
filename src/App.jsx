import React, { useState } from 'react';
import WeatherBackground from './components/WeatherBackground';
import WeatherCard from './components/WeatherCard';
import './index.css';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const OPENWEATHER_API_KEY = '046c12945aeaa17e9098379605392403';

  const speak = (text, lang = 'en-US') => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice recognition not supported in this browser');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.start();
    recognition.onresult = (event) => {
      const voiceCity = event.results[0][0].transcript;
      setCity(voiceCity);
      speak(`Searching weather for ${voiceCity}`);
    };
    recognition.onerror = () => {
      speak('Sorry, I did not catch that. Try again.');
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`
      );
      if (!res.ok) {
        if (res.status === 404) {
          setError('🌐 City not found');
          speak('City not found');
        } else {
          setError('API error');
          speak('Something went wrong');
        }
        setLoading(false);
        return;
      }
      const data = await res.json();

      setWeather(data);
      const textEn = `Weather in ${data.name}: ${data.weather[0].main}, temperature is ${data.main.temp}°C.`;
      const textNp = `${data.name} को मौसम: ${data.weather[0].main} छ, तापक्रम ${data.main.temp} डिग्री सेल्सियस छ।`;
      speak(textEn);
      setTimeout(() => speak(textNp, 'ne-NP'), 3000);
    } catch (err) {
      setError('API error');
      speak('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      speak('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_API_KEY}&units=metric`
          );

          if (!res.ok) {
            setError('Failed to get weather for your location');
            speak('Failed to get weather for your location');
            setLoading(false);
            return;
          }

          const data = await res.json();
          setWeather(data);

          const textEn = `Weather in ${data.name}: ${data.weather[0].main}, temperature is ${data.main.temp}°C.`;
          const textNp = `${data.name} को मौसम: ${data.weather[0].main} छ, तापक्रम ${data.main.temp} डिग्री सेल्सियस छ।`;
          speak(textEn);
          setTimeout(() => speak(textNp, 'ne-NP'), 3000);
        } catch (err) {
          setError('API error');
          speak('Something went wrong');
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError('Permission denied or error getting location');
        speak('Permission denied or error getting location');
        setLoading(false);
      }
    );
  };

  const getWeatherGifKey = (weather) => {
    if (!weather) return 'ClearDay';
    const isDay = weather.dt > weather.sys.sunrise && weather.dt < weather.sys.sunset;
    const cond = weather.weather[0].main;
    switch (cond) {
      case 'Clear':
        return isDay ? 'ClearDay' : 'ClearNight';
      case 'Clouds':
        return isDay ? 'CloudsDay' : 'CloudsNight';
      case 'Rain':
      case 'Drizzle':
        return 'Rain';
      case 'Snow':
        return 'Snow';
      case 'Thunderstorm':
        return 'Thunderstorm';
      case 'Haze':
      case 'Mist':
      case 'Fog':
        return 'Haze';
      default:
        return isDay ? 'ClearDay' : 'ClearNight';
    }
  };

  return (
    <div className="app">
      {/* Background Video */}
      <video autoPlay muted loop playsInline className="bg-video" poster="/fallback.jpg">
        <source
          src="https://media.istockphoto.com/id/962500712/video/4k-tl-cloudy-sky-with-sun-rays.mp4?s=mp4-640x640-is&k=20&c=nPPwovJCYRu0T7Hbz2K38ut6QOLZjIEcQJS2ZqqQoVA="
          type="video/mp4"
        />
        Your browser does not support HTML5 video.
      </video>

      {/* Weather Background */}
      <WeatherBackground weatherType={getWeatherGifKey(weather)} />

      {/* Overlay UI */}
      <div className="overlay">
        {!weather ? (
          <form className="form-box" onSubmit={handleSubmit}>
            <h1>Weather App</h1>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button type="button" onClick={handleVoiceInput}>🎤</button>
            </div>
            <button type="submit" className="submit-btn">Get Weather</button>
            {loading && <p>Loading...</p>}
            {error && <p className="error-msg">{error}</p>}
          </form>
        ) : (
          <WeatherCard weather={weather} onBack={() => setWeather(null)} />
        )}
      </div>
    </div>
  );
};

export default App;
