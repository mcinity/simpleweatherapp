const apiKey = "fe5bda71e8606a3623f23a3a344b43a7";

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  getWeather(city);
});

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById("weather").innerHTML = `<p>${error.message}</p>`;
  }
}

let currentTempC = null;   // store Celsius temp
let usingCelsius = true;   // track unit

function displayWeather(data) {
  const weatherDiv = document.getElementById("weather");

  const { name } = data;
  const { temp, feels_like, humidity } = data.main;
  const { description, icon } = data.weather[0];
  const { speed } = data.wind;

  // Store temp in Celsius
  currentTempC = temp;

  // Use OpenWeather icons
  weatherDiv.innerHTML = `
    <h2>${name}</h2>
    <img src="http://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
    <p id="temperature"><strong>${Math.round(temp)}°C</strong> (feels like ${Math.round(feels_like)}°C)</p>
    <p>${description}</p>
    <p>💧 Humidity: ${humidity}%</p>
    <p>🌬️ Wind: ${speed} m/s</p>
  `;
}

// Toggle units
document.getElementById("unit-toggle").addEventListener("click", () => {
  if (currentTempC !== null) {
    const tempElement = document.getElementById("temperature");
    if (usingCelsius) {
      // Convert to Fahrenheit
      const f = (currentTempC * 9/5) + 32;
      tempElement.innerHTML = `<strong>${Math.round(f)}°F</strong>`;
      document.getElementById("unit-toggle").textContent = "Switch to °C";
      usingCelsius = false;
    } else {
      // Switch back to Celsius
      tempElement.innerHTML = `<strong>${Math.round(currentTempC)}°C</strong>`;
      document.getElementById("unit-toggle").textContent = "Switch to °F";
      usingCelsius = true;
    }
  }
});
