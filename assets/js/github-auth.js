// Rowdy Website — Sign in with GitHub (OAuth). Honest state: real OAuth needs
// (1) a GitHub OAuth App client ID and (2) an auth worker holding the client
// SECRET server-side (never in this repo). Until configured, button shows
// 'setup needed' — no fake login. Setup: docs/GITHUB-LOGIN.md
export const GITHUB_CLIENT_ID = '';
export const GITHUB_AUTH_WORKER = '';
export function githubAuthConfigured(){return Boolean(GITHUB_CLIENT_ID&&GITHUB_AUTH_WORKER);}
export function authorizeUrl(state){const u=new URL('https://github.com/login/oauth/authorize');u.searchParams.set('client_id',GITHUB_CLIENT_ID);u.searchParams.set('redirect_uri',location.origin+location.pathname);u.searchParams.set('scope','read:user');u.searchParams.set('state',state);return u.toString();}
function render(el){const saved=sessionStorage.getItem('rowdy.githubUser');
 if(saved){const user=JSON.parse(saved);el.innerHTML='';const img=document.createElement('img');img.src=user.avatar_url;img.alt='';img.width=22;img.height=22;img.style.borderRadius='50%';img.style.verticalAlign='middle';const label=document.createElement('span');label.textContent=' '+user.login+' ';const out=document.createElement('button');out.type='button';out.textContent='Sign out';out.addEventListener('click',()=>{sessionStorage.removeItem('rowdy.githubUser');render(el);});el.append(img,label,out);return;}
 el.innerHTML='';const btn=document.createElement('button');btn.type='button';
 if(!githubAuthConfigured()){btn.textContent='Sign in with GitHub (setup needed)';btn.title='GitHub OAuth not configured yet — see docs/GITHUB-LOGIN.md';btn.addEventListener('click',()=>alert('GitHub sign-in is not configured yet. The site owner needs a GitHub OAuth App + auth worker — see docs/GITHUB-LOGIN.md in Rowdy-Website. No fake login is shown.'));}
 else{btn.textContent='Sign in with GitHub';btn.addEventListener('click',()=>{const s=Math.random().toString(36).slice(2);sessionStorage.setItem('rowdy.githubState',s);location.href=authorizeUrl(s);});}
 el.appendChild(btn);}
export async function initGitHubAuth(){const el=document.getElementById('github-auth');if(!el)return;
 const p=new URLSearchParams(location.search);const code=p.get('code');
 if(code&&githubAuthConfigured()){
  if(p.get('state')!==sessionStorage.getItem('rowdy.githubState')){el.textContent='GitHub sign-in failed: state mismatch.';return;}
  el.textContent='Signing in with GitHub…';
  try{const res=await fetch(GITHUB_AUTH_WORKER+'/exchange',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code})});const data=await res.json();if(!res.ok||!data.login)throw new Error(data.error||'exchange failed');sessionStorage.setItem('rowdy.githubUser',JSON.stringify(data));history.replaceState({},'',location.pathname);}
  catch(err){el.textContent='GitHub sign-in failed: '+err.message;return;}}
 render(el);}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',initGitHubAuth);
