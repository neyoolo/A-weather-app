document.addEventListener('DOMContentLoaded', () => {
    const apiKey = '7cd94797745f236714c14d6588e47937';

    const cityInput = document.getElementById('cityInput');
    const searchForm = document.getElementById('searchForm');
    const locBtn = document.getElementById('locBtn');

    if (!cityInput) console.warn('Warning: #cityInput not found in DOM');
    if (!searchForm) console.warn('Warning: #searchForm not found in DOM');
    if (!locBtn) console.warn('Warning: #locBtn not found in DOM');

    const tempEl = document.getElementById('temp');
    const condEl = document.getElementById('cond');
    const cityEl = document.getElementById('cityName');
    const humidityEl = document.getElementById('humidity');
    const windEl = document.getElementById('wind');
    const pressureEl = document.getElementById('pressure');
    const forecastEl = document.getElementById('forecast');

    async function getWeatherByCity(city) {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
            console.debug('Fetching', url);
            const res = await fetch(url);
            if (!res.ok) { console.error('Weather API error', res.status, res.statusText); alert('City not found'); return; }
            const data = await res.json();
            renderWeather(data);
        } catch (err) {
            console.error(err);
            alert('Failed to fetch weather');
        }
    }

    function renderWeather(data) {
        if (cityEl) cityEl.textContent = data.name;
        if (tempEl) tempEl.textContent = `${Math.round(data.main.temp)}°C`;
        if (condEl) condEl.textContent = data.weather[0].description;
        if (humidityEl) humidityEl.textContent = `${data.main.humidity}%`;
        if (windEl) windEl.textContent = `${data.wind.speed} km/h`;
        if (pressureEl) pressureEl.textContent = `${data.main.pressure} hPa`;
    }

    async function getWeatherByCoords(lat, lon) {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
            console.debug('Fetching by coords', url);
            const res = await fetch(url);
            if (!res.ok) { console.error('Weather API error', res.status, res.statusText); alert('Location not found'); return; }
            const data = await res.json();
            renderWeather(data);
        } catch (err) {
            console.error(err);
            alert('Failed to fetch weather');
        }
    }

    if (searchForm) {
        searchForm.addEventListener('submit', e => {
            e.preventDefault();
            const city = cityInput?.value.trim();
            if (city) getWeatherByCity(city);
        });
    }

    if (locBtn) {
        locBtn.addEventListener('click', () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(pos => {
                    const { latitude, longitude } = pos.coords;
                    getWeatherByCoords(latitude, longitude);
                }, () => { alert('Unable to get location'); });
            } else {
                alert('Geolocation not supported');
            }
        });
    }
});
