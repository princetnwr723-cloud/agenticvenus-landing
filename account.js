
const BRIDGE="https://bridge.agenticvnus.xyz";
async function cfg(){const r=await fetch(BRIDGE+"/public-config");const j=await r.json();if(!j.firebase?.apiKey)throw new Error("Signup is being set up. Please try again soon.");return j.firebase}
async function auth(mode,email,password,name){
 const c=await cfg();const ep=mode==="signup"?"signUp":"signInWithPassword";
 const r=await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${ep}?key=${c.apiKey}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email,password,returnSecureToken:true})});
 const j=await r.json();if(!r.ok)throw new Error(j.error?.message?.replaceAll("_"," ").toLowerCase()||"Could not sign in.");
 localStorage.setItem("av_id_token",j.idToken);localStorage.setItem("av_email",j.email);
 const p=await fetch(BRIDGE+"/profile",{method:"POST",headers:{authorization:"Bearer "+j.idToken,"content-type":"application/json"},body:JSON.stringify({name:name||"",email:j.email})});
 const pj=await p.json();if(!p.ok)throw new Error(pj.message||"Profile could not be created.");return pj}
async function buy(plan){const t=localStorage.getItem("av_id_token");if(!t){location.href="/login/?next=plans";return}
 const r=await fetch(BRIDGE+"/checkout/start",{method:"POST",headers:{authorization:"Bearer "+t,"content-type":"application/json"},body:JSON.stringify({plan})});
 const j=await r.json();if(!r.ok||!j.url)throw new Error(j.message||"Checkout could not be started.");location.href=j.url}
