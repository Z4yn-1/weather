# Weather App

A React TypeScript application for displaying weather information.

## Features

- Current weather display
- Search by city name
- Responsive design
- TypeScript support
- Modern React hooks

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api):
   - Go to https://openweathermap.org/api
   - Sign up for a free account
   - Generate an API key

3. Create a `.env` file in the root directory and add your API key:
```bash
# Copy the example file
cp env.example .env

# Edit .env and add your API key
REACT_APP_WEATHER_API_KEY=your_actual_api_key_here
```

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── common/         # Common UI components
│   ├── layout/         # Layout components
│   └── weather/        # Weather-specific components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
├── services/           # API services
├── assets/             # Static assets
├── App.tsx             # Main App component
└── index.tsx           # Entry point
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## API

This app uses the OpenWeatherMap API. You'll need to sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
