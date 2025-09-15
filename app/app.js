import { getWeather, renderWeather } from "../model/model.js";

function initListeners() {
  $("#get-weather-btn").on("click", function () {
    let location = $("#location-input").val();
    if (location) {
      getWeather(location).then(renderWeather);
    } else {
      alert("Please enter a city or zip code.");
    }
  });
}

$(document).ready(function () {
  initListeners();
});
