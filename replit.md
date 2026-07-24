# CropAI — AI-Powered Crop Disease Detection & Yield Prediction

A full-stack SaaS application for farmers and agronomists: upload a crop leaf photo to detect diseases, or input environmental data to forecast yield. Includes a farmer dashboard, admin panel, disease library, and full auth.

## Run & Operate

- `pnpm --filter @workspace/crop-app run dev` — run the frontend (port auto-assigned, served at `/`)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port auto-assigned, served at `/api`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec

## Required Secrets

- `MONGODB_URI` — MongoDB Atlas connection string (must whitelist Replit IPs or use 0.0.0.0/0 in Atlas Network Access)
- `JWT_SECRET` — secret key for signing JWT tokens

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- **Frontend**: React 19, Vite, Bootstrap 5, Bootstrap Icons, React Router DOM v6, Chart.js, Axios
- **Backend**: Express 5, MongoDB + Mongoose, JWT, bcryptjs, Multer (image upload)
- **API codegen**: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)
- **Generated client**: `lib/api-client-react/` — React Query hooks for all endpoints

## Where things live

- `artifacts/crop-app/src/` — frontend React app
  - `lib/auth.tsx` — AuthProvider + useAuth hook (JWT in localStorage)
  - `App.tsx` — React Router v6 routes
  - `components/` — Navbar, Sidebar, Footer, DashboardLayout
  - `pages/` — Home, Login, Register, Dashboard, Disease Detection/History/Detail, Yield Predict/History, Admin Dashboard/Users/Predictions, Disease Library
- `artifacts/api-server/src/` — Express API server
  - `models/` — Mongoose models: User, DiseasePrediction, YieldPrediction
  - `routes/` — auth, disease, yield, dashboard, admin
  - `middlewares/auth.ts` — JWT middleware + requireAdmin
  - `lib/mongodb.ts` — MongoDB connection
- `lib/api-spec/openapi.yaml` — single source of truth for API contracts

## Architecture decisions

- MongoDB instead of PostgreSQL (project requirement — disease predictions are document-like)
- bcryptjs instead of bcrypt (pure JS, avoids native module build issues on Replit)
- Axios for file upload (disease image detection), generated hooks for all other API calls
- Bootstrap 5 + Bootstrap Icons exclusively — no Tailwind (requirement)
- JWT stored in localStorage with setAuthTokenGetter wiring to the generated API client
- AI fallback: if no Python AI service is running, disease/yield routes use a deterministic mock

## Product

- **Public pages**: Landing page, Disease Library (12+ disease cards with details)
- **Farmer dashboard**: Stats cards, Charts, Recent predictions, Quick actions
- **Disease Detection**: Drag-and-drop image upload → AI analysis → result with confidence, symptoms, remedies
- **Yield Prediction**: Multi-field form → predicted yield with chart visualization
- **History pages**: Searchable, filterable prediction history for disease and yield
- **Admin panel**: Platform stats, user management, all predictions view

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- MongoDB Atlas: Must add `0.0.0.0/0` to Network Access allowlist, or Replit IPs will be rejected with SSL error 80
- bcrypt was replaced with bcryptjs — do not revert (bcrypt uses native modules blocked by Replit's firewall)
- After OpenAPI spec changes, always run codegen before modifying routes or frontend
- The `lib/db/` and `lib/api-zod/` packages exist but are not used by this project (MongoDB replaces Drizzle/PG)
- api-server tsconfig has no references to lib/db or lib/api-zod intentionally
