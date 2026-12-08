# Fabric Center — Tie Manufacturing Catalogue

Responsive product catalogue and admin workspace for a tie manufacturer.

## Project
- `frontend/`: React + Vite public website, product pages, catalogue and admin dashboard.
- `backend/`: Node.js + Express API, MongoDB models, JWT authentication and Cloudinary image uploads.

## Run locally
1. Install Node.js 20+ and MongoDB.
2. Backend: `cd backend && npm install`.
3. Copy `backend/example.env.env` to `backend/.env`; fill in MongoDB URI, JWT secret, admin email/password and Cloudinary credentials.
4. Start backend with `npm run dev` (default API: http://localhost:5000/api/v1).
5. In another terminal: `cd frontend && npm install`.
6. Copy `frontend/.env.example` to `frontend/.env`; run `npm run dev` (site: http://localhost:5173).
7. Admin login: http://localhost:5173/admin — credentials are the values in backend/.env.

## MongoDB collections
Exactly three application collections are used: `ties`, `catalogues`, and `companydetails`. Admin credentials are configured through environment variables and are not stored in a fourth collection.

## Product data and images
The local fallback data is in `frontend/src/data/tie.js`, `detail.js`, and `catalog.js`. Once the API returns records, API data takes precedence. Admin image uploads use Cloudinary; only the resulting secure URL and public ID are stored with the product/company record.

## Before production
Set `NODE_ENV=production`, use a strong unique `JWT_SECRET` and admin password, configure the production `CLIENT_URL` and `VITE_API_URL`, and add the Cloudinary credentials. Never commit a real `.env` file. Review demo fallback products and replace them with approved company data.
