document.addEventListener("DOMContentLoaded", () => {
  class WeatherApp {
    constructor(apiKey) {
      this.apiKey = apiKey;
      this.setupElements();
      this.attachEventListeners();
    }

    setupElements() {
      this.elements = {
        cityField: document.querySelector("#city-input"),
        findBtn: document.querySelector("#search-btn"),
        currentWeatherSection: document.querySelector("#current-weather"),
        icon: document.querySelector("#weather-icon"),
        name: document.querySelector("#city-name"),
        temp: document.querySelector("#temperature"),
        description: document.querySelector("#weather-description"),
        forecastWrapper: document.querySelector("#hourly-forecast"),
        forecastBox: document.querySelector("#forecast-container"),
      };
    }

    attachEventListeners() {
      this.elements.findBtn.addEventListener("click", () =>
        this.initiateSearch(),
      );

      this.elements.cityField.addEventListener("keydown", (event) => {
        if (event.key === "Enter") this.initiateSearch();
      });
    }

    async initiateSearch() {
      const cityName = this.elements.cityField.value.trim();
      if (!cityName) {
        alert("Skriv in en stad.");
        return;
      }

      await this.retrieveWeatherData(cityName);
      await this.retrieveForecastData(cityName);
    }

    async retrieveWeatherData(location) {
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${this.apiKey}&lang=sv`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
          alert(data.message);
          return;
        }

        this.showCurrentWeather(data);
      } catch (error) {
        console.error("Problem med att hämta väderdata:", error);
        alert("Kunde inte hämta väderdata. Försök igen.");
      }
    }

    async retrieveForecastData(location) {
      try {
        const url = `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${this.apiKey}&lang=sv`;
        const response = await fetch(url);
        const data = await response.json();

        this.showHourlyForecast(data.list.slice(0, 8));
      } catch (error) {
        console.error("Problem med att hämta prognosdata:", error);
        alert("Kunde inte hämta prognosdata. Försök igen.");
      }
    }

    showCurrentWeather(weatherData) {
      const tempCelsius = Math.round(weatherData.main.temp - 273.15);

      const weatherIconUrl = `https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`;

      this.elements.name.textContent = weatherData.name;
      this.elements.temp.textContent = `${tempCelsius}°C`;
      this.elements.description.textContent =
        weatherData.weather[0].description;
      this.elements.icon.src = weatherIconUrl;
      this.elements.icon.alt = weatherData.weather[0].description;

      this.elements.currentWeatherSection.classList.remove("hidden");
    }

    showHourlyForecast(hourlyData) {
      this.elements.forecastBox.innerHTML = "";

      hourlyData.forEach((hour) => {
        const time = new Date(hour.dt * 1000).getHours();
        const temp = Math.round(hour.main.temp - 273.15);
        const iconSrc = `https://openweathermap.org/img/wn/${hour.weather[0].icon}.png`;

        const forecastCard = document.createElement("div");
        forecastCard.className = "forecast-item";
        forecastCard.innerHTML = `
          <span>${time}:00</span>  <!-- Visar tid -->
          <img src="${iconSrc}" alt="Ikon för väder">  <!-- Väderikon -->
          <span>${temp}°C</span>  <!-- Visar temperatur -->
        `;
        this.elements.forecastBox.appendChild(forecastCard);
      });

      this.elements.forecastWrapper.classList.remove("hidden");
    }
  }

  const app = new WeatherApp("5a0653dc6d42c125b04c74412278356b");
});
