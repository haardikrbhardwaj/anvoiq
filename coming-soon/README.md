# Anvoiq coming soon

A static, responsive launch page for Anvoiq, the upcoming AI video generation and dubbing product by Trinket Pvt. Ltd. Primary domain: https://anvoiq.com/.

## Preview and edit

From the parent `anvoiq` folder, run `npm run dev` and open http://localhost:5173. This uses Python 3's built-in static server; no `npm install` is needed. Refresh your browser after edits and press Ctrl+C to stop the server.

You can also open `dist/index.html` directly in your browser. Edit content in `dist/index.html` and styling in `dist/styles.css`. All assets are local; there is no build step, JavaScript, analytics, database, or email collection.

## Publish on Hostinger

The sibling `anvoiq-hostinger.zip` contains only the public website files, with `index.html` at the archive root.

1. If you only purchased domains, you still need a hosting plan that supports custom HTML. Hostinger's domain registration alone does not provide the File Manager required for this upload.
2. In Hostinger, select or create the PHP/HTML website for **anvoiq.com**. Open **Websites → Manage site → Files → File Manager**.
3. Back up any existing site files before replacing them. Upload `anvoiq-hostinger.zip` to `public_html` and extract it there. `public_html/index.html` must exist directly; do not nest the site inside a `dist` or `coming-soon` folder.
4. If the default Hostinger page still appears, remove its `default.php` only after confirming it is the unused placeholder. Use **Deploy** if File Manager stages your changes.
5. Confirm HTTPS works and open https://anvoiq.com/ on a phone and desktop. Remove the uploaded ZIP after extraction.
6. Configure **anvoiq.online** and **anvoiq.org** as permanent redirects to https://anvoiq.com/ using your domain or hosting dashboard. Those domains also need valid HTTPS for visitors arriving over HTTPS.

The page already uses anvoiq.com for its canonical URL, social sharing image, and sitemap. The private Sites preview is separate from Hostinger and does not change domain settings.

Hostinger references checked December 3, 2026:
- https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/
- https://www.hostinger.com/support/2458059-how-to-create-a-website-in-hostinger/
- https://www.hostinger.com/support/1869114-how-to-upload-backups-with-file-manager-in-hostinger/
- https://www.hostinger.com/support/5811527-the-website-shows-a-you-are-all-set-to-go-message/

## Verification

`check.mjs` uses an existing Playwright installation and Chrome. Run `PLAYWRIGHT_PATH=/absolute/path/to/playwright node check.mjs` or `node check.mjs` when Playwright is installed locally. It checks desktop, tablet, and mobile widths, horizontal overflow, image loading, navigation, reduced motion, and browser errors. Screenshots are saved under `screenshots/` and excluded from source publication.

No launch date, signup integration, or unsupported product performance claims are included. DNS, Hostinger upload, and real-device Safari checks are still required separately.

## Artwork

`dist/assets/vision.jpg` is original concept artwork created with the built-in image-generation tool, exported as an optimized JPEG. It illustrates the brand's creative direction; it is not represented as output from Anvoiq.

Generation prompt:

Use case: ads-marketing. Asset: cinematic background photograph for the coming-soon website of Anvoiq, an AI video and dubbing product. Generate a single ultra-wide landscape image with a cinematic 2.4:1 composition, no typography, no logo, no UI. A lone small human silhouette wearing a dark flowing coat stands on a dark volcanic ridge at center-right, facing an enormous luminous eclipse-like circular portal suspended just above the horizon. A beautiful surreal alien landscape of charcoal mountains, deep forest-green mist and pale chartreuse golden light rays illuminating the fog. Very dark left third with negative space, main light source at the center-right, atmospheric film grain, photorealistic premium sci-fi film still shot on anamorphic cinema lens, elegant and subtle, tactile realistic rock texture, deep blacks and muted warm silver highlights, NOT neon purple or blue, no stars or clutter, no cartoon look. The ring should feel like a physical celestial phenomenon, dramatic but restrained. Horizontally composed, expansive.
