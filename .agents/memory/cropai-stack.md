---
name: CropAI stack decisions
description: Key non-obvious stack decisions made during the CropAI project build
---

- **bcryptjs** not bcrypt — bcrypt uses native modules blocked by Replit's package firewall (tar@6.2.1 fetch returns 403). bcryptjs is pure JS and identical API.
- **Bootstrap 5** not Tailwind — explicit user requirement. CSS lives in index.css with --crop-green overrides. No shadcn, no Radix UI.
- **MongoDB + Mongoose** not PostgreSQL/Drizzle — disease predictions are document-shaped; user had an existing Atlas cluster.
- **axios** for multipart file upload (disease image detection) — the generated hook for predictDisease expects a File in DiseasePredictInput but the native fetch approach is simpler. All other API calls use generated React Query hooks from @workspace/api-client-react.
- **React Router DOM v6** not wouter — explicit user requirement.
- **JWT in localStorage** wired via setAuthTokenGetter from @workspace/api-client-react — this makes the generated hooks automatically send Bearer tokens.
- **lib/db and lib/api-zod** packages exist in workspace but are NOT used — api-server tsconfig has no references to them intentionally.

**Why:** User uploaded a zip with existing backend code and explicit UI/UX requirements document specifying the exact stack.
