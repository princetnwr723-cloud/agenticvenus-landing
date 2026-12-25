# AgenticVenus Landing v5

Apex `agenticvnus.xyz`, `www.agenticvnus.xyz` and `/free/` all serve this landing.
Signup creates the user profile only; using AgenticVenus requires downloading the PC/Android app and logging in with the same profile. After login, a plan can be bought on the landing and applies in the app. Model/key is always the user's own, including in the trial.

Cloudflare: existing project `broken-cherry-dc5d` > Settings > Builds > Connect to Git > this repo, branch `main`, build command empty, deploy command `npx wrangler deploy`. Custom Domains: `agenticvnus.xyz` and `www.agenticvnus.xyz` on this project. No secrets on the landing; keys live in the bridge.

Deploy trigger: 25 Dec 2026.
