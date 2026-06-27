# TaskFlow — Task Tracker Web Application

A modern, production-quality **Task Management Dashboard** built with the **MERN Stack**. TaskFlow provides a beautiful SaaS-like experience with glassmorphism UI, dark mode, real-time CRUD operations, search, filters, sorting, pagination, and task statistics.

![TaskFlow Dashboard](./screenshots/dashboard.png)

---

## Features

### Core Features
- Create, Read, Update, and Delete tasks
- Instant UI updates without page refresh
- Form validation with error messages
- Character counter for task descriptions

### Dashboard & UI
- Modern glassmorphism design with Framer Motion animations
- Responsive layout (Desktop, Tablet, Mobile)
- Dark mode toggle with persistent preference
- Task statistics cards (Total, Pending, In Progress, Completed)
- Completion progress bar
- Skeleton loader and loading spinner
- Empty state illustration

### Search & Filter
- Search tasks by title or description
- Filter by status (Pending, In Progress, Completed)
- Filter by priority (Low, Medium, High)
- Sort by Newest, Oldest, Due Date, or Priority
- Pagination for large task lists

### Notifications
- Toast notifications for all CRUD operations
- Delete confirmation modal

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React.js (Vite), Tailwind CSS       |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB Atlas                       |
| HTTP Client| Axios                               |
| Icons      | React Icons                         |
| Notifications | React Toastify                   |
| Animations | Framer Motion                       |

---

## Folder Structure

```
task-tracker/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   └── taskController.js     # Business logic
│   ├── middleware/
│   │   └── errorHandler.js       # Error handling
│   ├── models/
│   │   └── Task.js               # Mongoose schema
│   ├── routes/
│   │   └── taskRoutes.js         # API routes
│   ├── .env                      # Environment variables
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Entry point
│
├── frontend/
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── SkeletonLoader.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskStats.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js            # Axios API service
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

---

## Installation

### Prerequisites
- Node.js v18+ and npm
- MongoDB Atlas account (free tier works)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/task-tracker.git
cd task-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (or copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/task-tracker?retryWrites=true&w=majority
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running the Application

### Start Backend (Development)

```bash
cd backend
npm run dev
```

Server runs at: `http://localhost:5000`

### Start Frontend (Development)

```bash
cd frontend
npm run dev
```

App runs at: `http://localhost:5173`

---

## Environment Variables

### Backend (`backend/.env`)

| Variable   | Description                        | Example                          |
|------------|------------------------------------|----------------------------------|
| `PORT`     | Server port                        | `5000`                           |
| `MONGO_URI`| MongoDB Atlas connection string    | `mongodb+srv://...`              |

### Frontend (`frontend/.env`)

| Variable       | Description          | Example                      |
|----------------|----------------------|------------------------------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api`  |

---

## API Documentation

Base URL: `http://localhost:5000/api`

### Tasks

| Method | Endpoint              | Description              | Status Codes   |
|--------|-----------------------|--------------------------|----------------|
| POST   | `/tasks`              | Create a new task        | 201, 400, 500  |
| GET    | `/tasks`              | Get all tasks            | 200, 500       |
| GET    | `/tasks/:id`          | Get task by ID           | 200, 404, 500  |
| PUT    | `/tasks/:id`          | Update a task            | 200, 404, 500  |
| DELETE | `/tasks/:id`          | Delete a task            | 200, 404, 500  |
| GET    | `/tasks/stats/summary`| Get task statistics      | 200, 500       |

### Query Parameters (GET `/tasks`)

| Parameter  | Type   | Description                              |
|------------|--------|------------------------------------------|
| `search`   | string | Search in title and description          |
| `status`   | string | Filter by status                         |
| `priority` | string | Filter by priority                       |
| `sort`     | string | `newest`, `oldest`, `dueDate`, `priority`|
| `page`     | number | Page number (default: 1)                 |
| `limit`    | number | Items per page (default: 10)             |

### Task Schema

```json
{
  "title": "string (required)",
  "description": "string (required)",
  "priority": "Low | Medium | High (default: Medium)",
  "status": "Pending | In Progress | Completed (default: Pending)",
  "dueDate": "date (required)",
  "createdAt": "auto-generated",
  "updatedAt": "auto-generated"
}
```

### Example Requests

**Create Task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the MERN task tracker app",
    "priority": "High",
    "status": "Pending",
    "dueDate": "2026-07-15"
  }'
```

**Get Tasks with Filters:**
```bash
curl "http://localhost:5000/api/tasks?status=Pending&sort=dueDate&page=1&limit=10"
```

---

## Deployment

### MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user with read/write permissions
3. Whitelist IP addresses (use `0.0.0.0/0` for cloud deployment)
4. Copy the connection string to your backend `.env`

### Backend — Render

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Root Directory:** `task-tracker/backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     - `PORT` = `5000`
     - `MONGO_URI` = your MongoDB Atlas connection string
5. Deploy and copy your Render URL (e.g., `https://task-tracker-api.onrender.com`)

### Frontend — Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import your GitHub repository
3. Configure:
   - **Root Directory:** `task-tracker/frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variable:**
     - `VITE_API_URL` = `https://your-render-app.onrender.com/api`
4. Deploy

### Post-Deployment Checklist

- [ ] MongoDB Atlas IP whitelist includes Render's IP
- [ ] Backend health check: visit your Render URL
- [ ] Frontend `.env` points to production API URL
- [ ] CORS is enabled on backend (already configured)

---

## Screenshots

| Dashboard | Dark Mode | Task Form |
|-----------|-----------|-----------|
| ![Dashboard](./screenshots/dashboard.png) | ![Dark Mode](./screenshots/dark-mode.png) | ![Task Form](./screenshots/task-form.png) |

> Add your screenshots to the `screenshots/` folder after running the app.

---

## GitHub Push Commands

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: TaskFlow MERN Task Tracker"

# Add remote
git remote add origin https://github.com/your-username/task-tracker.git

# Push to main branch
git branch -M main
git push -u origin main
```

---

## Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `MongoServerError: bad auth` | Wrong MongoDB credentials | Verify username/password in `MONGO_URI` |
| `MongoNetworkError` | IP not whitelisted | Add your IP (or `0.0.0.0/0`) in Atlas Network Access |
| `CORS error` in browser | Frontend URL not allowed | Backend already uses `cors()` — ensure API URL is correct |
| `Network Error` from Axios | Backend not running | Start backend with `npm run dev` |
| `VITE_API_URL is undefined` | Missing frontend `.env` | Create `frontend/.env` with `VITE_API_URL` |
| Blank page after deploy | Wrong API URL in production | Set `VITE_API_URL` in Vercel environment variables |
| Render cold start delay | Free tier spins down | First request may take 30–60 seconds |
| `CastError: Invalid task ID` | Malformed MongoDB ObjectId | Ensure valid 24-char hex ID in URL |
| Port already in use | Another process on port 5000 | Change `PORT` in `.env` or kill the process |

---

## License

MIT License — feel free to use this project for learning and portfolio purposes.

---

Built with the MERN Stack by a passionate developer.
