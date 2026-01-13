# Weather App

A beautiful and responsive weather application that displays current weather information for any city using the OpenWeatherMap API.

## Features

- 🔍 Search weather by city name
- 📍 Get weather for current location using geolocation
- 🌡️ Display temperature, humidity, wind speed, and more
- 🎨 Modern and responsive design
- 💫 Smooth animations and transitions

## Setup Instructions

### 1. Get an API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section
4. Copy your API key

### 2. Configure the App

1. Open `script.js`
2. Find the line: `const API_KEY = 'YOUR_API_KEY_HERE';`
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key

### 3. Run the App

Simply open `index.html` in your web browser, or use a local server:

**Option 1: Direct File**
- Double-click `index.html` to open in your default browser

**Option 2: Using VS Code Live Server**
- Install the "Live Server" extension in VS Code
- Right-click on `index.html`
- Select "Open with Live Server"

**Option 3: Using Python**
```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

**Option 4: Using Node.js**
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server

# Then open the provided URL in your browser
```

## Usage

1. **Search by City**: Type a city name in the search box and click "Search" or press Enter
2. **Current Location**: Click "Use Current Location" to get weather for your current position (requires location permission)

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- OpenWeatherMap API

## Features Displayed

- City name and country
- Current date
- Temperature (Celsius)
- Weather description
- Weather icon
- Humidity
- Wind speed
- Feels like temperature
- Visibility

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Notes

- The free OpenWeatherMap API has a limit of 60 calls per minute
- Location services must be enabled in your browser for the "Use Current Location" feature
- Internet connection is required to fetch weather data

## License

Free to use for personal and educational purposes.
