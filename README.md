# Toolverse

A premium dark, responsive all-in-one browser tools dashboard built with React + Vite.

## Included
- Dashboard overview, category navigation, global search
- Tool library with 20 starter tools
- Favorites and recent history saved in browser localStorage
- Dark/light appearance setting
- Text utilities, JSON formatter, Base64 and URL encode/decode
- UUID and password generators, random number generator
- Percentage, discount, EMI, age, color and unit calculators
- QR code generation (uses a third-party QR image endpoint)
- Browser-side image compression and resizing
- Responsive mobile navigation

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in the `toolsverse` folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Build for deployment
```bash
npm run build
```
The production site is generated in `dist/`.

## Free deployment
- GitHub Pages: https://pages.github.com/
- Cloudflare Pages: https://pages.cloudflare.com/
- Netlify: https://www.netlify.com/

For a Vite deployment, set build command to `npm run build` and output directory to `dist`.

## Important project notes
- No paid API is required for the core local tools.
- Favorites, history and theme are stored in the current browser only.
- This starter build does not include secure user accounts, cloud sync, or a real admin backend. Do not expose admin controls or store passwords in frontend code. Add a backend (for example Supabase free tier) if you later need authentication, user management, synced data or server-side administration.
- QR generation currently requests a QR image from `api.qrserver.com`; this requires an internet connection and sends the entered QR content to that external service. Do not use it for sensitive content. Replace with a local QR library if you want fully offline QR generation.
- Image processing runs in the browser. Some image formats may be converted to JPEG.
- The EMI and unit calculators are starter implementations; verify outputs before relying on them for financial, engineering or other critical decisions.

## Suggested next development milestones
1. Add automated tests and accessibility checks.
2. Replace external QR endpoint with an in-browser QR package.
3. Add privacy policy, terms, contact and feedback pages.
4. Integrate Supabase only if cloud accounts/admin features are needed.
5. Add PDF processing with a client-side library and carefully test large files.

## Toolverse developer and support pages

The app now includes an **About Developer** page for Samrat Mahapatra and a **Support Toolverse** page for voluntary one-time UPI donations. Core tools remain free; there are no subscriptions or locked essential tools.

### Add your own images

Place these image files in the `public/` folder (create it if needed):

- `public/developer-photo.png` — the edited developer portrait (without the KENNY name).
- `public/support-qr.png` — your PhonePe / UPI QR screenshot.

The pages show clear placeholders until these two images are added. The project ZIP currently does not contain those image files, so no fake QR code or payment address is included. Verify the recipient name in your UPI app before making any payment.

### Run locally

```bash
npm install
npm run dev
```

### Build for deployment

```bash
npm run build
```
