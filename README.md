# ARTEX Wi-Fi Defense

Public product site for **ARTEX Wi-Fi Defense** by [JpSecureNet AI](https://jpsecurenet.ai).

**Live site:** https://defense.jpsecurenet.ai/

This repository is the website only. Installer scripts, `.zip` archives, and `.tar.gz` packages do not belong here. Buyers sign in and complete Stripe checkout to unlock a download.

## Update the Stripe checkout URL

Download buttons read `window.JPSECURENET_CONFIG.stripeCheckoutUrl` from [`config.js`](config.js).

The live Payment Link is:

`https://buy.stripe.com/dRmcN6d65aJ6ek387e5sA00`

1. Open `config.js`.
2. Set `stripeCheckoutUrl` to the Stripe Payment Link.
3. Commit and push to `main`. GitHub Actions republishes the site.

The page appends `client_reference_id` so Stripe records which installer the buyer clicked:

- `?client_reference_id=artex-wifi-defense-windows`
- `?client_reference_id=artex-wifi-defense-macos-linux`

Those ids live in `clientReferenceIds` in `config.js`. If the Payment Link already has a query string, the page adds `client_reference_id` with `&` instead of a second `?`.

Plan shown on the Download & Access cards: **JpSecureNet Academy All Access — $9.90/month**. It includes ARTEX Wi-Fi Defense for Windows, macOS, and Linux, and the five JpSecureNet AI Academies. Buyers can cancel anytime. After payment, Stripe redirects them to https://jpsecurenet.ai/.

The Capabilities & Architecture article describes the local loop: Ollama models `deepseek-r1:32b` and `glm-4.7-flash`, ARTEX read-only defensive agents, no cloud telemetry, 15-minute / 5-minute / 1-minute monitoring, the dashboard at `http://127.0.0.1:8792`, HIGH or CRITICAL alerts, and reversible temporary host blocking.

JpSecureNet AI Academies linked from the page:

- [AI Practice Academy](https://practice.jpsecurenet.ai/) — Bring AI into your world.
- [AI Frontier Academy](https://frontier.jpsecurenet.ai/) — Understand what's under the hood.
- [AI Data Engineering (DataForge Academy)](https://data.jpsecurenet.ai/) — From data to intelligent systems.
- [AI Security Academy](https://security.jpsecurenet.ai/) — Secure AI. Use AI to defend.
- [AI-In-Business Academy](https://jpsecurenet.ai/) — Run your business with AI.

## Deploy

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys the static site on every push to `main`, and when you run the workflow by hand. It uses `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`.

One-time setup in the GitHub repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The workflow publishes `index.html`, `styles.css`, `config.js`, `favicon.svg`, and `CNAME`. It does not publish installer archives. `CNAME` contains `defense.jpsecurenet.ai`, so each Actions deploy keeps the custom domain.

## Preview locally

```bash
python3 -m http.server 8080
```

Open http://127.0.0.1:8080/
