# Soil Bearing Capacity — Frontend

React + Vite frontend for the Soil Bearing Capacity Django REST API.

## Prerequisites

- Node.js 18+ — https://nodejs.org
- Your Django backend running at `http://localhost:8000`

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens at http://localhost:3000)
npm run dev
```

## Backend CORS

Make sure your Django backend allows requests from `http://localhost:3000`.
In `config/settings.py`, ensure:

```python
INSTALLED_APPS = [
    ...
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # must be first
    ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

Install if needed: `pip install django-cors-headers`

## API Base URL

The frontend talks to `http://localhost:8000/api` by default.
To change it, edit the `API_BASE` constant at the top of `src/App.jsx`.

## Build for Production

```bash
npm run build
# Output goes to dist/
```
