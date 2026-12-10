# Everyday E-commerce

A full-stack e-commerce demo with a responsive React storefront and a Node.js API.

## Run locally

Requirements: Node.js and npm.

```powershell
cd frontend
npm install
npm run dev:all
```

Open the storefront at http://localhost:5173. The same command starts the API at http://localhost:5000.

## Demo account

- Email: `demo@eshop.com`
- Password: `Demo1234!`

You can also create an account from the login page. Accounts are stored in the backend's local SQLite database.

## Project layout

- `frontend/` — React, TypeScript, Vite storefront
- `backend/` — Express API, SQLite, authentication, and checkout

For production, create `backend/.env` from `backend/.env.example` and set a strong random `JWT_SECRET`. Do not commit `.env` files or local database files.

See [frontend/README.md](frontend/README.md) for frontend features and screenshots.
