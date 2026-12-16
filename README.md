# Crypto Goat / $GOATMAXI

A complete, dependency-free responsive website recreated from the approved full-page design.

## Run locally

Extract the ZIP. Open `index.html` in your browser, or run a local server from the extracted folder:

```bash
python -m http.server 8000
```

Open http://localhost:8000. No Node installation, API keys, external fonts, npm packages, build command or backend is required. All artwork is local.

## Deploy

Upload `index.html`, `styles.css`, `script.js`, `config.js` and the entire `assets/` folder to your static host. For GitHub Pages, commit these to the root of the repository, then select Settings > Pages > Deploy from a branch > main > /(root). The `design/` folder contains the visual references and is optional for deployment.

## Configure before launch

Edit `config.js`: enter the official network, contract address, explorer URL and HTTPS URLs for X, Discord and Telegram. The source links are carried over from the prior conversation; independently recheck the posts and their current status before publication. Empty fields intentionally show TBA or open an informational dialog. Do not publish unverified contract or social links. Edit the story text directly in `index.html` and `script.js` when new information is verified.

## Design and behavior

- Six sections: Home, David's Goat, Hegotá, Goat Archive, Community, Token.
- Fixed-on-scroll navigation, active section highlighting, responsive mobile menu, story and archive dialogs, configured social links and contract copy.
- Original logo and selected banner plus artwork crops from the approved mockup. The decorative images are separated from real editable HTML text and controls.
- The reference is an AI-generated design image, not an editable design file. Desktop proportions match the reference; browser font rendering, small image artifacts, and responsive layout differences prevent a literal pixel-for-pixel match at all sizes.
- Two short story descriptions were adjusted to avoid implying that David posted the banner illustration or that the Hegotá discussion happened after his statement. No official mascot selection or endorsement is claimed.
- The archive is static content: there is no backend, live feed, form processing, or automated monitoring.

## Files

- `index.html` — markup and page copy
- `styles.css` — layout, color palette, typography and responsive behavior
- `script.js` — interactive navigation, dialogs and token/community behavior
- `config.js` — official links and token configuration
- `assets/` — all displayed local artwork
- `design/` — original mockup and banner reference
