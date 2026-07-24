---
name: MongoDB Atlas Replit connection
description: How to fix SSL error 80 when connecting to MongoDB Atlas from Replit
---

**Symptom:** MongooseServerSelectionError with "ssl3_read_bytes:tlsv1 alert internal error SSL alert number 80"

**Root cause:** MongoDB Atlas rejects the connection because Replit's outbound IP is not in the cluster's Network Access allowlist. The TLS handshake completes but Atlas sends an internal_error alert (80) to terminate it.

**Fix:** In MongoDB Atlas → Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0). For production, use Replit's specific IP range instead.

**Why:** Not a code issue — no mongoose connection options or TLS flags can work around a server-side IP block.

**How to apply:** Any time the api-server logs "MongooseServerSelectionError" with SSL alert 80, it's this issue.
