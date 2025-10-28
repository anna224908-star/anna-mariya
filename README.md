# Book Inventory (Fullstack)

This workspace contains a Node.js + Express + MongoDB backend and a React (Vite) frontend for a simple book inventory.

Backend (carries the API):
- Folder: `backend`
- Start: create `.env` (copy from `.env.example`) and set `MONGO_URI`

Frontend (client):
- Folder: `client`

Quick start (PowerShell):

# Backend
cd "c:/Users/Student/Desktop/anna mariya/backend"
npm install
# create .env from .env.example and set MONGO_URI
npm run dev

# Frontend
cd "c:/Users/Student/Desktop/anna mariya/client"
npm install
npm run dev

The frontend expects the backend at `http://localhost:5000/api`. You can change this by setting `REACT_APP_API_URL` when running the client.

Single-file frontend
--------------------
If you prefer a single-file UI you can use `client/single.html`. It uses Bootstrap and plain JavaScript to talk to the same API at `http://localhost:5000/api`.

Usage:

Open `client/single.html` in a browser (after starting the backend) or run a simple static server to serve it. You can also point it to a different API base URL by setting `window.setApiUrl('<url>')` in the browser devtools before the script runs (or edit the `API` variable at the top of the file).
