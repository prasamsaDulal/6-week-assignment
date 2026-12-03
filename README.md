
# Weather Dashboard

## 1. Project Overview

Weather Dashboard is a responsive web application
developed using React. It allows users to view live
weather information for different cities around
the world.

The application provides temperature, humidity,
and weather conditions using the OpenWeatherMap API.

## 2. Technologies Used

- React
- Vite
- JavaScript
- React Router DOM
- Axios
- OpenWeatherMap API
- CSS
- Browser Local Storage

## 3. Features

- Multi-page navigation using React Router.
- Homepage displaying live weather information.
- About page explaining project technologies.
- Contact page with an accessible contact form.
- City selection using a controlled dropdown.
- Weather information for five global cities.
- Celsius and Fahrenheit temperature conversion.
- Local Storage for saving temperature preferences.
- Responsive design for mobile and desktop screens.

## 4. API Selection

This project uses the OpenWeatherMap Current
Weather Data API.

API Endpoint:

https://api.openweathermap.org/data/2.5/weather

The API provides:
- Temperature
- Humidity
- Weather conditions
- Weather icons
- City information

An API key is required to retrieve weather data.

## 5. Environment Variables

Create a `.env` file in the root directory.

Add:

VITE_WEATHER_API_KEY=your_api_key_here

Replace the value with your actual OpenWeatherMap
API key.

Do not upload your actual API key to GitHub.

## 6. Installation and Setup

Step 1: Create the React project.

npm create vite@latest weather-dashboard -- --template react

Step 2: Navigate into the project.

cd weather-dashboard

Step 3: Install dependencies.

npm install

Step 4: Install React Router and Axios.

npm install react-router-dom axios

Step 5: Configure the API key in `.env`.

Step 6: Start the development server.

npm run dev

Step 7: Open the local URL displayed in the terminal.

## 7. Project Structure

src/
  components/
    Navbar.jsx
  pages/
    Home.jsx
    About.jsx
    Contact.jsx
  services/
    weatherService.js
  App.jsx
  App.css
  main.jsx

## 8. Local Storage

The application uses browser Local Storage to
save the user's temperature preference.

The key used is:

temperatureUnit

The saved preference remains available after
refreshing or reopening the browser.

## 9. Conclusion

The Weather Dashboard demonstrates practical
implementation of React components, React hooks,
API integration, client-side routing, and persistent
user preferences.

It provides a simple and responsive interface for
accessing weather information from different cities.
