document.addEventListener("DOMContentLoaded", function() {
  console.log("Weather Dashboard loaded!");

  const API_KEY = "5896a5fe66cceb33abab16e9b0ac185b";
  const API_BASE_URL = "https://api.openweathermap.org/data/2.5";
  

  const cityInput = document.querySelector("#cityInput");
  const searchBtn = document.querySelector("#searchBtn");
  const loadingState = document.querySelector("#loadingState");
  const errorMessage = document.querySelector("#errorMessage");
  const errorText = document.querySelector("#errorText");
  const currentWeather = document.querySelector("#currentWeather");

  const cityName = document.querySelector("#cityName");
  const country = document.querySelector("#country");
  const weatherEmoji = document.querySelector("#weatherEmoji");
  const currentTemp = document.querySelector("#currentTemp");
  const weatherDescription = document.querySelector("#weatherDescription");
  const feelsLike = document.querySelector("#feelsLike");
  const humidity = document.querySelector("#humidity");
  const windSpeed = document.querySelector("#windSpeed");
  const pressure = document.querySelector("#pressure");

  const forecastSection = document.querySelector("#forecast");
  const forecastCards = document.querySelector("#forecastCards");

  searchBtn.addEventListener("click", function() {
    let city = cityInput.value.trim();
    if(city) {
      getWeather(city);
    } else {
      showError("Please enter a city name");
    }
  });

  cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
      searchBtn.click();
    }
  });

  async function getWeather(city) {
    showLoading();

    try {
      let url = `${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=imperial`;
      let response = await fetch(url);

      if(!response.ok) {
        if(response.status === 404) {
          throw new Error("City not found. Please check spelling and try again.");
        } else if (response.status === 401) {
          throw new Error("Invalid API key. Please check you configuration.");
        } else {
          throw new Error("Failed to fetch weather data. Please try again.");
        }
      }
      let data = await response.json();

      displayWeather(data);

    } catch (error) {
      showError(error.message);
    } finally {
      hideLoading();
    }
  }

  function displayWeather(data) {
    errorMessage.classList.add("hidden");

    cityName.textContent = data.name;
    country.textContent = data.sys.country;

    weatherEmoji.textContent = data.sys.country;

    weatherEmoji.textContent = getWeatherEmoji(data.weather[0].main);

    currentTemp.textContent = Math.round(data.main.temp);

    weatherDescription.textContent = data.weather[0].description;

    feelsLike.textContent = Math.round(data.main.feels_like) + "°F";
    humidity.textContent = data.main.humidity + "%";
    windSpeed.textContent = Math.round(data.wind.speed) + " mph";
    pressure.textContent = data.main.pressure + " hPa";

    currentWeather.classList.remove("hidden");
  }

  async function getWeather(city) {
    showLoading();

    try {
      let currentWeatherUrl = `${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=imperial`;

      let response = await fetch(currentWeatherUrl);

      if(!response.ok) {
        if(response.status === 404) {
          throw new Error("City not found. Please check spelling and try again.");
        } else if (response.status === 401){
          throw new Error("Invalid API key. Please check your configuration");
        } else {
          throw new Error("Failed to fetch weather data. Please try again")
        }
      }

      let data = await response.json();

      displayWeather(data);

      await getForecast(city);
    } catch(error) {
      showError(error.message);
    } finally {
      hideLoading();
    }
  }

  async function getForecast(city) {
    try {
      let forecastUrl = `${API_BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=imperial`;

      let response = await fetch(forecastUrl);

      if (!response.ok) {
        throw new Error("Failed to forecast data");
      }

      let data = await response.json();

      displayForecast(data);
    } catch(error) {
      console.log("Forecast error:", error);
      
    }
  }

  function displayForecast(data) {
    forecastCards.innerHTML = "";

    let dailyForecasts = data.list.filter(function(item) {
      return item.dt_txt.includes("12:00:00");
    });

    dailyForecasts = dailyForecasts.slice(0, 5);

    dailyForecasts.forEach(function(day) {
      let forecastCard = document.createElement("div");
      forecastCard.className = "forecast-card";

      let date = new Date(day.dt_txt);
      let dayName = getDayName(date);

      let emoji = getWeatherEmoji(day.weather[0].main);

      let highTemp = Math.round(day.main.temp_max);
      let lowTemp = Math.round(day.main.temp_min);

      forecastCard.innerHTML = `
        <div class="forecast-day">${dayName}</div>
        <div class="forecast-icon">${emoji}</div>
        <div class="forecast-temp-high">${highTemp}°F</div>
        <div class="forecast-temp-low">${lowTemp}°F</div>
    `;

    forecastCards.appendChild(forecastCard);
    });

    forecastSection.classList.remove("hidden");
  }

  

  function getWeatherEmoji(condition) {
    let emojis = {
        "Clear": "☀️",
        "Clouds": "☁️",
        "Rain": "🌧️",
        "Drizzle": "🌦️",
        "Thunderstorm": "⛈️",
        "Snow": "❄️",
        "Mist": "🌫️",
        "Fog": "🌫️",
        "Haze": "🌫️"
    };
    return emojis[condition] || "🌤️";
}

function getDayName(date) {
    let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return days[date.getDay()];
  }

  function showLoading() {
    loadingState.classList.remove("hidden");
    currentWeather.classList.add("hidden");
    errorMessage.classList.add("hidden");
  }

  function hideLoading() {
    loadingState.classList.add("hidden");
  }

  function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove("hidden");
    currentWeather.classList.add("hidden");
  }
});