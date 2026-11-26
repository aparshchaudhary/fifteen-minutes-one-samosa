# 🚀 Deploying "Fifteen Minutes, One Samosa" to Render

This guide outlines how to deploy the **Fifteen Minutes, One Samosa** LPU Canteen Ordering Prototype to [Render](https://render.com).

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/aparshchaudhary/fifteen-minutes-one-samosa)

---

## ⚡ Method 1: 1-Click Blueprint Deployment (Recommended)

Render Blueprints automatically parse the included `render.yaml` and configure the service without manual field entry.

1. **Click the button above** or navigate to:  
   👉 **[https://render.com/deploy?repo=https://github.com/aparshchaudhary/fifteen-minutes-one-samosa](https://render.com/deploy?repo=https://github.com/aparshchaudhary/fifteen-minutes-one-samosa)**
2. If prompted, log in to your Render account.
3. Render will read `render.yaml` and display the **fifteen-minutes-one-samosa** web service configuration.
4. Click **Apply**.
5. Render will automatically install dependencies, execute `npm run build`, and launch the high-performance production server.
6. Your live URL will be active at:  
   `https://fifteen-minutes-one-samosa.onrender.com`

---

## 🌐 Method 2: Render Static Site (Free CDN, Zero Sleep Time)

If you prefer Render's Static Site CDN:

1. Go to your [Render Dashboard](https://dashboard.render.com) and click **New +** $\to$ **Static Site**.
2. Connect your GitHub repository: `aparshchaudhary/fifteen-minutes-one-samosa`.
3. Configure the following settings:
   - **Name:** `fifteen-minutes-one-samosa`
   - **Branch:** `main`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Under **Redirects/Rewrites**:
   - **Type:** `Rewrite`
   - **Source:** `/*`
   - **Destination:** `/index.html`
5. Click **Create Static Site**.

---

## 🛠️ Method 3: Manual Web Service Setup

1. In [Render Dashboard](https://dashboard.render.com), click **New +** $\to$ **Web Service**.
2. Select `aparshchaudhary/fifteen-minutes-one-samosa`.
3. Fill in the fields:
   - **Name:** `fifteen-minutes-one-samosa`
   - **Region:** Oregon (US West) or Frankfurt (EU)
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/healthz`
4. Click **Create Web Service**.

---

## 🔍 Verification & Health Check

Render automatically verifies service health at `/healthz`:
```bash
curl -i https://fifteen-minutes-one-samosa.onrender.com/healthz
```
Expected response:
```http
HTTP/1.1 200 OK
Content-Type: text/plain

OK
```
