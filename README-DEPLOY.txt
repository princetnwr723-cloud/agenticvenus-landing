AgenticVenus LAUNCH landing - Cloudflare package (updated, app-only)
Original landing as-is. No extra video-proof section added (original me jo hai wahi hai).
Agent sirf app me hai, web me nahi: har login/signup/marketplace/status/checkout
button abb /download/ par jata hai. Docs/Venus Dive/Pricing/Terms/Privacy local
pages hain. Koi purana web-app link nahi bacha.

Cloudflare: Workers & Pages > apna Pages project > New deployment > ye ZIP drop karo.
Teeno public pate landing hain: agenticvnus.xyz, www.agenticvnus.xyz aur
agenticvnus.xyz/free. Cloudflare project par Custom Domain me apex
(agenticvnus.xyz) AUR www dono jodo (www subdomain khaali nahi, www likho).
Koi app subdomain nahi banana. App sirf PC/Android app ke andar hai,
sign in bhi app ke andar; landing par Get the app -> /download/.

Routes: / landing, /free/ landing, /docs/, /venus-dive/, /pricing/, /terms/,
/privacy/, /download/ Android + PC app download.

IMPORTANT - PC app files ZIP me add karne hain (download page inhi naamo ko link karta hai):
  download/AgenticVenus-PC-Windows.zip
  download/AgenticVenus-PC-Mac.zip
  download/AgenticVenus-PC-Linux.zip
Android APK pehle se hai: download/AgenticVenus-android-debug.apk

Signup/profile: /signup/ profile banata hai (same Firebase), agent landing
par nahi chalta. App download karke same profile se login must hai.
/login/ ke baad /plans/ se Whop trial/plan buy hota hai (bridge /checkout/start).
Bridge secrets me WHOP_API_KEY bhi chahie, aur /public-config ke liye
FIREBASE_API_KEY + FIREBASE_PROJECT_ID (public config, secret nahi).
