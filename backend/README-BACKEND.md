# Backend (Node.js + Express + Sequelize + MySQL)

## Setup
- Copy `.env.example` to `.env` and edit DB credentials.
- Ensure MySQL server is running and DB exists.
- Place full `US_recipes.json` into `backend/data/US_recipes.json`.
- Install dependencies: `npm install`
- Seed DB: `node seed/seed.js`
- Start server: `node app.js` (or `npx nodemon app.js`)

## Notes
- The seed script converts numeric NaN to null before insertion.
- API runs on port from `.env` (default 4000).
