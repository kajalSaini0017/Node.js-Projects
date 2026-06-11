# Node.js Mini Projects

A collection of 5 beginner-friendly Node.js command-line projects that demonstrate various concepts like file handling, APIs, interactive CLI, and data fetching.

## Projects Overview

### 1. CLI File Creation App
**Location:** `CLI file creation App/`

A simple command-line utility to create files with user-provided content.

**Features:**
- Prompts user to enter a file name
- Takes input content from the user
- Creates a file with the provided content in the project directory

**How to Run:**
```bash
cd "CLI file creation App"
node script.js
```

**Technologies Used:**
- `fs` module (file system operations)
- `readline` module (user input)
- `path` module (file path handling)

---

### 2. CLI Todo Project
**Location:** `CLI Todo Project/`

A simple command-line todo list manager with add, view, and exit options.

**Features:**
- Add new tasks to your todo list
- View all added tasks
- Interactive menu-driven interface
- Stores tasks in memory during the session

**How to Run:**
```bash
cd "CLI Todo Project"
node app.js
```

**Menu Options:**
- Option 1: Add a new task
- Option 2: View all tasks
- Option 3: Exit the application

**Technologies Used:**
- `readline` module (interactive CLI interface)
- Array operations for task management

---

### 3. Currency Converter App
**Location:** `Currency Converter App/`

A real-time currency converter using the Exchange Rate API.

**Features:**
- Convert any currency to another currency
- Real-time exchange rates from the Exchange Rate API
- Supports all major world currencies (USD, INR, EUR, GBP, JPY, etc.)
- Colored terminal output using chalk

**How to Run:**
```bash
cd "Currency Converter App"
node Script.js
```

**Usage:**
1. Enter the base currency code (e.g., USD, INR, EUR)
2. Enter the amount to convert
3. Enter the target currency code
4. Get the converted amount instantly

**Technologies Used:**
- `https` module (API calls)
- `readline` module (user input)
- `chalk` module (colored output)
- Exchange Rate API (v6)

---

### 4. Random Joke App
**Location:** `Random Joke App/`

Fetches and displays random jokes from the internet.

**Features:**
- Fetches random jokes from the Official Joke API
- Displays joke type, setup, and punchline
- Colored output for better readability
- Error handling for API failures

**How to Run:**
```bash
cd "Random Joke App"
node script.js
```

**Technologies Used:**
- `https` module (API calls)
- `chalk` module (colored output)
- Official Joke API (free API)

---

### 5. Weather App
**Location:** `Weather App/`

Displays current weather information for any city in the world.

**Features:**
- Search weather by city name
- Shows temperature in Celsius
- Displays weather description, humidity, and wind speed
- Colorful formatted output
- Error handling for invalid cities

**How to Run:**
```bash
cd "Weather App"
node script.js
```

**Usage:**
1. Enter a city name (e.g., London, New York, Delhi)
2. View the current weather information including:
   - Temperature
   - Weather description
   - Humidity percentage
   - Wind speed

**Technologies Used:**
- `readline/promises` module (async user input)
- `chalk` module (colored output)
- Fetch API (weather data)
- OpenWeatherMap API

---

## Requirements

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

## Installation

1. Clone or download the project folder
2. Navigate to the main folder:
   ```bash
   cd "Node js Mini Projects"
   ```

## Dependencies

Some projects use external packages. To install them, run:
```bash
npm install chalk
```

**Note:** Projects use `chalk` for colored output. Install it if not already present.

## Project Structure

```
Node js Mini Projects/
├── CLI file creation App/
│   └── script.js
├── CLI Todo Project/
│   └── app.js
├── Currency Converter App/
│   └── Script.js
├── Random Joke App/
│   └── script.js
├── Weather App/
│   └── script.js
└── README.md
```

## Learning Outcomes

These projects help you learn:
- ✅ File system operations using `fs` module
- ✅ User input handling with `readline` module
- ✅ Making API calls with `https` module
- ✅ Working with JSON data
- ✅ Building interactive CLI applications
- ✅ Error handling and try-catch blocks
- ✅ Async/await patterns
- ✅ Using external npm packages

## API Keys Used

- **Currency Converter:** Exchange Rate API (free tier)
- **Random Joke:** Official Joke API (no key required)
- **Weather App:** OpenWeatherMap API (requires API key - already configured)

## Tips

- Each project can be run independently
- Modify the source code to add new features
- Experiment with different inputs and API parameters
- Use `node --version` to verify Node.js installation

## Future Enhancements

- Add persistent storage (databases) for todo items
- Implement user authentication
- Add more weather details (forecast, air quality)
- Support multiple languages in apps
- Add configuration files for customization

---

**Happy Coding! 🚀**
