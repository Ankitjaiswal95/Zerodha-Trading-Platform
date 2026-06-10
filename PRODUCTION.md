# Production Deployment Guide — Zerodha Trading Platform

This guide covers deploying the Zerodha Trading Platform (backend, dashboard, frontend) to **Render.com**.

## Architecture Overview

- **Backend** (Express + Node.js): Web service running on Render
- **Dashboard** (React + MUI): Static site on Render
- **Frontend** (React): Static site (landing page + signup) on Render
- **Database** (MongoDB Atlas): Production cluster on Atlas

## Pre-Deployment Checklist

- [ ] MongoDB Atlas cluster created and user credentials secured
- [ ] `MONGO_URL` rotated and securely stored (do NOT commit credentials)
- [ ] All local `.env` files removed and added to `.gitignore`
- [ ] Code committed and pushed to `origin/main` on GitHub
- [ ] Render.com account created and GitHub repo connected
- [ ] DNS/domain configured (optional but recommended)

## Step 1: Set Up Render Services

### 1.1 Create Backend Web Service

1. Go to https://dashboard.render.com/new/web
2. Connect your GitHub repository: `Ankitjaiswal95/Zerodha-Trading-Platform`
3. Configure:
   - **Name:** `zerodha-backend`
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm run start`
   - **Plan:** Free or Paid (based on traffic)

4. Click **Create Web Service**

### 1.2 Create Dashboard Static Site

1. Go to https://dashboard.render.com/new/static
2. Connect your GitHub repository
3. Configure:
   - **Name:** `zerodha-dashboard`
   - **Branch:** `main`
   - **Root Directory:** `dashboard`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `build`

4. Click **Create Static Site**

### 1.3 Create Frontend (Landing) Static Site

1. Go to https://dashboard.render.com/new/static
2. Connect your GitHub repository
3. Configure:
   - **Name:** `zerodha-landing`
   - **Branch:** `main`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `build`

4. Click **Create Static Site**

## Step 2: Configure Environment Variables

### 2.1 Backend Service Environment Variables

1. Go to **zerodha-backend** → **Settings** → **Environment**
2. Add the following key-value pairs:
   - **Key:** `MONGO_URL`
   - **Value:** `mongodb+srv://ankit:YOUR_NEW_PASSWORD@cluster1906.sbloh6i.mongodb.net/zerodha?retryWrites=true&w=majority`
   - **Sync:** Leave unchecked (already set)

**Important:** Replace `YOUR_NEW_PASSWORD` with the rotated password from MongoDB Atlas.

### 2.2 Frontend/Dashboard Environment Variables

For the static sites, you need to set environment variables before build time. Go to each static site **Settings** → **Environment**:

#### Dashboard Environment:
```
REACT_APP_API_URL=https://zerodha-backend.onrender.com
```

#### Frontend (Landing) Environment:
```
REACT_APP_API_URL=https://zerodha-backend.onrender.com
REACT_APP_DASHBOARD_PORT=3000
```

Replace `zerodha-backend` with your actual backend service name from Render.

## Step 3: Deploy Services

### 3.1 Manual Deploy

1. Go to each service on Render dashboard
2. Click **Manual Deploy** → **Deploy latest commit**
3. Check logs for errors (view in **Logs** tab)

### 3.2 Auto Deploy (Recommended)

1. Services auto-deploy when you push to `origin/main`
2. Monitor deployment in **Deployment** tab
3. View logs if builds fail

## Step 4: Verify Production Deployment

### Backend Health Check
```bash
curl https://zerodha-backend.onrender.com/health
# Expected response: {"status":"ok","dbConnected":true}
```

### Frontend Access
- **Landing Page:** https://zerodha-landing.onrender.com
- **Dashboard:** https://zerodha-dashboard.onrender.com (redirects after signup)

### Test End-to-End Flow
1. Visit landing page
2. Click Signup
3. Create an account
4. Verify redirect to dashboard
5. Check WebSocket connection for live data

## Step 5: Database Verification

Verify that your Atlas cluster is accessible from Render:

```bash
# SSH into Render backend service (if available)
# OR run this test from local machine with production URI:
node backend/test-mongo-dns.js
```

## Troubleshooting

### Backend not connecting to MongoDB
- **Issue:** `MONGO_URL` environment variable not set
- **Fix:** Go to backend service → **Settings** → **Environment** and add `MONGO_URL`

### Frontend showing "Database offline"
- **Issue:** `REACT_APP_API_URL` pointing to wrong backend
- **Fix:** Update `REACT_APP_API_URL` in dashboard/frontend environment to use actual Render backend URL

### Static site build failing
- **Issue:** Missing dependencies or build script error
- **Fix:** Check **Build Logs** for errors; ensure `package.json` has `build` script

### CORS errors
- **Issue:** Frontend/dashboard blocked by backend CORS
- **Fix:** Ensure `backend/index.js` CORS config allows your Render domains

### MongoDB SRV resolution failing
- **Issue:** Render server cannot resolve MongoDB Atlas SRV records
- **Fix:** Add Render IP to MongoDB Atlas **Network Access** → **Allow All** (or whitelist specific IPs)

## Monitoring & Logs

### View Service Logs
1. Go to service dashboard
2. Click **Logs** tab
3. Monitor for errors and performance metrics

### Set Up Alerts
- Use Render's built-in alerts for service crashes
- Set up GitHub Issues for deployment failures
- Monitor MongoDB Atlas for connection issues

## Security Best Practices

- ✅ Rotate `MONGO_URL` password regularly
- ✅ Use strong database user credentials
- ✅ Whitelist Render IPs in MongoDB Atlas **Network Access**
- ✅ Enable HTTPS (default on Render)
- ✅ Use environment variables for all secrets (never commit `.env`)
- ✅ Monitor logs for suspicious activity
- ✅ Set up rate limiting on backend API endpoints

## Rollback Procedure

If deployment fails or introduces bugs:

1. Go to service → **Deployments** tab
2. Find the last stable deployment
3. Click **Redeploy**

Or push a fix commit and redeploy:
```bash
git push origin main
# Auto-deploy triggers (or manual deploy via dashboard)
```

## Performance Optimization

### Backend
- Use connection pooling for MongoDB (Mongoose default)
- Enable gzip compression in Express
- Monitor WebSocket connections for memory leaks

### Frontend/Dashboard
- Compress build artifacts
- Use CDN caching for static assets
- Lazy-load components for faster initial load

## Scaling

As traffic grows:
- Upgrade Render plan from Free → Pro
- Enable **Auto-scaling** (Pro plan)
- Monitor MongoDB Atlas resource usage
- Consider read replicas for high-load scenarios

## Support & Resources

- Render Docs: https://render.com/docs
- MongoDB Atlas Docs: https://docs.mongodb.com/atlas/
- Express.js Docs: https://expressjs.com/
- React Docs: https://react.dev

---

**Last Updated:** 2026-06-10  
**Status:** Ready for Production
