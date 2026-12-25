# AgenticVenus Landing v5

Apex `agenticvnus.xyz`, `www.agenticvnus.xyz` and `/free/` all serve this landing.
Signup creates the user profile only; using AgenticVenus requires downloading the PC/Android app and logging in with the same profile. After login, a plan can be bought on the landing and applies in the app. Model/key is always the user's own, including in the trial.

Cloudflare: existing project `broken-cherry-dc5d` > Settings > Builds > Connect to Git > this repo, branch `main`, build command `node decode-assets.mjs`, deploy command `npx wrangler deploy`. Custom Domains: `agenticvnus.xyz` and `www.agenticvnus.xyz` on this project. No secrets on the landing; keys live in the bridge.

## Images / binary assets

The 241 binary assets (logo, buddies, icons, og-image, font) are stored as
base64 text in `assets-b64/chunk-*.txt` because the GitHub push tool only
accepts UTF-8 text. `decode-assets.mjs` restores them to their real paths
(`logo.png`, `buddies/*.webp`, ...) with SHA-256 verification. It runs
automatically before deploy via `build.command` in `wrangler.jsonc`, and is
also the Cloudflare build command above, so either path decodes them.
`.assetsignore` keeps the base64 chunks and build files out of the deployed
site. Demo videos/posters are intentionally not included.

Deploy trigger: 25 Dec 2026.
