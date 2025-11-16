Simple Weather App (HTML / CSS / JS)
------------------------------------

Files:
- index.html
- style.css
- script.js
- README.md

How to use:
1. Get a free API key from OpenWeatherMap: https://openweathermap.org/api
2. Open script.js and replace the string 'YOUR_OPENWEATHERMAP_API_KEY' with your API key.
3. Serve the folder with a local server (recommended):
   - Python 3: python -m http.server 8000
   - Node (http-server): npx http-server
   Then open http://localhost:8000 in your browser.
   You can also try opening index.html directly, but some browsers block fetch() from file://
4. Use the input to search a city or click 'Use My Location' to get weather for your current position.

Notes:
- This app uses the OpenWeatherMap Current Weather API.
- Units are metric (°C). To change units, edit the URL in script.js (units=imperial for °F).
- This is a minimal starter app — feel free to expand it with forecast data, icons, caching, or a nicer UI.
