# Beecon Solutions — Search Console, Indexing & Analytics Setup Guide

Follow these steps once the latest build is deployed to **`https://beeconsolns.vercel.app/`**.

---

## 1. Verify Ownership in Google Search Console (GSC)

1. Open [Google Search Console](https://search.google.com/search-console) and sign in with your company Google account (`beeconsoln@gmail.com` or your admin account).
2. Click **Add property**.
3. Choose **URL prefix** and enter:
   ```text
   https://beeconsolns.vercel.app/
   ```
   *(Use the **URL prefix** method on `.vercel.app` subdomains because DNS TXT records require owning a custom root domain. Once you move to a custom domain later, also add a **Domain** property.)*
4. Under **Other verification methods**, pick **HTML tag**. Copy the `content="..."` value.
5. Open `index.html`, uncomment the `google-site-verification` line, and paste your token:
   ```html
   <meta name="google-site-verification" content="YOUR_REAL_TOKEN_HERE" />
   ```
6. Commit, push, and wait for Vercel to finish deploying.
7. Back in Search Console, click **Verify**. Keep the meta tag in `index.html` permanently so verification stays active.

---

## 2. Submit `sitemap.xml`

1. In Google Search Console, select the verified `https://beeconsolns.vercel.app/` property.
2. Go to **Indexing → Sitemaps**.
3. Under **Add a new sitemap**, enter:
   ```text
   sitemap.xml
   ```
   *(Full URL: `https://beeconsolns.vercel.app/sitemap.xml`)*
4. Click **Submit** and confirm the status updates to **Success** with **7 discovered pages**.

---

## 3. Request Indexing for Key Pages

1. Use the **URL Inspection** bar at the top of Search Console.
2. Inspect and click **Request Indexing** for each canonical page in priority order:
   - `https://beeconsolns.vercel.app/`
   - `https://beeconsolns.vercel.app/products/quink`
   - `https://beeconsolns.vercel.app/services`
   - `https://beeconsolns.vercel.app/about`
   - `https://beeconsolns.vercel.app/team`
   - `https://beeconsolns.vercel.app/contact`
   - `https://beeconsolns.vercel.app/blog`
3. Also verify that a non-existent URL (e.g., `https://beeconsolns.vercel.app/this-page-does-not-exist`) returns HTTP **`404`** (not `200`).

---

## 4. Set Up Bing Webmaster Tools

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and sign in.
2. **Fastest option:** Click **Import from Google Search Console** and import `https://beeconsolns.vercel.app/` (includes your sitemap automatically).
3. **Manual option:** Add the site manually, choose **HTML Meta Tag**, uncomment `msvalidate.01` in `index.html` with your token, deploy, verify, and submit `https://beeconsolns.vercel.app/sitemap.xml`.

---

## 5. Optional: Set Up IndexNow (Instant Bing / Yandex Pings)

Vercel hosts static files directly, so IndexNow works cleanly:

1. Generate a random 32-character hexadecimal key (for example, in PowerShell):
   ```powershell
   -join ((1..32) | ForEach-Object { '{0:x}' -f (Get-Random -Maximum 16) })
   ```
2. Save that exact key string as a single-line file in:
   ```text
   public/<YOUR_KEY>.txt
   ```
3. Store `VITE_INDEXNOW_KEY=<YOUR_KEY>` in Vercel environment variables if you later automate pings.
4. After each major release or new blog post, send a quick POST request to `https://api.indexnow.org/indexnow` with:
   ```json
   {
     "host": "beeconsolns.vercel.app",
     "key": "<YOUR_KEY>",
     "keyLocation": "https://beeconsolns.vercel.app/<YOUR_KEY>.txt",
     "urlList": [
       "https://beeconsolns.vercel.app/",
       "https://beeconsolns.vercel.app/products/quink"
     ]
   }
   ```

---

## 6. Enable Privacy-Respecting Analytics

By default, **zero external analytics scripts are loaded**, keeping Core Web Vitals unaffected.

### Option A — Plausible Analytics (Recommended, Cookie-less)
- Add your site domain in Plausible.
- In **Vercel → Project Settings → Environment Variables**, set:
  ```text
  VITE_PLAUSIBLE_DOMAIN=beeconsolns.vercel.app
  ```
- Redeploy. No cookie banner is required because Plausible does not use cookies or collect personal data.

### Option B — Google Analytics 4 (GA4)
- Create a GA4 web stream and copy the Measurement ID (`G-XXXXXXXXXX`).
- In **Vercel → Project Settings → Environment Variables**, set:
  ```text
  VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
  ```
- **Important:** If you enable GA4 and target EU/UK visitors, add a clear cookie/consent notice before initializing GA4.

### Events Automatically Tracked (`src/lib/analytics.ts`)
| Event Name | Trigger | Properties |
| --- | --- | --- |
| `quink_cta_click` | Clicking primary CTAs on `/products/quink` | `location` (`hero`, `footer_cta`) |
| `contact_form_submit` | Submitting a validated contact form | `mode` (`endpoint` or `email_draft`) |
| `outbound_social_click` | Clicking GitHub, LinkedIn, or Instagram links | `platform`, `location` (`footer` or `contact`) |

---

## 7. Validate Live After Deployment

- **Rich Results Test:** https://search.google.com/test/rich-results (test `/` and `/products/quink`)
- **Schema Markup Validator:** https://validator.schema.org/
- **Open Graph Preview Check:** LinkedIn Post Inspector, X Card Validator, or OpenGraph.xyz
- **PageSpeed Insights:** https://pagespeed.web.dev/ (aim for SEO `100`, Performance `90+` mobile)
