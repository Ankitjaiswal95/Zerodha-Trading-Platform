# Environment & MongoDB Atlas Setup

Do NOT commit real credentials. Use the following steps to secure and use MongoDB Atlas with this project.

1. Rotate exposed DB user password (recommended immediately)
   - Sign in to https://cloud.mongodb.com, go to **Database Access**, edit the `ankit` user, and set a new strong password.
   - If the old password was shared, create a new user with limited privileges instead and delete the old one.

2. Network access
   - In Atlas **Network Access**, add your deployment host IP or VPC. Avoid allowing access from `0.0.0.0/0` in production.

3. Local testing (do not commit `.env`)
   - Create a local `.env` in this folder containing:
     MONGO_URL="mongodb+srv://ankit:YOUR_PASSWORD@cluster1906.sbloh6i.mongodb.net/zerodha?retryWrites=true&w=majority"
   - Run the connection tester:
     node test-mongo-dns.js

4. Deployments
   - Add `MONGO_URL` as a secret/env var in your hosting provider (Render/Heroku/Vercel/Azure). Example:
     - Render: Dashboard → Services → Environment → Add `MONGO_URL` key
     - Heroku: `heroku config:set MONGO_URL="..."`
     - Vercel: Project Settings → Environment Variables → Add key `MONGO_URL`

5. Troubleshooting
   - If SRV resolution fails locally, test from another network (mobile hotspot) or from your deployment host.
   - If you see TLS errors, ensure your Node/OpenSSL versions are up-to-date and Atlas cluster TLS settings are default.

6. Security
   - Remove the local `.env` before sharing code. Add `.env` to `.gitignore` (already present).
   - Use least-privilege DB users and rotate credentials periodically.
