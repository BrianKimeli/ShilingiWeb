# Production domain and search setup

The canonical site is `https://shilingi.net`. Cloudflare hosts DNS, and the website records are set to **DNS only** so requests go directly to Vercel. The apex and `www` routes were checked on 2026-12-25. Do not change working DNS records just to follow this guide.

## 1. Set the Vercel production URL values

In the Vercel project, open **Settings > Environment Variables** and set these values for **Production**:

```text
NEXT_PUBLIC_APP_URL=https://shilingi.net
NEXT_PUBLIC_TIMES_URL=https://shilingi.net
NEXT_PUBLIC_SITE_URL=https://shilingi.net
```

If one of these variables is set to a `vercel.app` hostname, it overrides the code default and causes canonical URLs, `robots.txt`, and the sitemap to advertise that hostname. Redeploy Production after changing the values.

## 2. Check Cloudflare without disrupting the live site

Open **Cloudflare > shilingi.net > DNS > Records** and compare the apex (`@`) and optional `www` records with the records shown in **Vercel > Project > Settings > Domains**. Use the exact values Vercel currently shows; do not copy an IP address from an old guide. Keep existing MX, SPF, DKIM, and other TXT records used for email or verification.

Keep the apex (`@`) and `www` website records **DNS only** (gray cloud) while Cloudflare is used only for DNS. The apex resolves directly to Vercel and `www` redirects to the canonical apex. Compare record values with **Vercel > Project > Settings > Domains** before making future changes because Vercel's dashboard is the source of truth. Keep MX, SPF, DKIM, Search Console verification, and other mail or ownership TXT records intact. Avoid Cloudflare **Flexible** SSL if proxying is enabled, as it can create redirect loops with Vercel.

Vercel guidance: [Cloudflare and reverse proxies](https://vercel.com/docs/security/reverse-proxy), [DNS records](https://vercel.com/docs/domains/managing-dns-records), and [domain troubleshooting](https://vercel.com/docs/domains/troubleshooting). Cloudflare guidance: [create and manage DNS records](https://developers.cloudflare.com/dns/manage-dns-records/).

## 3. Verify Google Search Console

The repository already contains Google's HTML verification file at `public/google753227a40e6159f2.html`, and the live URL currently returns `200`:

```text
https://shilingi.net/google753227a40e6159f2.html
```

For a URL-prefix property, add `https://shilingi.net/` in Search Console, choose the **HTML file** method, and verify that the downloaded filename and contents match the file already deployed. If Search Console gives you a different filename, download that file and add it under `public/`, then deploy.

If you choose the **HTML tag** method instead, set the token in Vercel as `GOOGLE_SITE_VERIFICATION` and redeploy. The existing HTML file method does not need this variable.

For a Domain property covering `shilingi.net` and its subdomains, choose DNS verification in Search Console. In Cloudflare, add a **TXT** record with name `@`, paste Google's exact `google-site-verification=...` value, and leave TTL on Auto. TXT records are DNS-only. Keep the verification record after verification succeeds.

Google guidance: [verify site ownership](https://support.google.com/webmasters/answer/9008080) and [add a Search Console property](https://support.google.com/webmasters/answer/34592).

## 4. Submit the sitemap and inspect pages

The sitemap is already submitted in Search Console and last showed **Success** with 16 discovered URLs. Its contents update as published articles change. The submitted sitemap is:

```text
https://shilingi.net/sitemap.xml
```

Use **URL Inspection** on priority pages after substantial edits and request a crawl where appropriate. Do not inspect the sitemap as if it were a page. Google treats sitemap submission and crawl requests as hints; they do not guarantee indexing or ranking.

Confirm the public endpoints after deployment:

```bash
curl -I https://shilingi.net/
curl -I https://shilingi.net/robots.txt
curl -I https://shilingi.net/sitemap.xml
curl -I https://shilingi.net/google753227a40e6159f2.html
```
