// === script.js ===
// App do Tempo com ícones online, fundo dinâmico e descrição textual do clima

const input = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const currentWeather = document.getElementById("currentWeather");
const forecast = document.getElementById("forecast");
const errorMessage = document.getElementById("errorMessage");
const loading = document.getElementById("loading");
const suggestionsContainer = document.getElementById("suggestions");

const ICONS = {
  sunny: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  cloudy: "https://cdn-icons-png.flaticon.com/512/414/414825.png",
  rainy: "https://cdn-icons-png.flaticon.com/512/414/414974.png",
  snowy: "https://cdn-icons-png.flaticon.com/512/642/642102.png",
  fog: "https://cdn-icons-png.flaticon.com/512/4005/4005901.png",
  storm: "https://cdn-icons-png.flaticon.com/512/1146/1146869.png",
  breeze: "https://cdn-icons-png.flaticon.com/512/4150/4150903.png",
  partly: "https://cdn-icons-png.flaticon.com/512/1163/1163624.png"
};

// Cache simples
let weatherCache = {};

async function searchWeather() {
  const city = input.value.trim();
  if (!city) return showError("Digite uma cidade válida.");

  try {
    showLoading(true);
    hideError();

    if (weatherCache[city]) {
      displayWeather(weatherCache[city]);
      showLoading(false);
      return;
    }

    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        city
      )}&count=5&language=pt&format=json`
    );
    if (!geoRes.ok) throw new Error("Erro ao buscar coordenadas.");
    const geoData = await geoRes.json();
    if (!geoData.results) throw new Error("Cidade não encontrada.");

    if (geoData.results.length > 1) {
      showSuggestions(geoData.results);
      return;
    }

    const { latitude, longitude, name, admin1, country } = geoData.results[0];
    await fetchWeather(
      latitude,
      longitude,
      `${name}${admin1 ? " - " + admin1 : ""}, ${country}`,
      city
    );
  } catch (err) {
    showError(err.message);
  } finally {
    showLoading(false);
  }
}

async function fetchWeather(lat, lon, location, keyName) {
  try {
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
    );
    if (!weatherRes.ok) throw new Error("Erro ao obter dados do clima.");
    const weatherData = await weatherRes.json();

    const fullData = { location, ...weatherData };
    weatherCache[keyName] = fullData;
    displayWeather(fullData);
  } catch (err) {
    showError("Falha ao carregar o clima. Tente novamente.");
  }
}

function showSuggestions(cities) {
  suggestionsContainer.innerHTML = "";
  suggestionsContainer.classList.add("active");

  cities.forEach((city) => {
    const div = document.createElement("div");
    div.textContent = `${city.name}${city.admin1 ? " - " + city.admin1 : ""}, ${
      city.country
    }`;
    div.addEventListener("click", () => {
      input.value = div.textContent;
      suggestionsContainer.innerHTML = "";
      suggestionsContainer.classList.remove("active");
      fetchWeather(
        city.latitude,
        city.longitude,
        div.textContent,
        input.value.trim()
      );
    });
    suggestionsContainer.appendChild(div);
  });
}

function displayWeather(data) {
  currentWeather.classList.remove("hidden");
  const current = data.current_weather;
  const daily = data.daily;
  const date = new Date().toLocaleString("pt-BR");

  const weatherType = getWeatherType(current.weathercode);
  const weatherDesc = getWeatherDescription(weatherType);
  updateBackground(weatherType);

  currentWeather.innerHTML = `
    <h2>${data.location}</h2>
    <p>${date}</p>
    <img src="${ICONS[weatherType]}" alt="${weatherType}" width="80" />
    <div class="temp">${current.temperature}°C</div>
    <p>${weatherDesc}</p>
    <p>Vento: ${current.windspeed} km/h</p>
  `;

  forecast.innerHTML = "";
  for (let i = 0; i < daily.time.length; i++) {
    const type = getWeatherType(daily.weathercode[i]);
    const desc = getWeatherDescription(type);
    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <h3>${new Date(daily.time[i]).toLocaleDateString("pt-BR", {
        weekday: "short",
        day: "numeric",
      })}</h3>
      <img src="${ICONS[type]}" alt="${type}" />
      <p>${desc}</p>
      <p class="temp">${daily.temperature_2m_min[i]}°C / ${daily.temperature_2m_max[i]}°C</p>
    `;
    forecast.appendChild(card);
  }
}

// Define tipo de clima conforme código da API
function getWeatherType(code) {
  if ([0, 1].includes(code)) return "sunny";
  if ([2].includes(code)) return "partly";
  if ([3].includes(code)) return "cloudy";
  if ([45, 48].includes(code)) return "fog";
  if ([51, 61, 63, 65, 80, 81, 82].includes(code)) return "rainy";
  if ([71, 73, 75, 77].includes(code)) return "snowy";
  if ([95, 96, 99].includes(code)) return "storm";
  if ([56, 57].includes(code)) return "breeze";
  return "cloudy";
}

// Retorna texto descritivo do tipo de clima
function getWeatherDescription(type) {
  switch (type) {
    case "sunny":
      return "Ensolarado";
    case "partly":
      return "Parcialmente nublado";
    case "cloudy":
      return "Nublado";
    case "rainy":
      return "Chovendo";
    case "snowy":
      return "Nevando";
    case "fog":
      return "Névoa / Neblina";
    case "storm":
      return "Tempestade";
    case "breeze":
      return "Brisa leve";
    default:
      return "Clima indefinido";
  }
}

// Atualiza fundo conforme o clima
function updateBackground(type) {
  document.body.className = type;
}

// Utilitários
function showLoading(state) {
  loading.classList.toggle("hidden", !state);
}
function showError(msg) {
  errorMessage.textContent = msg;
  errorMessage.classList.remove("hidden");
}
function hideError() {
  errorMessage.classList.add("hidden");
}

searchBtn.addEventListener("click", searchWeather);
input.addEventListener("keypress", (e) => e.key === "Enter" && searchWeather());
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-container"))
    suggestionsContainer.classList.remove("active");
});
