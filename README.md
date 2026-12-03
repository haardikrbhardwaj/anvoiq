# Anvoiq

Coming-soon website for Anvoiq, an AI video creation, editing, and dubbing platform by Trinket Pvt. Ltd.

## Run locally

Requires Node.js/npm and Python 3. From this repository's root:

```sh
npm run dev
```

Open http://localhost:5173. No dependency installation or build is needed. Refresh the browser after editing; stop the server with Ctrl+C.

## Website files

- `coming-soon/dist/index.html`: page content and metadata
- `coming-soon/dist/styles.css`: responsive styles
- `coming-soon/dist/assets/`: artwork and favicon
- `coming-soon/check.mjs`: browser checks using an existing Playwright installation and Chrome

## Publish

### Vercel

From the repository root, run:

```sh
vercel login
vercel --prod
```

The included `vercel.json` serves `coming-soon/dist` without installation or a build step. When importing this GitHub repository in Vercel, leave the project root at the repository root; the output directory is already configured.

### Hostinger

Upload the contents of `coming-soon/dist/` into the `public_html` folder for anvoiq.com on Hostinger. Place `index.html` directly inside `public_html`.

To create the upload ZIP locally:

```sh
cd coming-soon/dist
zip -r ../../anvoiq-hostinger.zip .
```

See [the deployment guide](coming-soon/README.md) for setup and verification details. Generated upload archives, preview screenshots, and private Sites hosting configuration are excluded from this repository.
