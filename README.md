# Shilingi Web (`shilingi-web`)

Web companion and publishing platform for **ShilingiApp**, built with Next.js, Payload CMS, and deployed on Vercel (account: `BrianKimeli`).

## Domains & Responsibilities
- **`shilingiapp.vercel.app`** — App landing page, legal pages (`/privacy`, `/terms`), Chama invite fallback (`/join?code=SHL-XXXXX`), and Android App Links verification (`/.well-known/assetlinks.json`).
- **`shilingitimes.vercel.app`** — Shilingi Times blog powered by Payload CMS (`/admin` & `/times`), routed via `middleware.ts`.

## Android App Links (`/join` & `assetlinks.json`)
- Verification file: `public/.well-known/assetlinks.json` (served with `Content-Type: application/json` via `vercel.json` and bypassed in `middleware.ts`).
- Package: `com.finesse.shilingi`.
- The local debug SHA-256 fingerprint is included for testing. **Before Play Store production rollout**, add your **Google Play App Signing SHA-256 fingerprint** (Play Console → Test and release → Setup → App integrity → App signing key certificate) to `sha256_cert_fingerprints`.
- Fallback invite route: `app/(frontend)/join/page.tsx` (and static fallback `public/join/index.html`) attempts `shilingi://join?code=<code>` and falls back to Google Play after 2 seconds.

## Local Development
1. Copy `.env.example` to `.env.local` and configure required values.
2. Install and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000`.

## Deployment
Push changes to the connected Git repository to trigger a Vercel production deploy (region: `fra1`).
After deploy, verify:
```bash
curl -I https://shilingiapp.vercel.app/.well-known/assetlinks.json
```
Expect HTTP `200 OK` and `Content-Type: application/json`.
