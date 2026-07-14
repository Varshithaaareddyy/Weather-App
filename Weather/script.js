// API key for OpenWeatherMap
const API_KEY = 'a4e8b87c2547347fe554cf86eedbc157'; // Replace with your key
const weatherInfo = document.getElementById('weatherInfo');

// City name tho weather teesukune function
async function getWeatherByCity() {
    const city = document.getElementById('cityInput').value;
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    fetchWeather(url);
}

// User location tho weather teesukune function
function getWeatherByLocation() {
    if (navigator.geolocation) {
        weatherInfo.innerHTML = '<div class="loading">Getting your location...</div>';
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
            fetchWeather(url);
        }, () => {
            weatherInfo.innerHTML = '<div class="error">Location access denied. Search by city.</div>';
        });
    } else {
        alert('Geolocation not supported by browser');
    }
}

// API nunchi data fetch chesi display cheyyadam
async function fetchWeather(url) {
    weatherInfo.innerHTML = '<div class="loading">Loading weather data...</div>';
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('City not found');
        
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        weatherInfo.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    }
}

// Weather data ni screen meeda chupinchadam
function displayWeather(data) {
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
    
    weatherInfo.innerHTML = `
        <img src="${iconUrl}" alt="Weather Icon" class="weather-icon">
        <div class="city-name">${data.name}, ${data.sys.country}</div>
        <div class="temp">${Math.round(data.main.temp)}°C</div>
        <div class="description">${data.weather[0].description}</div>
        
        <div class="details">
            <div class="detail-item">
                <strong>Feels Like</strong><br>${Math.round(data.main.feels_like)}°C
            </div>
            <div class="detail-item">
                <strong>Humidity</strong><br>${data.main.humidity}%
            </div>
            <div class="detail-item">
                <strong>Wind</strong><br>${data.wind.speed} m/s
            </div>
            <div class="detail-item">
                <strong>Pressure</strong><br>${data.main.pressure} hPa
            </div>
        </div>
    `;
}

// Page load ayinappude default ga Vissannapeta weather chupinchu
window.onload = getWeatherByCity;