# Fabric Center — Tie Catalogue

Responsive tie catalogue and admin workspace for Fizaul Fabric, Mahvish Fabric and Saurabh Fabric.

## Project
- `frontend/`: React + Vite public website, product pages, catalogue and admin dashboard.
- `backend/`: Node.js + Express API, MongoDB models, JWT authentication and Cloudinary image uploads.

## Run locally
1. Install Node.js 20+ and MongoDB.
2. Backend: `cd backend && npm install`.
3. Copy `backend/example.env.env` to `backend/.env`; configure MongoDB URI, JWT secret, admin credentials and Cloudinary credentials.
4. Start backend with `npm run dev` (default API: http://localhost:5000/api/v1).
5. In another terminal: `cd frontend && npm install`.
6. Copy `frontend/.env.example` to `frontend/.env`; run `npm run dev` (site: http://localhost:5173).
7. Admin login: http://localhost:5173/admin — credentials are the values in backend/.env.

## Seed the live MongoDB database
The seed is run from the backend and writes directly to the MongoDB database configured by `MONGODB_URI`.

```bash
cd backend
npm install
npm run seed
```

The script creates 27 starter tie styles across school/uniform, corporate, satin, jacquard/woven, printed/pattern, custom logo, bow, zipper, clip-on, ascot and event categories. It also creates one quotation-on-request catalogue entry per tie and updates the public company display name to **Fizaul Fabric | Mahvish Fabric | Saurabh Fabric**.

The seed is safe to re-run: stable slugs and catalogue codes are used, and existing seeded product/catalogue records are not overwritten. Review the output summary after execution.

## Important product-data accuracy
Seed records are starter catalogue entries, not proof of exact stock or approved manufacturing specifications. No prices, material compositions, production MOQs or product photo URLs are invented. Prices display as **On request**. Upload the actual approved product photographs in Admin and confirm dimensions, fabric composition, construction, logo method and order quantities before publishing them as confirmed specifications.

## MongoDB collections
The application uses three collections: `ties`, `catalogues`, and `companydetails`. Admin credentials are configured through environment variables and are not stored in a fourth collection.

## SEO
The frontend includes branded page titles/descriptions, canonical URLs, Open Graph/Twitter metadata, Organization structured data, `robots.txt` and a sitemap listing the homepage, catalogue and seeded product routes. Product route metadata is also updated client-side. Because this is a React single-page app, server-side rendering or prerendering may still be needed for consistently rendered per-product metadata in crawlers that do not execute JavaScript.

## Before production
Set `NODE_ENV=production`, use a strong unique `JWT_SECRET` and admin password, configure the production `CLIENT_URL` and `VITE_API_URL`, and add Cloudinary credentials. Never commit a real `.env` file. Verify all contact details, product images, dimensions, material claims and commercial terms with the business before publishing.
