# Weather App - Setup Guide

## 🚨 Issue: Wrong API Key

The API key you're using (`AIzaSyA5suy8f_yhQk2RxxYav_agKvO2DOxD0Ww`) is a **Google API key**, but this weather app needs an **OpenWeatherMap API key**.

## ✅ How to Fix

### Option 1: View Demo (Immediate)
Open **[demo.html](demo.html)** to see the weather app working with sample data while you get your API key.

### Option 2: Get Free OpenWeatherMap API Key

#### Step 1: Sign Up
1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Click **"Sign Up"** (top right)
3. Fill in your details (it's FREE!)
4. Verify your email

#### Step 2: Get API Key
1. Login to your account
2. Go to **"API keys"** tab in your profile
3. You'll see a default API key already generated
4. Copy that key (looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

#### Step 3: Add to App
1. Open `script.js`
2. Find line 4: `const API_KEY = 'YOUR_API_KEY_HERE';`
3. Replace `'YOUR_API_KEY_HERE'` with your actual key
4. Save the file

Example:
```javascript
const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
```

#### Step 4: Wait for Activation
- New API keys take **10-15 minutes** to activate
- If you get "Invalid API key" error, wait a bit longer

#### Step 5: Test
Open `index.html` and search for any city!

## 📁 Files

- **index.html** - Main app (needs API key)
- **demo.html** - Demo version (works immediately with sample data)
- **style.css** - Styling
- **script.js** - JavaScript logic
- **README.md** - Full documentation

## 🆓 OpenWeatherMap Free Tier

- ✅ 1,000 API calls per day
- ✅ Current weather data
- ✅ No credit card required
- ✅ Perfect for personal projects

## 🐛 Still Having Issues?

### Error: "Invalid API key"
- Wait 10-15 minutes after creating your account
- Make sure you copied the entire key
- Check for extra spaces in the key

### Error: "City not found"
- Check your spelling
- Try "New York" instead of "New York City"
- Use city name without country code first

### Error: "Failed to fetch"
- Check your internet connection
- Make sure your API key is activated
- Try a different browser

## 🎯 Quick Test Cities

Once your API key works, try:
- London
- New York
- Tokyo
- Paris
- Sydney
- Dubai

Enjoy your weather app! 🌤️
