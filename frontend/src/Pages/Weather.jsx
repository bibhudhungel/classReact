
import Navbar from '../Components/Navbar';
import Footer from "../Components/Footer"
import "../Style/style.css";
import { useState } from "react";

function Weather() {
   <Navbar />  
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const getWeather = async () => {
    if (!city) return;

  const apiKey = "79a8939b23a5672383411eeb67762200";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const result = await response.json();
    console.log(result); // <-- Debugging line

    if (result.cod === 200) {
      setData(result);
    } else {
      alert(result.message); // Show actual error message
    }
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }

    // Add your weather API call here
  };

  return (
    <>
    <Navbar />  
      <div className="weather-container">
        <h2>Weather Page</h2>
        <input
          type="text"
          placeholder="Enter city"
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>

        {data && (
          <div className="weather-result">
            <h3>{data.name}</h3>
            <p>Temperature: {data.main.temp} °C</p>
            <p>Weather: {data.weather[0].description}</p>
            <p>Humidity: {data.main.humidity}%</p>
          </div>
        )}
      </div>
      <Footer/>
    </>
  );
}

export default Weather;