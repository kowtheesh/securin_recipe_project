# Securin - Recipe Data Collection & API (MySQL) - Combined Repo

This repository contains a full working implementation (backend + frontend) for the Securin assignment:
- Backend: Node.js + Express + Sequelize ORM + MySQL
- Frontend: React (Create React App style) + Material-UI + Tailwind via CDN

**What's included**
- `backend/` — Express API, Sequelize models, seed script to import `US_recipes.json` (you must place the JSON file there before seeding).
- `frontend/` — React app that consumes the API and provides table, filters, drawer details.
- `sql/schema.sql` — MySQL schema (table creation).
- `README` includes setup and GitHub upload steps.

**Important**: Place the full `US_recipes.json` into `backend/data/US_recipes.json` before running the seed script. A small sample is included for testing.

## Quick local setup (Linux / macOS / WSL)

### 1) MySQL
- Install MySQL and create a database (example `recipes_db`).
- Create a user and grant privileges, or use root for local testing.

Example:
```sql
CREATE DATABASE recipes_db;
CREATE USER 'recipes_user'@'localhost' IDENTIFIED BY 'yourpassword';
GRANT ALL PRIVILEGES ON recipes_db.* TO 'recipes_user'@'localhost';
FLUSH PRIVILEGES;
```

### 2) Backend setup
```bash
cd backend
cp .env.example .env   # edit DB credentials
npm install
# Place your full US_recipes.json at backend/data/US_recipes.json (replace sample)
node seed/seed.js      # seeds DB (reads data/US_recipes.json)
node app.js            # starts server on port 4000 by default
```

API endpoints:
- `GET /api/recipes?page=1&limit=10` — paginated, sorted by rating desc
- `GET /api/recipes/search?title=pie&cuisine=Italian&rating=>=4.5&total_time=<=120&calories=<=400`

### 3) Frontend setup
```bash
cd frontend
npm install
npm start
```
Frontend default expects backend at `http://localhost:4000`.

### 4) Upload to GitHub (commands example)
```bash
# from project root
git init
git add .
git commit -m "Initial commit - Securin recipe project"
# create a repo on GitHub (via website) then:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

See `backend/README-BACKEND.md` and `frontend/README-FRONTEND.md` for more details.
