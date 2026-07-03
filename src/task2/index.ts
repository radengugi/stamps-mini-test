import axios = require("axios");
import dotenv = require("dotenv");

dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
  throw new Error("OPENWEATHER_API_KEY is missing.");
}

interface ForecastItem {
  dt_txt: string;
  main?: {
    temp: number;
  };
}

async function getWeatherForecast() {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          q: "Jakarta",
          units: "metric",
          appid: API_KEY,
        },
      }
    );

    const forecasts: ForecastItem[] = response.data.list;
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Filter dan ambil 5 data pukul 12:00
    const dailyForecast = forecasts
      .filter((forecast) => forecast.dt_txt.includes("12:00:00") && forecast.main)
      .slice(0, 5)
      .reduce((map, forecast) => {
        const date = forecast.dt_txt.split(" ")[0]!;
        map.set(date, forecast.main!.temp);
        return map;
      }, new Map<string, number>());

    console.log("Weather Forecast:\n");

    // Tampilkan hasil dengan forEach
    dailyForecast.forEach((temp, date) => {
      const dateObj = new Date(date);
      const dayOfWeek = weekdays[dateObj.getDay()];
      const day = dateObj.getDate();
      const month = months[dateObj.getMonth()];
      const year = dateObj.getFullYear();

      console.log(`${dayOfWeek}, ${day} ${month} ${year}: ${temp.toFixed(2)}°C`);
    });
  } catch (error) {
    console.error("Failed to fetch weather data.");
    console.error(error);
  }
}

getWeatherForecast();