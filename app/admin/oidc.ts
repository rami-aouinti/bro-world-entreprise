'use client';
type Config={enabled:boolean;issuer:string;clientId:string};
const key='bw-enterprise-oidc';
const b64=(b:Uint8Array)=>btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const random=()=>b64(crypto.getRandomValues(new Uint8Array(32)));
export async function oidcConfig():Promise<Config>{const r=await fetch('/api/v1/oidc/config',{cache:'no-store'});if(!r.ok)throw Error('OIDC unavailable');return r.json()}
export async function startOidc(config:Config){
 if(!config.enabled||!config.issuer.startsWith('https://'))throw Error('OIDC disabled');
 const verifier=random(),state=random(),challenge=b64(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
 const redirect=location.origin+'/admin/';
 sessionStorage.setItem(key,JSON.stringify({verifier,state,issuer:config.issuer,clientId:config.clientId,created:Date.now()}));
 const url=new URL(config.issuer+'/protocol/openid-connect/auth');url.search=new URLSearchParams({client_id:config.clientId,response_type:'code',scope:'openid',redirect_uri:redirect,state,code_challenge:challenge,code_challenge_method:'S256'}).toString();location.assign(url);
}
export async function finishOidc(config:Config):Promise<string|null>{
 const params=new URLSearchParams(location.search);if(!params.has('code')&&!params.has('error')){if(!config.enabled)return null;const response=await fetch('/api/v1/oidc/session',{cache:'no-store'});return response.ok&&(await response.json()).connected?'session':null;}
 history.replaceState(null,'',location.pathname);
 const raw=sessionStorage.getItem(key);sessionStorage.removeItem(key);
 if(!raw||params.has('error')||!config.enabled)throw Error('OIDC login failed');
 const saved=JSON.parse(raw);
 if(saved.state!==params.get('state')||saved.issuer!==config.issuer||saved.clientId!==config.clientId||Date.now()-saved.created>600000)throw Error('Invalid login state');
 const r=await fetch('/api/v1/oidc/exchange',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:params.get('code'),verifier:saved.verifier})});
 if(!r.ok)throw Error('OIDC exchange failed');const data=await r.json();if(data.connected!==true)throw Error('Invalid session');return 'session';
}

export async function endOidc(global=false){const r=await fetch('/api/v1/oidc/logout'+(global?'?global=1':''),{method:'POST'});if(!r.ok)throw Error('Logout failed');const d=await r.json();if(global&&typeof d.logoutUrl==='string'){const c=await oidcConfig();const url=new URL(d.logoutUrl);if(c.enabled&&url.href.startsWith(c.issuer+'/protocol/openid-connect/logout?'))location.assign(url.href);}}
