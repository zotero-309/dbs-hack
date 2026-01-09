# DBS Banking Hackathon Project

A full-stack banking dashboard application built with React + Express + Supabase.

## 🚀 Quick Start

### Prerequisites

*   Node.js >= 18.0.0
*   npm

### 1\. Install Dependencies

```
# Install all dependencies (root, backend, frontend)
npm run install:all
```

### 2\. Environment Setup

**Backend** - Create `backend/.env`:

```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
PORT=3001
```

**Frontend** - Create `frontend/.env`:

```
VITE_API_URL=http://localhost:3001
```

### 3\. Run Development Servers

```
# Run both backend and frontend concurrently
npm run dev

# Or run separately:
npm run dev:backend   # Backend on http://localhost:3001
npm run dev:frontend  # Frontend on http://localhost:5173
```

## 📁 Project Structure

```
hackthon-p1/
├── backend/               # Express.js API
│   ├── authentication/    # Auth routes & handlers
│   ├── server.js         # Main server file
│   └── .env              # Backend environment variables
│
├── frontend/             # React + Vite app
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── pages/        # Page components
│   │   ├── routes/       # Route configuration
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utility functions
│   │   ├── api.js        # API functions
│   │   ├── App.tsx       # Root component
│   │   └── main.tsx      # Entry point (axios config)
│   └── .env              # Frontend environment variables
│
└── package.json          # Root package.json with scripts
```

## 🛠 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run both frontend & backend concurrently |
| `npm run dev:backend` | Run backend only (port 3001) |
| `npm run dev:frontend` | Run frontend only (port 5173) |
| `npm run install:all` | Install all dependencies |
| `npm run build` | Build frontend for production |
| `npm run lint` | Lint frontend code |

## 🔐 Authentication

The app uses Supabase Auth with the following roles:

*   **customer** - Regular bank customer
*   **teller** - Bank teller
*   **manager** - Branch manager
*   **admin** - System administrator

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/signin` | Login user |
| POST | `/api/auth/signout` | Logout user |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/health` | Health check |

## 🎨 Tech Stack

**Frontend:**

*   React 19 + TypeScript
*   Vite (build tool)
*   Tailwind CSS 4
*   shadcn/ui components
*   React Router 7
*   Axios (HTTP client)
*   Recharts (charts)

**Backend:**

*   Express.js 5
*   Supabase (Auth & Database)
*   Nodemon (dev server)

## 💡 Development Tips

1.  **Hot Reload**: Both servers auto-reload on file changes
2.  **Auth Token**: Stored in localStorage as `auth_token`
3.  **Theme**: Persisted in cookies, supports light/dark + color themes
4.  **Protected Routes**: Wrap with `<ProtectedRoute>` component

## 🐛 Troubleshooting

**Backend keeps restarting?**

*   Check `backend/nodemon.json` - it should only watch backend files

**API 404 errors?**

*   Clear Vite cache: `rm -rf frontend/node_modules/.vite`
*   Hard refresh browser (Cmd+Shift+R)

**CORS errors?**

*   Ensure backend CORS is set to `http://localhost:5173`