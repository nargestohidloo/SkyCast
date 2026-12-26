# 🌤️ SkyCast

### Modern Weather Dashboard

**Explore the weather. Understand your world.**

SkyCast is a modern, responsive weather dashboard built with **Next.js, React, and TypeScript**.

It brings together weather forecasts, air quality information, interactive maps, city exploration, and weather insights in one application.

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

\<p align="center">
&#x20; \<img
&#x20;   src="[https://github.com/user-attachments/assets/d9799c89-6be5-4dc0-b4fe-049c33ef95fe](https://github.com/user-attachments/assets/d9799c89-6be5-4dc0-b4fe-049c33ef95fe)"
&#x20;   alt="SkyCast Dashboard Preview"
&#x20;   width="700"
&#x20; />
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

- European Air Quality Index (European AQI).
- Current UV index information.
- Hourly air quality information.
- Environmental condition indicators.

### 🗺️ Interactive Weather Maps

- Explore locations through interactive maps.
- Search for cities directly from the map.
- View location-based weather information.
- Navigate geographical locations.

### 📊 Reports & Insights

- Interactive weather charts.
- Daily temperature variations.
- Warmest and coldest days.
- Precipitation summaries.
- Peak UV index information.
- Daily weather breakdowns.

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
└── images/       # Static images and assets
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
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Note:** Weather features can be explored without an account. Account and authentication features require database and authentication environment variables to be configured locally.

Never commit private credentials or environment files to GitHub.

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

## 🧪 Testing & Continuous Integration

SkyCast uses **Playwright** for end-to-end testing.

The GitHub Actions CI workflow validates the application through:

- Application TypeScript checks.
- End-to-end test TypeScript checks.
- ESLint.
- Production build.
- Playwright end-to-end tests.

---

## 🌐 Live Demo

\<p align="center">   \<a href="[https://sky-cast-swart-rho.vercel.app/](https://sky-cast-swart-rho.vercel.app/)">     \<strong>Explore SkyCast →\</strong>   \</a> \</p>

---

## 👩‍💻 About the Developer

**Narges Tohidloo**
Frontend Developer

SkyCast is my first project built with React and Next.js.

I created it to challenge myself, put my frontend development knowledge into practice, and gain hands-on experience with modern web technologies.

Throughout this project, I worked with APIs, reusable components, TypeScript, responsive interfaces, authentication, and application architecture.

### Connect with me

- GitHub: [@nargestohidloo](https://github.com/nargestohidloo)
- Project: [SkyCast Repository](https://github.com/nargestohidloo/SkyCast)

---

\<p align="center">
&#x20; \<strong>Built with passion, curiosity, and a love for creating. 💙\</strong>
\</p>
