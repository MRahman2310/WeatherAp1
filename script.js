// Replace the placeholder below with your OpenWeatherMap API key
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';

const searchBtn = document.getElementById('searchBtn');
const locBtn = document.getElementById('locBtn');
const cityInput = document.getElementById('cityInput');

const result = document.getElementById('result');
const locationEl = document.getElementById('location');
const tempEl = document.getElementById('temp');
const descEl = document.getElementById('desc');
const feelsEl = document.getElementById('feels');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const iconEl = document.getElementById('icon');

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) return alert('Please enter a city name.');
  fetchWeatherByCity(city);
});

locBtn.addEventListener('click', () => {
  if (!navigator.geolocation) return alert('Geolocation not supported by your browser.');
  navigator.geolocation.getCurrentPosition((pos) => {
    const { latitude, longitude } = pos.coords;
    fetchWeatherByCoords(latitude, longitude);
  }, (err) => {
    alert('Unable to retrieve your location: ' + err.message);
  });
});

async function fetchWeatherByCity(city){
  showLoading();
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('City not found or API error');
    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    alert(err.message);
    hideLoading();
  }
}

async function fetchWeatherByCoords(lat, lon){
  showLoading();
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Location not found or API error');
    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    alert(err.message);
    hideLoading();
  }
}

function renderWeather(data){
  locationEl.textContent = `${data.name}${data.sys && data.sys.country ? ', ' + data.sys.country : ''}`;
  tempEl.textContent = Math.round(data.main.temp) + '°C';
  descEl.textContent = data.weather && data.weather[0] ? capitalize(data.weather[0].description) : '';
  feelsEl.textContent = 'Feels like: ' + Math.round(data.main.feels_like) + '°C';
  humidityEl.textContent = 'Humidity: ' + data.main.humidity + '%';
  windEl.textContent = 'Wind: ' + (data.wind.speed) + ' m/s';
  if (data.weather && data.weather[0]) {
    const icon = data.weather[0].icon;
    iconEl.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    iconEl.alt = data.weather[0].description;
  }
  result.classList.remove('hidden');
  hideLoading();
}

function showLoading(){
  searchBtn.disabled = true;
  locBtn.disabled = true;
  searchBtn.textContent = 'Loading...';
}

function hideLoading(){
  searchBtn.disabled = false;
  locBtn.disabled = false;
  searchBtn.textContent = 'Search';
}

function capitalize(s){
  return s.split(' ').map(w => w[0].toUpperCase()+w.slice(1)).join(' ');
}

// Helpful note: To make this app work, get an API key from https://openweathermap.org/api and paste it above in script.js.
// If you open index.html directly and fetch fails due to CORS / file:// restrictions, run a simple local server:
// python -m http.server 8000
// or
// npx http-server
