# 🌤️ SkyCast

### Modern Weather Dashboard

A modern, responsive weather dashboard built with **Next.js, React, and TypeScript**, designed to make weather information easy to explore through a clean and intuitive interface.

SkyCast brings together current weather conditions, forecasts, air quality information, interactive maps, and weather insights in one application.

<p align="center">
  <a href="https://sky-cast-swart-rho.vercel.app/">
    <strong>🌐 Explore the Live Demo</strong>
  </a>
</p>

---

## ✨ Features

### 🌡️ Weather Information
- **Current Weather:** Explore current temperature and weather conditions.
- **Feels Like Temperature:** View the perceived temperature.
- **Weather Details:** Access information such as humidity and wind speed.
- **Daily Forecast:** Explore upcoming weather conditions.
- **7-Day Forecast:** View weather predictions for the next seven days.
- **Hourly Forecast:** Follow weather changes throughout the day.

### 🌍 Cities
- **City Search:** Search for cities and explore their weather information.
- **City Weather Details:** View weather information for individual cities.
- **Favorite Cities:** Keep track of selected cities.

### 🌫️ Air Quality
- Explore air quality information.
- View air quality indicators and related data.

### 🗺️ Weather Maps
- Explore weather information through interactive maps.
- View location-based weather information.

### 📊 Reports & Insights
- Explore weather insights and reports.
- Visualize weather data through charts and graphs.

### 🎨 User Experience
- Modern and clean interface.
- Dark and light themes.
- Responsive layouts for different screen sizes.
- Reusable and component-based UI structure.

### 🔐 Authentication
- Account functionality powered by Better Auth.
- Environment-based configuration for authentication secrets.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | Component-based UI development |
| TypeScript | Static typing and maintainable code |
| Tailwind CSS 4 | Utility-first styling |
| Lucide React | Interface icons |
| Recharts | Charts and data visualization |
| Leaflet | Interactive maps |
| React Leaflet | React integration for Leaflet |
| Better Auth | Authentication |
| Open-Meteo API | Weather and forecast data |

---

## 🏗️ Project Architecture

SkyCast follows a component-based architecture with a separation of responsibilities between application pages, reusable UI components, custom hooks, services, and TypeScript types.

```text
src/
├── app/
│   ├── (application routes and pages)
│   └── ...
├── components/
│   └── (reusable UI components)
├── hooks/
│   └── (custom React hooks)
├── services/
│   └── (API and application services)
└── types/
    └── (TypeScript definitions)

public/
├── Figma/
└── images/
```

---

## 🚀 Getting Started

Follow these steps to run SkyCast locally.

### Prerequisites

Make sure you have the following installed:

- Node.js 24 or later
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/nargestohidloo/SkyCast.git
```

### 2. Navigate to the project directory

```bash
cd SkyCast
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Configure environment variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Set a unique `BETTER_AUTH_SECRET` containing at least 32 characters.

For more information about account configuration, storage, and deployment requirements, see [ACCOUNTS.md](./ACCOUNTS.md).

### 5. Start the development server

```bash
npm run dev
```

### 6. Open the application

Visit:

```text
http://localhost:3000
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks TypeScript types |

---

## 🌐 Live Application

Experience SkyCast:

**[https://sky-cast-swart-rho.vercel.app/](https://sky-cast-swart-rho.vercel.app/)**

---

## 👩‍💻 Author

**Narges Tohidloo**

Frontend Developer

- GitHub: [@nargestohidloo](https://github.com/nargestohidloo)
- Repository: [nargestohidloo/SkyCast](https://github.com/nargestohidloo/SkyCast)

---

<p align="center">
  Built with passion, curiosity, and a love for creating modern web experiences. 💙
</p>
