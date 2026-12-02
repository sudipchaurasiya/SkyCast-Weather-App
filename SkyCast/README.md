
# SkyCast – Multi-Page Weather Application

## Project Overview

SkyCast is a responsive multi-page weather application developed using React. It allows users to check current weather information for different cities around the world.

The application displays temperature, humidity, and weather conditions. Users can also change the temperature unit between Celsius and Fahrenheit.

## Technologies Used

- React.js
- React Router
- JavaScript
- HTML5
- CSS3
- Open-Meteo Weather API
- Browser Local Storage

## API Information

This project uses the Open-Meteo API to retrieve weather information.

API endpoint:

https://api.open-meteo.com/v1/forecast

The application sends latitude and longitude values for the selected city and retrieves:

- Temperature
- Relative humidity
- Weather conditions
- Day and night information
- Local observation time

Open-Meteo does not require an API key for this project.

## Main Features

1. Responsive weather dashboard.
2. Home, About, and Contact pages.
3. Navigation using React Router.
4. Weather information for five global cities.
5. Automatic weather fetching when the homepage opens.
6. Celsius and Fahrenheit temperature selection.
7. Local Storage for saving the temperature preference.
8. Accessible contact form with required fields.

## Installation and Setup

Make sure Node.js and npm are installed.

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

Open the project folder:

```bash
cd YOUR-REPOSITORY
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Environment Variables

No environment variables or API keys are required for this project.

## Project Routes

- `/` – Weather Homepage
- `/about` – About SkyCast
- `/contact` – Contact Form

## Local Storage

The application saves the selected temperature unit using the browser's Local Storage.

Storage key:

`temperatureUnit`

Possible values:

- `C`
- `F`

## Contact Form Note

The contact form demonstrates frontend form validation. It does not send messages to a backend server or email service.

## Author

Sudip Kumar Chaurasiya

Model Institute of Technology
