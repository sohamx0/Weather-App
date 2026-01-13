// OpenWeatherMap API key - Get your FREE key from: https://openweathermap.org/api
// Steps: 1. Sign up at openweathermap.org
//        2. Go to API keys section
//        3. Copy your API key and paste it below
const API_KEY = 'c31d1179d64d901a5cbc0d80c73c5846';  // Replace with your OpenWeatherMap API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const weatherData = document.getElementById('weatherData');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const currentTime = document.getElementById('currentTime');

// Weather data elements
const cityName = document.getElementById('cityName');
const date = document.getElementById('date');
const localTime = document.getElementById('localTime');
const temp = document.getElementById('temp');
const weatherIcon = document.getElementById('weatherIcon');
const description = document.getElementById('description');
const maxTemp = document.getElementById('maxTemp');
const minTemp = document.getElementById('minTemp');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const clouds = document.getElementById('clouds');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');
const windDirection = document.getElementById('windDirection');
const dewPoint = document.getElementById('dewPoint');

// Update current time
function updateCurrentTime() {
    const now = new Date();
    const options = { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    };
    currentTime.textContent = now.toLocaleTimeString('en-US', options);
}

updateCurrentTime();
setInterval(updateCurrentTime, 60000); // Update every minute

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherByCity(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherByCity(city);
        }
    }
});

locationBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                getWeatherByCoords(latitude, longitude);
            },
            (err) => {
                showError('Unable to get your location. Please enable location services.');
            }
        );
    } else {
        showError('Geolocation is not supported by your browser.');
    }
});

// Fetch weather by city name
async function getWeatherByCity(city) {
    showLoading();
    hideError();
    hideWeatherData();

    try {
        const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your API configuration.');
            } else {
                throw new Error('Failed to fetch weather data.');
            }
        }

        const data = await response.json();
        displayWeather(data);
    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

// Fetch weather by coordinates
async function getWeatherByCoords(lat, lon) {
    showLoading();
    hideError();
    hideWeatherData();

    try {
        const response = await fetch(`${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch weather data.');
        }

        const data = await response.json();
        displayWeather(data);
    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

// Display weather data
function displayWeather(data) {
    // Update location
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    
    const now = new Date();
    date.textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Calculate local time for the city
    const timezone = data.timezone; // offset in seconds
    const localDateTime = new Date((now.getTime()) + (timezone * 1000));
    localTime.textContent = `Local Time: ${localDateTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC'
    })}`;

    // Update temperature
    temp.textContent = `${Math.round(data.main.temp)}°C`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
    weatherIcon.alt = data.weather[0].description;
    description.textContent = data.weather[0].description;
    maxTemp.textContent = `${Math.round(data.main.temp_max)}°C`;
    minTemp.textContent = `${Math.round(data.main.temp_min)}°C`;

    // Update details
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    clouds.textContent = `${data.clouds.all}%`;

    // Calculate and display sunrise/sunset
    const sunriseTime = new Date((data.sys.sunrise + timezone) * 1000);
    const sunsetTime = new Date((data.sys.sunset + timezone) * 1000);
    sunrise.textContent = sunriseTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC'
    });
    sunset.textContent = sunsetTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC'
    });

    // Wind direction
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(((data.wind.deg % 360) / 22.5));
    windDirection.textContent = directions[index % 16];

    // Calculate dew point (approximation)
    const tempC = data.main.temp;
    const rh = data.main.humidity;
    const dewPointCalc = tempC - ((100 - rh) / 5);
    dewPoint.textContent = `${Math.round(dewPointCalc)}°C`;

    // Update background based on weather
    updateBackground(data.weather[0].main);

    showWeatherData();
    cityInput.value = '';
}

// Update background based on weather condition
function updateBackground(weatherCondition) {
    const body = document.body;
    body.style.transition = 'background 1s ease';
    
    switch(weatherCondition.toLowerCase()) {
        case 'clear':
            body.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #f0a500 100%)';
            break;
        case 'clouds':
            body.style.background = 'linear-gradient(135deg, #4b6cb7 0%, #182848 100%)';
            break;
        case 'rain':
        case 'drizzle':
            body.style.background = 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #2980b9 100%)';
            break;
        case 'thunderstorm':
            body.style.background = 'linear-gradient(135deg, #141e30 0%, #243b55 100%)';
            break;
        case 'snow':
            body.style.background = 'linear-gradient(135deg, #e6e9f0 0%, #7f8c8d 100%)';
            break;
        case 'mist':
        case 'fog':
        case 'haze':
            body.style.background = 'linear-gradient(135deg, #757f9a 0%, #d7dde8 100%)';
            break;
        default:
            body.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%)';
    }
}

// UI helper functions
function showLoading() {
    loading.classList.add('show');
}

function hideLoading() {
    loading.classList.remove('show');
}

function showError(message) {
    errorMessage.textContent = message;
    error.classList.add('show');
    setTimeout(() => {
        hideError();
    }, 5000); // Auto-hide after 5 seconds
}

function hideError() {
    error.classList.remove('show');
}

function showWeatherData() {
    weatherData.classList.add('show');
}

function hideWeatherData() {
    weatherData.classList.remove('show');
}

// Load default city on page load (optional)
window.addEventListener('load', () => {
    // Uncomment to load a default city
    // getWeatherByCity('London');
});
