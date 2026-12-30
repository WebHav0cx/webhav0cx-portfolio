# Automated deployment captures

`nexus.jpg` and `medatlas.jpg` are browser captures of the user-supplied public deployments. They are not generated mockups or authenticated dashboard screenshots. `manifest.json` records the actual source, title, dimensions, revision and capture timestamp.

Refresh with `npm run previews:refresh` using Node 24 and an installed Chrome/Chromium. The script uses the central deployment configuration, preserves the last successful image on failure, and supports `--project=nexus`, `--project=medatlas`, `--if-stale` and `--strict`.

The matching `*-fallback.svg` files are deliberately neutral unavailable-preview imagery. They do not imply product functionality. Browser frames are rendered by the portfolio, outside the unmodified landing-page capture.

Optional ScreenshotOne production capture and refresh settings are documented in the root README and `.env.example`. The API key stays server-side. Captures may include source-site marketing text or illustrative numbers; the portfolio does not independently verify those claims.
