# Disaster-Edu: Smart Disaster Preparedness & Education Platform

Disaster-Edu is an interactive, gamified web application designed to educate students, teachers, and administrators on emergency preparedness, virtual drills, and safety procedures. By combining interactive lessons, gamified assessments, real-time alerts simulation, and an AI tutor powered by Gemini, the platform makes safety education engaging, accessible, and actionable.

---

## 🌟 Key Features

*   **Student Dashboard**: View badges, points, current level, progress metrics, recent activities, and easily navigate to drills and lessons.
*   **Teacher & Admin Dashboards**: Track student completion rates, classroom analytics, performance charts (using Recharts), and manage user rosters.
*   **Virtual Drills & Simulations**: Step-by-step interactive response scenarios (e.g., Earthquake, Fire, Flood) to practice proper emergency actions.
*   **Gemini-Powered AI Assistant**: A smart safety assistant that answers disaster-related queries, explains terminology, and provides safety instructions in real-time.
*   **Gamified Quizzes**: Multi-category quizzes with point awards, progress tracking, and instant feedback.
*   **Learning Modules**: Educational content covering various types of natural and man-made disasters.
*   **Real-Time Simulation Alerts**: Simulated emergency warnings and step-by-step action guidelines.
*   **Emergency Contact Directory**: Quick cards for emergency hotlines and services.

---

## 🛠️ Tech Stack

### Frontend
*   **Core**: React 19, Vite
*   **Styling**: Tailwind CSS (v4), Framer Motion (for smooth transitions & animations), Lucide React (icons)
*   **Data Visualization**: Recharts
*   **Routing**: React Router DOM (v7)

### Backend
*   **Core**: Node.js, Express
*   **Database**: MongoDB (via Mongoose ODM)
*   **Authentication**: JSON Web Token (JWT) & bcryptjs (password hashing)
*   **AI Integration**: Google Generative AI SDK (`@google/generative-ai`)
*   **Dev Tools**: Nodemon (automatic server reload)

---

## 📂 Project Structure

```text
design-thinking/
├── disaster-edu-backend/      # Express API server
│   ├── controllers/           # Route handler controllers (Auth, AI, API)
│   ├── middleware/            # JWT validation middleware
│   ├── models/                # MongoDB Mongoose schemas
│   ├── routes/                # API route definitions
│   ├── .env                   # Environment configurations
│   ├── server.js              # Server entrypoint
│   └── package.json           # Backend dependencies and scripts
│
└── disaster-edu-frontend/     # Vite + React frontend
    ├── public/                # Static assets
    ├── src/
    │   ├── components/        # Reusable UI components (Buttons, Cards, etc.)
    │   ├── layouts/           # Dashboard Layout wrapper with sidebar
    │   ├── pages/             # Page views (Dashboard, AI Assistant, Quizzes, etc.)
    │   ├── App.jsx            # Routing and authentication wrapper
    │   └── main.jsx           # React app mountpoint
    ├── vite.config.js         # Vite dev configuration (with backend proxy)
    └── package.json           # Frontend dependencies and scripts
```

---

## 🚀 How to Run the Application

Follow these steps to run the application locally on your machine.

### Prerequisites
Make sure you have the following installed:
*   [Node.js](https://nodejs.org/) (version 18+ recommended)
*   [MongoDB](https://www.mongodb.com/try/download/community) (either installed locally or a MongoDB Atlas URI)

---

### Step 1: Set up the Backend Server

1. Navigate to the backend directory:
   ```bash
   cd disaster-edu-backend
   ```

2. Install the backend dependencies:
   ```bash
   npm install
   ```

3. Create/Configure the `.env` file in the root of `disaster-edu-backend/`. It should contain the following environment variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_uri_here
   JWT_SECRET=your_jwt_secret_key_here
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   *Note: If MongoDB isn't running, the server has a graceful fallback that allows you to bypass authentication in development mode using mock accounts.*

4. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend server will run on `http://localhost:5000`.

---

### Step 2: Set up the Frontend Application

1. Open a new terminal tab/window and navigate to the frontend directory:
   ```bash
   cd disaster-edu-frontend
   ```

2. Install the frontend dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The development server will spin up, typically at `http://localhost:5173`.

---

### Step 3: Access the Application

1. Open your browser and go to `http://localhost:5173`.
2. Navigate to the **Login** page.
3. For easy development and testing, you can use the **Mock Login Bypass**:
   *   **Role**: Select Student, Teacher, or Admin.
   *   **ID Number**: Any ID (e.g. `94827` for student, or `12345` for teacher/admin).
   *   **Password**: `mock123`
   *   *This will allow you to explore all dashboard views without having a full database or network setup.*
