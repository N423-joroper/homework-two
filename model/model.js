export function getWeather(location) {
  let apiKey = "2296813d84f64a4dbba181055251409 ";
  let weatherUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=5&aqi=yes&alerts=yes`;

  return $.getJSON(weatherUrl);
}

export function renderWeather(data) {
  // console.log(data); // Inspect JSON/

  let current = data.current;
  let forecastDays = data.forecast.forecastday;

  let html = `
    <h2>${data.location.name}, ${data.location.region}, ${data.location.country}</h2>
    <div class="current-weather">
      <div class="main-condition">
        <img src="https:${current.condition.icon}" alt="${current.condition.text}" />
        <h3>${current.condition.text}</h3>
        <p><strong>Temperature:</strong> ${current.temp_c} °C / ${current.temp_f} °F</p>
        <p><strong>Feels Like:</strong> ${current.feelslike_c} °C / ${current.feelslike_f} °F</p>
      </div>

      <div class="weather-details">
        <div><strong>Humidity:</strong> ${current.humidity}%</div>
        <div><strong>Cloud Cover:</strong> ${current.cloud}%</div>
        <div><strong>Wind:</strong> ${current.wind_kph} kph (${current.wind_dir})</div>
        <div><strong>Wind Gust:</strong> ${current.gust_kph} kph</div>
        <div><strong>Wind Degree:</strong> ${current.wind_degree}°</div>
        <div><strong>Pressure:</strong> ${current.pressure_mb} mb (${current.pressure_in} in)</div>
        <div><strong>Precipitation:</strong> ${current.precip_mm} mm (${current.precip_in} in)</div>
        <div><strong>Visibility:</strong> ${current.vis_km} km (${current.vis_miles} mi)</div>
        <div><strong>UV Index:</strong> ${current.uv}</div>
      </div>
    </div>

    <h2>Forecast</h2>
    <div class="forecast">
  `;

  forecastDays.forEach(day => {
    html += `
      <div class="forecast-day">
        <h4>${day.date}</h4>
        <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" />
        <p>${day.day.condition.text}</p>
        <p>Max: ${day.day.maxtemp_c} °C</p>
        <p>Min: ${day.day.mintemp_c} °C</p>
        <p>Avg Humidity: ${day.day.avghumidity}%</p>
        <p>Chance of Rain: ${day.day.daily_chance_of_rain}%</p>
      </div>
    `;
  });

  html += `</div>`;
  $(".weather-holder").html(html);
}

