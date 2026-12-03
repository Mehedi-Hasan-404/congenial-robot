# AlluTools — Vercel-ready Next.js project

A responsive online-tools website built with Next.js 14, TypeScript and browser-side processing.

## Included working tools
- QR code generator (download PNG)
- Image compressor (JPEG export)
- Image resizer (JPEG export)
- Word and character counter
- Text case converter
- JSON formatter / validator
- Base64 encoder and decoder
- URL encoder and decoder
- Percentage calculator
- PDF merger (two PDFs)
- PDF rotator (rotates all pages clockwise)

Most file operations run locally in the browser. The starter does not upload user files to a server.

## Deploy to Vercel (no Termux required)
1. Download and extract this ZIP.
2. Upload the `AlluTools-Vercel` folder contents to a new GitHub repository. The `package.json` must be in the repository root.
3. Sign in at https://vercel.com and choose **Add New → Project**.
4. Import your GitHub repository.
5. Framework preset: **Next.js**. Build command: `npm run build`. Output directory: leave blank/default.
6. Click **Deploy**.

Vercel automatically installs dependencies from `package.json`.

## Run locally (optional)
Requires Node.js 18.17 or later:
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Connect allutools.com
After deploying, open the project in Vercel → Settings → Domains → add `allutools.com` and follow the DNS records Vercel displays at your domain registrar. Domain registration and DNS are separate from this source code.

## Notes
- This is a production-deployable starter, but review the site content, legal pages, privacy policy, and contact details before public launch.
- PDF merger and rotation use `pdf-lib` in the browser.
- Image tools export JPEG. Transparent backgrounds may become white.
- This project intentionally does not claim to provide PDF-to-Word, video downloading, background removal, or other tools that are not implemented here.
