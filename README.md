# Weather App

A responsive, client-side multi-page weather application built with React. The app uses React Router for navigation and the OpenWeatherMap API to display current weather information for selected cities.

## Features

- Home, About, and Contact pages with React Router navigation.
- Current weather for Kathmandu, London, New York, Tokyo, Sydney, and Dubai.
- Weather details include temperature, conditions, humidity, wind speed, pressure, and cloud cover.
- Celsius and Fahrenheit switching.
- The selected temperature unit is saved in browser Local Storage and restored after a refresh.
- Dark theme toggle and responsive layout.
- Contact form with paired labels and accessible form controls.

## Technology Stack

- React
- React Router DOM
- Axios
- OpenWeatherMap Current Weather API
- Vite
- CSS

## Requirements

Install a current Node.js LTS version before running the project.

## Setup

1. Extract the project folder and open it in VS Code.
2. Open the VS Code terminal in the project folder.
3. Install the project packages:

   ```bash
   npm install
   ```

4. Create a file named `.env` in the project root. Add your OpenWeatherMap API key:

   ```env
   VITE_WEATHER_API_KEY=your_openweathermap_api_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal, usually `http://localhost:5173/`.

## Build for Production

```bash
npm run build
```

## API Information

The application requests current weather data from the OpenWeatherMap Current Weather API. It sends the selected city and API key as request parameters. The API response is used to display the current temperature, conditions, humidity, wind speed, pressure, and cloud cover.

Get an API key from: https://openweathermap.org/api

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_WEATHER_API_KEY` | Your OpenWeatherMap API key |

Do not commit your personal `.env` file or expose your API key in a public repository. The `.env` file is ignored by Git; use `.env.example` as a setup reference.
