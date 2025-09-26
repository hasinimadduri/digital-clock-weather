
function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString();
  document.getElementById("clock").textContent = timeString;
}
setInterval(updateClock, 1000);
updateClock();

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const apiKey = "5ac598d7df1193f1c5cb13fda4a8e39c"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    document.getElementById("weatherInfo").innerHTML = "<p>⏳ Loading...</p>";
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    document.getElementById("weatherInfo").innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <p>${data.weather[0].description}</p>
      <h2>${data.main.temp}°C</h2>
      <p>Feels like: ${data.main.feels_like}°C</p>
      <p>Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed} m/s</p>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
    `;

    changeBackground(data.weather[0].main);
  } catch (error) {
    document.getElementById("weatherInfo").innerHTML = `<p>❌ ${error.message}</p>`;
  }
}

document.getElementById("getWeatherBtn").addEventListener("click", getWeather);

function changeBackground(weather) {
  let bgImage;
  switch (weather.toLowerCase()) {
    case "clear": bgImage = "url('sunny.jpg')"; break;
    case "clouds": bgImage = "url('cloud.jpg')"; break;
    case "rain": bgImage = "url('rain.jpg')"; break;
    case "snow": bgImage = "url('snow.jpg')"; break;
    case "thunderstorm": bgImage = "url('thunder.jpg')"; break;
    default: bgImage = "url('default.jpg')";
  }
  document.body.style.background = `${bgImage} no-repeat center center/cover`;
}
