# GreenCart Backend (Node.js + Express + MongoDB)

## Setup
1. Copy `.env.example` -> `.env` and set `MONGODB_URI`
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Load sample data:
   ```bash
   npm run load:data
   ```
4. Start server:
   ```bash
   npm run dev
   ```
API endpoints:
- CRUD: /api/drivers, /api/routes, /api/orders
- Simulation: POST /api/simulate

Simulation input example:
```json
{
  "numberOfDrivers": 3,
  "routeStartTime": "09:00",
  "maxHoursPerDriverPerDay": 8
}
```
