import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  WiHumidity,
  WiBarometer,
  WiStrongWind,
  WiThermometer,
  WiSunrise,
  WiSunset,
  WiCloudyGusts,
  WiRaindrops
} from 'react-icons/wi';
import { FaSearch, FaMapMarkerAlt, FaRobot, FaLeaf } from 'react-icons/fa';
import { genAI } from "../../utils/gemini"; // Assuming genAI exported, or import model call

// Utility functions
const API_key = 'af0348ed3ad216d028627277b50db13f';
const fetchData = async (URL) => {
  const response = await fetch(`${URL}&appid=${API_key}`);
  return response.json();
};

const url = {
  currentWeather: (lat, lon) => `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}`,
  airPollution: (lat, lon) => `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}`,
  forecast: (lat, lon) => `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}`,
  geo: (query) => `https://api.openweathermap.org/data/2.5/weather?q=${query}`
};

const Climate = () => {
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [airQualityIndex, setAirQualityIndex] = useState(null);
  const [aiAdvice, setAiAdvice] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const getTime = (timeUnix, timezone) => {
    const date = new Date((timeUnix + timezone) * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const fetchAiAdvice = async (weather, forecast) => {
    setIsAiLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
      const prompt = `Based on these weather conditions in ${weather.name}:
      Current Temp: ${Math.round(weather.main.temp - 273.15)}°C, Humidity: ${weather.main.humidity}%, Condition: ${weather.weather[0].description}.
      Forecast: Next few days will be ${forecast[0]?.weather[0].description}.
      Provide 3 brief, actionable agricultural tips (irrigation, pest risk, or planting) for a farmer in this climate. Keep it concise.`;

      const result = await model.generateContent(prompt);
      setAiAdvice(result.response.text());
    } catch (err) {
      console.error("AI Advice Error:", err);
      setAiAdvice("Focus on maintaining soil moisture and monitoring for seasonal pests.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const fetchWeatherData = async (lat, lon) => {
    setLoading(true);
    setError(false);
    try {
      const current = await fetchData(url.currentWeather(lat, lon));
      const pollution = await fetchData(url.airPollution(lat, lon));
      const forecast = await fetchData(url.forecast(lat, lon));

      setWeatherData(current);
      setAirQualityIndex(pollution.list[0].main.aqi);
      const filteredForecast = forecast.list.filter((_, index) => index % 8 === 0).slice(0, 5);
      setForecastData(filteredForecast);
      
      fetchAiAdvice(current, filteredForecast);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm) return;
    const locations = await fetchData(url.geo(searchTerm));
    if (locations && locations.coord) {
      fetchWeatherData(locations.coord.lat, locations.coord.lon);
    } else {
      setError(true);
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeatherData(pos.coords.latitude, pos.coords.longitude),
      () => fetchWeatherData(28.6139, 77.2090) // Default to Delhi if blocked
    );
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-emerald-50">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Search Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-black text-indigo-900 flex items-center gap-3">
              <WiCloudyGusts className="text-indigo-600" /> Climate Intelligence
            </h1>
            <p className="text-indigo-600/70 font-medium">Real-time weather insights for precision farming</p>
          </motion.div>

          <form onSubmit={handleSearch} className="relative w-full max-w-md group">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search location..."
              className="w-full pl-12 pr-4 py-4 bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl shadow-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-indigo-300 group-focus-within:text-indigo-500 transition-colors" />
          </form>
        </div>

        {weatherData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Weather Card */}
            <motion.div 
              layout
              className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <WiCloudyGusts size={200} />
                </div>
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2 text-indigo-100 font-bold uppercase tracking-widest text-sm">
                            <FaMapMarkerAlt /> {weatherData.name}, {weatherData.sys.country}
                        </div>
                        <div className="flex items-center gap-6">
                            <h2 className="text-8xl font-black tracking-tighter">
                                {Math.round(weatherData.main.temp - 273.15)}°
                            </h2>
                            <div>
                                <p className="text-3xl font-bold capitalize">{weatherData.weather[0].description}</p>
                                <p className="text-indigo-100/80">Feels like {Math.round(weatherData.main.feels_like - 273.15)}°C</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10">
                        <div className="text-center">
                            <WiHumidity size={32} className="mx-auto mb-1" />
                            <p className="text-xs uppercase font-bold opacity-60">Humidity</p>
                            <p className="font-bold">{weatherData.main.humidity}%</p>
                        </div>
                        <div className="text-center">
                            <WiStrongWind size={32} className="mx-auto mb-1" />
                            <p className="text-xs uppercase font-bold opacity-60">Wind</p>
                            <p className="font-bold">{Math.round(weatherData.wind.speed * 3.6)} km/h</p>
                        </div>
                        <div className="text-center">
                            <WiBarometer size={32} className="mx-auto mb-1" />
                            <p className="text-xs uppercase font-bold opacity-60">Pressure</p>
                            <p className="font-bold">{weatherData.main.pressure} hPa</p>
                        </div>
                        <div className="text-center">
                            <WiRaindrops size={32} className="mx-auto mb-1" />
                            <p className="text-xs uppercase font-bold opacity-60">Visibility</p>
                            <p className="font-bold">{(weatherData.visibility / 1000).toFixed(1)} km</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* AI Agricultural Advice Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[3rem] p-8 shadow-xl border border-indigo-50 flex flex-col"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                        <FaRobot size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">AI Agri-Advice</h3>
                </div>

                <div className="flex-1 space-y-4">
                    {isAiLoading ? (
                        <div className="space-y-3 animate-pulse">
                            <div className="h-4 bg-gray-100 rounded-full w-3/4"></div>
                            <div className="h-4 bg-gray-100 rounded-full w-full"></div>
                            <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
                        </div>
                    ) : (
                        <p className="text-gray-600 leading-relaxed text-sm italic">
                            "{aiAdvice}"
                        </p>
                    )}
                    <div className="pt-4 border-t border-gray-50">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase">
                            <FaLeaf /> Seasonal Alert
                        </div>
                        <p className="text-xs text-gray-400 mt-1">Predictions based on current humidity and 5-day outlook.</p>
                    </div>
                </div>
            </motion.div>

            {/* Forecast Section */}
            <div className="lg:col-span-3">
                <h3 className="text-xl font-bold text-indigo-900 mb-6 px-4">5-Day Outlook</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {forecastData.map((day, idx) => (
                        <motion.div 
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-white/60 shadow-sm text-center"
                        >
                            <p className="font-bold text-indigo-900 text-sm">
                                {new Date(day.dt * 1000).toLocaleDateString([], { weekday: 'short' })}
                            </p>
                            <img 
                                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`} 
                                className="w-16 h-16 mx-auto"
                                alt="weather"
                            />
                            <p className="text-2xl font-black text-gray-800">{Math.round(day.main.temp - 273.15)}°</p>
                            <p className="text-xs font-bold text-indigo-400 capitalize">{day.weather[0].description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Climate;