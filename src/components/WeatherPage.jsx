import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function WeatherPage() {
  const { city } = useParams();
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const API_KEY = "3b5981ea04510f30ac9772f96f5003bb"; 
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      .then((res) => setWeather(res.data))
      .catch((err) => console.error(err));
  }, [city]);

  if (!weather) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Weather in {weather.name}</h1>
      <p>🌡️ Temperature: {weather.main.temp}°C</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>☁️ Condition: {weather.weather[0].description}</p>

      
      <iframe
        title="map"
        src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${city}`}
        width="600"
        height="450"
        style={{ border: 0, marginTop: "20px" }}
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default WeatherPage;
