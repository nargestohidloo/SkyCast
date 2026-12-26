# 🌤️ SkyCast

### A Modern Weather Dashboard

**Explore the weather. Understand your world.**

SkyCast is a modern, responsive weather dashboard built with **Next.js, React, and TypeScript**. It brings essential weather information, air quality data, interactive maps, and insightful visualizations together in one clean and intuitive experience.

Whether you're checking current weather conditions, exploring forecasts for different cities, or analyzing weather trends, SkyCast makes it easy to access the information that matters.

<p align="center">
  <a href="https://sky-cast-swart-rho.vercel.app/">
    <strong>🌐 Explore SkyCast Live</strong>
  </a>
  &nbsp;·&nbsp;
  <a href="https://github.com/nargestohidloo/SkyCast">
    <strong>💻 View Source Code</strong>
  </a>
</p>

---

## ✨ Features

### 🌡️ Weather & Forecasts

- **Current Weather:** Get real-time weather conditions and temperature information.
- **Feels Like Temperature:** Understand how the weather actually feels.
- **Weather Details:** Explore humidity, wind speed, and other essential weather metrics.
- **Hourly Forecast:** Follow weather changes throughout the day.
- **Daily Forecast:** Explore upcoming weather conditions.
- **7-Day Forecast:** Plan ahead with a weekly weather overview.

### 🌍 City Explorer

- **City Search:** Find cities and explore their weather conditions.
- **City Details:** View detailed weather information for individual locations.
- **Favorite Cities:** Save and manage your preferred locations.
- **Active City Synchronization:** Keep your selected city consistent across relevant sections of the application.

### 🌫️ Air Quality

- Explore air quality information alongside weather conditions.
- View air quality indicators and related environmental data.

### 🗺️ Interactive Weather Maps

- Explore weather information through interactive maps.
- Navigate locations and discover location-based weather details.
- Search for cities directly from the map interface.

### 📊 Reports & Insights

- Explore weather reports and useful insights.
- Visualize weather information through interactive charts.
- Understand weather patterns through organized data presentation.

### ⚙️ Personalization & Accounts

- **Dark & Light Themes:** Switch between two visual themes.
- **Bilingual Interface:** Use SkyCast in English or Persian.
- **User Preferences:** Save preferences locally for guests and separately for signed-in users.
- **Account Management:** Optional email and password authentication.
- **Profile Settings:** Manage account profile information.
- **Security Settings:** Access account-related security options.
- **Responsive Design:** Enjoy a consistent experience across desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

SkyCast is built using modern web technologies, with a focus on maintainability, reusable components, and a responsive user experience.

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | Component-based UI development |
| TypeScript | Type safety and maintainable code |
| Tailwind CSS 4 | Utility-first styling |
| Lucide React | Interface icons |
| Recharts | Data visualization and charts |
| Leaflet | Interactive maps |
| React Leaflet | React integration for Leaflet |
| Open-Meteo API | Weather, forecast, and geocoding data |
| Better Auth | Authentication and account management |
| Neon PostgreSQL | Database and persistent account data |

---

## 🏗️ Project Structure

SkyCast uses a modular, component-based architecture to keep the application organized and easier to maintain.

```text
src/
├── app/          # Application routes and pages
├── components/   # Reusable UI components
├── hooks/        # Custom React hooks
├── services/     # API calls and application services
├── lib/          # Shared libraries and configuration
└── types/        # TypeScript type definitions

public/
├── Figma/
└── images/
```

The application separates UI components, data-fetching logic, reusable hooks, and shared types to make future development and maintenance easier.

---

## 🚀 Getting Started

Follow these steps to run SkyCast locally.

### Prerequisites

Make sure you have the following installed:

- Node.js 24.x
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

Weather browsing does not require an account or database configuration.

However, account features require a PostgreSQL database and a private authentication secret.

Copy the example environment file:

```bash
cp .env.example .env.local
```

Then configure the required variables:

```env
DATABASE_URL="your_postgresql_connection_string"
BETTER_AUTH_SECRET="your_private_auth_secret"
```

Replace the example values with your own credentials.

**Important:** Never commit `.env.local` or expose database credentials and authentication secrets publicly.

For more information about account configuration and deployment requirements, see [ACCOUNTS.md](./ACCOUNTS.md).

### 5. Start the development server

```bash
npm run dev
```

### 6. Open SkyCast

Visit:

```text
http://localhost:3000
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |

---

## 🌐 Live Demo

Experience SkyCast:

<p align="center">
  <a href="https://sky-cast-swart-rho.vercel.app/">
    <strong>https://sky-cast-swart-rho.vercel.app/</strong>
  </a>
</p>

---

## 👩‍💻 About the Developer

**Narges Tohidloo**  
Frontend Developer

SkyCast is my first project built with React and Next.js. I started this project to put my frontend development skills into practice, explore modern web technologies, and gain hands-on experience building a complete web application.

Throughout its development, I worked with component-based architecture, API integration, TypeScript, responsive design, authentication, and more.

### Connect with me

- **GitHub:** [@nargestohidloo](https://github.com/nargestohidloo)
- **Repository:** [nargestohidloo/SkyCast](https://github.com/nargestohidloo/SkyCast)

---

<p align="center">
  <strong>Built with passion, curiosity, and a love for learning. 💙</strong>
</p>
