# Your QR — QR code generator for links & text

Made by Shakib Akando.

Next.js 16 (App Router) · TypeScript · Tailwind v4 · next-themes · qrcode

No backend and no database: every QR code is generated in the browser.

- **Link** → the website URL is encoded directly in the QR. Scanning opens the site.
- **Text** → the QR holds `https://<your-domain>/t#<encoded text>`. Scanning opens an
  animated card with the message. The part after `#` is never sent to the server, so
  nothing is stored and codes never expire.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

To test on a phone, open the site on your PC via its Wi-Fi IP (e.g. `http://192.168.0.109:3000`)
so the text-card links in the QR use an address the phone can reach.

## Deploy

Deploy to Vercel (or any Next.js host) and optionally set `NEXT_PUBLIC_SITE_URL` to your domain.
Keep that domain online and unchanged once text QR codes are printed — the card page lives there.
