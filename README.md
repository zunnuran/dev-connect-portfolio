# Portfolio Application - Separated Frontend & Backend

This portfolio application has been restructured for separate deployment of frontend and backend components.

## Architecture

### Frontend (React + TypeScript)
- **Location**: `./frontend/`
- **Framework**: React 18 with Vite
- **Deployment**: Static site (Vercel, Netlify, etc.)
- **Port**: 3000 (development)

### Backend (Node.js + Express)
- **Location**: `./backend/`
- **Framework**: Express.js with TypeScript
- **Deployment**: Server hosting (Railway, Render, etc.)
- **Port**: 5000 (configurable via PORT env var)

## Development Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Backend Development
```bash
cd backend
npm install
npm run dev
```

The backend will start on `http://localhost:5000` with the following endpoints:
- `GET /health` - Health check
- `GET /api/projects/featured` - Featured projects
- `GET /api/testimonials` - Testimonials
- `POST /api/contacts` - Contact form submissions
- `POST /api/chat` - AI chatbot

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000` and automatically connect to the backend.

## Environment Variables

### Backend (.env)
```
PORT=5000
FRONTEND_URL=http://localhost:3000
OPENAI_API_KEY=your_openai_api_key_here
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## Production Deployment

### Frontend (Static Site)
1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `dist/` folder to your static hosting provider
3. Set environment variable: `VITE_API_URL=https://your-backend-url.com`

### Backend (Server)
1. Build the backend:
   ```bash
   cd backend
   npm run build
   ```
2. Deploy to your server hosting provider
3. Set environment variables for production

## Key Features

- **CORS**: Configured for cross-origin requests between frontend and backend
- **Environment-based API URLs**: Frontend adapts to different backend URLs
- **Health Check**: Backend includes `/health` endpoint for monitoring
- **Type Safety**: Shared types between frontend and backend via `shared/` directory
- **Hot Reload**: Both frontend and backend support hot reloading in development

## API Communication

The frontend automatically detects the backend URL from environment variables:
- Development: `http://localhost:5000`
- Production: Set via `VITE_API_URL` environment variable

All API requests include credentials for session management and are CORS-enabled for cross-domain communication.