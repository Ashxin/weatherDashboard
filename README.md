# 🌤️ Weather Dashboard

A real-time weather application that provides current weather conditions and 5-day forecasts for cities worldwide using the OpenWeatherMap API.

![Weather Dashboard](screenshot.png)

## 🌟 Features

- **Real-Time Weather Data** - Current temperature, humidity, wind speed, and atmospheric pressure
- **5-Day Forecast** - Daily high/low temperatures with weather icons
- **City Search** - Search any city worldwide
- **Saved Cities** - Save up to 5 favorite cities for quick access
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Loading States** - Smooth loading animations during data fetch
- **Error Handling** - User-friendly error messages for invalid inputs
- **Persistent Storage** - Saved cities persist across browser sessions

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Custom styling with gradients, animations, and responsive design
- **JavaScript (ES6+)** - Core functionality with modern syntax
- **Async/Await** - Clean asynchronous API calls
- **OpenWeatherMap API** - Real-time weather data
- **localStorage API** - Client-side data persistence
- **Git** - Version control with meaningful commits
- **GitHub** - Code hosting and collaboration


## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- OpenWeatherMap API key (free tier available)

## 💻 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/Ashxin/weather-dashboard.git
cd weather-dashboard
```

### 2. Get your API key
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key from the dashboard
3. API key activation takes ~2 hours

### 3. Add your API key
Open `app.js` and replace on line 5:
```javascript
const API_KEY = "YOUR_API_KEY_HERE";  // Replace with your actual key
```

### 4. Run the application
Simply open `index.html` in your browser!

No build process or dependencies required - it's pure vanilla JavaScript.

## 📂 Project Structure
```
weather-dashboard/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── app.js              # Weather API logic and functionality
├── README.md           # Project documentation
└── screenshot.png      # App preview image
```

## 🎯 Key Features Breakdown

### API Integration
- **Current Weather Endpoint**: Fetches real-time weather data
- **5-Day Forecast Endpoint**: Retrieves weather predictions
- **Error Handling**: Manages 404 (city not found) and 401 (invalid API key) errors

### Data Management
- **localStorage**: Persists saved cities across sessions
- **State Management**: Tracks current city and saved cities array
- **Data Validation**: Prevents duplicate saves and enforces 5-city limit

### User Experience
- **Loading Indicators**: Spinner animation during API calls
- **Responsive Layout**: Adapts to all screen sizes
- **Intuitive Controls**: Clear search, save, and delete actions
- **Visual Feedback**: Hover states, animations, and color coding

## 💡 What I Learned

This project deepened my understanding of:

### JavaScript Concepts
- **Async/Await**: Managing asynchronous operations cleanly
- **Fetch API**: Making HTTP requests to external APIs
- **Error Handling**: Try-catch blocks and user-friendly error messages
- **Array Methods**: filter(), forEach(), slice(), includes()
- **Template Literals**: Dynamic HTML generation
- **Event Delegation**: Handling events on dynamically created elements

### API Integration
- Working with RESTful APIs
- API authentication with keys
- Parsing JSON responses
- Handling different API endpoints
- Rate limiting considerations

### Data Persistence
- localStorage API for client-side storage
- JSON.stringify() and JSON.parse()
- Managing data across browser sessions

### Git Workflow
- Meaningful commit messages
- Feature-based commits
- Clean repository structure

## 🔑 Code Highlights

### Async Weather Fetching
```javascript
async function getWeather(city) {
    try {
        let response = await fetch(`${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=imperial`);
        
        if (!response.ok) {
            throw new Error("City not found");
        }
        
        let data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    }
}
```

### Forecast Data Processing
```javascript
// Filter forecast data to get one reading per day at 12:00 PM
let dailyForecasts = data.list.filter(item => item.dt_txt.includes("12:00:00"));
dailyForecasts = dailyForecasts.slice(0, 5);
```

### Persistent Saved Cities
```javascript
function saveCity(cityName) {
    savedCities.push(cityName);
    localStorage.setItem("savedCities", JSON.stringify(savedCities));
    displaySavedCities();
}
```

## 🎨 Design Decisions

**Color Scheme**: Weather-themed blue palette
- Primary: `#4A90E2` (Sky Blue)
- Secondary: `#7FB3D5` (Light Blue)
- Accent: `#F5B041` (Sunny Yellow)
- Background gradient simulates sky/horizon

**Typography**: Clean, readable sans-serif fonts

**Layout**: Card-based design for weather information

**Icons**: Weather-appropriate emojis for visual clarity

## 🔮 Future Enhancements

- [ ] Hourly forecast (24-hour breakdown)
- [ ] Interactive weather maps
- [ ] Weather alerts and notifications
- [ ] Historical weather data
- [ ] Unit conversion (°C/°F toggle)
- [ ] Dark mode
- [ ] Geolocation for auto-detect
- [ ] Weather charts with Chart.js
- [ ] Share weather via social media
- [ ] PWA capabilities (offline support)

## 🧪 Testing

**Manual Testing Checklist:**
- [x] Search valid city names
- [x] Search invalid city names (error handling)
- [x] Empty search validation
- [x] API key validation
- [x] Save cities (max 5)
- [x] Delete saved cities
- [x] Click saved cities to load weather
- [x] Duplicate city prevention
- [x] localStorage persistence
- [x] Responsive design on mobile/tablet
- [x] Loading states display correctly

## 📱 Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 API Credits

Weather data provided by [OpenWeatherMap](https://openweathermap.org/)

## 👨‍💻 About the Developer

Built by Aswin as part of a comprehensive JavaScript learning path.

**Learning Journey:**
1. Daily Focus App - Basic DOM & localStorage
2. Mood Tracker - Arrays & data visualization
3. Money Tracker - Calculations & filtering
4. Study Tracker - Timers with setInterval
5. **Weather Dashboard - API integration & async operations**
 
**GitHub**: [@Ashxin](https://github.com/Ashxin)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**⭐ If you find this project helpful, please give it a star on GitHub!**

*Last updated: February 2026*