# 🌤️ SkyCast

### Modern Weather Dashboard

**Explore the weather. Understand your world.**

SkyCast is a modern, responsive weather dashboard built with **Next.js, React, and TypeScript**. It brings weather forecasts, air quality information, interactive maps, city exploration, and weather insights together in one place.

Designed with a clean interface and a focus on user experience, SkyCast makes it easy to explore weather conditions across different locations.

\<p align="center">
&#x20; \<a href="[https://sky-cast-swart-rho.vercel.app/](https://sky-cast-swart-rho.vercel.app/)">
&#x20;   \<strong>🌐 Explore Live Demo\</strong>
&#x20; \</a>
&#x20; \&nbsp; · \&nbsp;
&#x20; \<a href="[https://github.com/nargestohidloo/SkyCast](https://github.com/nargestohidloo/SkyCast)">
&#x20;   \<strong>💻 View Repository\</strong>
&#x20; \</a>
\</p>

---

## 📸 Preview

\<!-- Add your actual SkyCast screenshots here -->

\<p align="center">
&#x20; \<img src="public/Figma/home.png" alt="SkyCast Home Dashboard" width="100%" />
\</p>

---

## ✨ Features

### 🌡️ Weather & Forecasts

- Current weather conditions and temperature.
- Feels-like temperature, humidity, and wind information.
- Hourly weather forecasts.
- 7-day weather forecasts.
- Sunrise and sunset information.

### 🌍 City Explorer

- Search for cities around the world.
- Explore detailed weather information for individual cities.
- Save and manage favorite cities.
- Keep track of recently viewed cities.
- Synchronize the active city across relevant sections.

### 🌫️ Air Quality & UV Index

- Explore air quality information.
- View European Air Quality Index (European AQI).
- Monitor UV index levels.
- Get environmental condition indicators.

### 🗺️ Interactive Weather Maps

- Explore locations through interactive maps.
- Search for cities directly from the map.
- View location-based weather information.
- Navigate geographical locations.

### 📊 Reports & Insights

- Visualize weather data through interactive charts.
- Explore daily temperature variations.
- Identify the warmest and coldest days.
- Review precipitation totals and UV index information.
- Explore daily weather breakdowns.

### ⚙️ Personalization & Accounts

- English and Persian language support.
- Dark and light themes.
- Responsive layouts for desktop, tablet, and mobile.
- Browser-based preferences for guest users.
- Account-scoped preferences for authenticated users.
- Email and password authentication.
- Profile and security settings.
- Two-factor authentication support.
- Session management.

---

## 🛠️ Tech Stack

| Technology      | Purpose                                  |
| --------------- | ---------------------------------------- |
| Next.js 16      | React framework and application routing  |
| React 19        | UI development                           |
| TypeScript      | Static typing                            |
| Tailwind CSS 4  | Styling and responsive layouts           |
| Lucide React    | Interface icons                          |
| Recharts        | Data visualization                       |
| Leaflet         | Interactive maps                         |
| React Leaflet   | Map integration with React               |
| Open-Meteo API  | Weather, air quality, and geocoding data |
| Better Auth     | Authentication                           |
| Neon PostgreSQL | Database                                 |

---

## 🏗️ Project Structure

```text
src/
├── app/          # Application routes and pages
├── components/   # Reusable UI components
├── hooks/        # Custom React hooks
├── i18n/         # Internationalization
├── lib/          # Shared libraries and configuration
├── services/     # API and application services
└── types/        # TypeScript definitions

public/
├── Figma/
└── images/
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 24.x
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/nargestohidloo/SkyCast.git
```

### 2. Navigate to the project

```bash
cd SkyCast
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Configure environment variables

Weather browsing works without an account.

Account features require a PostgreSQL database and a private authentication secret.

Copy the example environment file:

```bash
cp .env.example .env.local
```

Configure your own credentials:

```env
DATABASE_URL="your_postgresql_connection_string"
BETTER_AUTH_SECRET="your_private_auth_secret"
```

For additional account setup and deployment information, see [ACCOUNTS.md](./ACCOUNTS.md).

**Important:** Never commit `.env.local` or expose private credentials.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command             | Description                  |
| ------------------- | ---------------------------- |
| `npm run dev`       | Start the development server |
| `npm run build`     | Create a production build    |
| `npm run start`     | Start the production server  |
| `npm run lint`      | Run ESLint                   |
| `npm run typecheck` | Check TypeScript types       |

---

## 🧪 Testing

SkyCast includes automated end-to-end testing with **Playwright**, alongside code quality and type-checking workflows.

---

## 🌐 Live Demo

\<p align="center">   \<a href="[https://sky-cast-swart-rho.vercel.app/](https://sky-cast-swart-rho.vercel.app/)">     \<strong>[https://sky-cast-swart-rho.vercel.app/](https://sky-cast-swart-rho.vercel.app/)\</strong>   \</a> \</p>

---

## 👩‍💻 About the Developer

**Narges Tohidloo**
Frontend Developer

SkyCast is my first project built with React and Next.js.

I created it to challenge myself, put my frontend development knowledge into practice, and gain hands-on experience with modern web technologies.

Building SkyCast gave me the opportunity to work with APIs, reusable components, TypeScript, responsive interfaces, authentication, and application architecture.

### Connect with me

- GitHub: [@nargestohidloo](https://github.com/nargestohidloo)
- Repository: [SkyCast](https://github.com/nargestohidloo/SkyCast)

---

\<p align="center">
&#x20; \<strong>Built with passion, curiosity, and a love for creating. 💙\</strong>
\</p>
