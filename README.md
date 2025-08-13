# GreenCart Project (Frontend + Backend)

This archive contains:

- `backend/` - Node.js + Express + MongoDB backend with the simulation endpoint implementing the proprietary company rules.
- `frontend/` - Minimal React (Vite) frontend scaffold with a simulation UI.

How to run backend:
1. cd backend
2. npm install
3. copy .env.example -> .env and set MONGODB_URI
4. npm run load:data
5. npm start

How to run frontend:
1. cd frontend
2. npm install
3. npm run dev

The backend simulation endpoint is: POST /api/simulate

Example body:
{
  "numberOfDrivers": 3,
  "routeStartTime": "09:00",
  "maxHoursPerDriverPerDay": 8
}
