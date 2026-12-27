// @ts-nocheck
const CR_API="https://api.class-routine.jhbd.dev.cv";
/* device id + block screen */
(function(){
  var id="",K="cr_ban";
  try{id=localStorage.getItem("cr_dev")||"";if(!/^[0-9a-f]{32}$/.test(id)){id=Array.from(crypto.getRandomValues(new Uint8Array(16)),function(b){return b.toString(16).padStart(2,"0")}).join("");localStorage.setItem("cr_dev",id)}}catch(e){}
  var F=window.fetch.bind(window);
  if(id)window.fetch=function(u:any,o?:any){
    if(typeof u==="string"&&(u.indexOf(CR_API+"/api/")===0||u.indexOf("/api/")===0)){var h=new Headers(o&&o.headers||{});h.set("X-Device",id);o=Object.assign({},o,{headers:h})}
    return F(u,o)};
  function hide(){var d=document.getElementById("crban");if(d){d.remove();location.reload()}}
  function show(reason:string){
    var d=document.getElementById("crban");
    if(!d){d=document.createElement("div");d.id="crban";d.setAttribute("role","alertdialog");
      d.innerHTML=`<style>
#crban{position:fixed;inset:0;z-index:2147483647;display:flex;overflow:auto;padding:24px 18px;background:#0b0d1c;background-image:radial-gradient(90% 55% at 50% 0,rgba(239,68,68,.32),transparent 70%),radial-gradient(80% 50% at 50% 100%,rgba(79,70,229,.3),transparent 70%);color:#eef0ff;font-family:Redaction,ShurjoWeb,system-ui,sans-serif;text-align:center}
#crban *{box-sizing:border-box;font-family:inherit}
#crban .c{margin:auto;width:min(390px,100%);padding:0 20px 22px;border-radius:28px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 70px -20px #000;animation:cbin .5s ease both}
#crban .tape{margin:0 -20px 20px;height:12px;border-radius:28px 28px 0 0;background:repeating-linear-gradient(-45deg,#ef4444 0 14px,#1b1024 14px 28px)}
#crban img{display:block;width:170px;max-width:60%;height:auto;margin:0 auto 6px;animation:cbfl 3s ease-in-out infinite}
#crban .tag{display:inline-block;padding:5px 14px;border-radius:99px;background:rgba(239,68,68,.18);color:#fca5a5;font:700 11px system-ui;letter-spacing:.18em}
#crban h2{margin:12px 0 16px;font-size:23px;line-height:1.4;color:#fff}
#crban .r{text-align:left;padding:13px 16px;border-radius:16px;background:#14172e;border-left:4px solid #ef4444}
#crban .r small{display:block;color:#9aa0cf;font-size:12px;margin-bottom:3px}
#crban .r p{margin:0;font-size:15.5px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
#crban .h{margin:18px 0 10px;font-size:13.5px;line-height:1.6;color:#b9beea}
#crban a,#crban button{display:block;width:100%;padding:14px;border-radius:15px;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer}
#crban a{background:linear-gradient(135deg,#1877f2,#4f46e5);color:#fff}
#crban button{margin-top:10px;background:transparent;color:#eef0ff;border:1px solid rgba(255,255,255,.22)}
#crban .id{margin:14px 0 0;font-size:12px;color:#8a90c0}
@keyframes cbin{from{opacity:0;transform:translateY(20px)}}@keyframes cbfl{50%{transform:translateY(-7px)}}
@media(prefers-reduced-motion:reduce){#crban *{animation:none!important}}
</style><div class="c"><div class="tape"></div><img src="/blocked.png" alt=""><span class="tag">ACCESS BLOCKED</span><h2>আপনাকে ব্লক করা হয়েছে</h2><div class="r"><small>ব্লক করার কারণ</small><p id="crbanr"></p></div><p class="h">ভুল মনে হলে অ্যাডমিনকে মেসেজ দিন, সাথে নিচের আইডিটা লিখে দিন</p><a href="https://www.facebook.com/jamiul2168" target="_blank" rel="noopener noreferrer">Facebook-এ যোগাযোগ করুন</a><button type="button">আবার চেক করুন</button><p class="id"></p></div>`;
      (d.querySelector(".id") as HTMLElement).textContent=id?"আপনার ডিভাইস আইডি: "+id.slice(0,6):"";
      (d.querySelector("button") as HTMLElement).onclick=check;
      document.documentElement.appendChild(d)}
    (d.querySelector("#crbanr") as HTMLElement).textContent=reason||"উল্লেখ করা হয়নি"}
  try{var old=localStorage.getItem(K);if(old!==null)show(old)}catch(e){}
  function check(){fetch(CR_API+"/api/access",{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){
    if(!j)return;
    if(j.blocked){try{localStorage.setItem(K,j.reason||"")}catch(e){}show(j.reason)}
    else{try{localStorage.removeItem(K)}catch(e){}hide()}}).catch(function(){})}
  check();
  document.addEventListener("visibilitychange",function(){if(!document.hidden)check()});
})();
/* ---- personal data keep-safe: localStorage can be wiped by the browser (iPhone Safari after 7 idle days, low storage ...).
   A cookie copy of the small personal keys is kept and restored when localStorage comes back empty. ---- */
window.__crBk=(function(){
 var KEYS=["cr_me","cr_me_skip","cr_defgrp","cr_jk"],CK="cr_bk",last=null;
 function save(){try{
  var o={},i,v;for(i=0;i<KEYS.length;i++){v=localStorage.getItem(KEYS[i]);if(v!=null)o[KEYS[i]]=v}
  var s=JSON.stringify(o);if(s===last)return;last=s;
  if(s==="{}"){document.cookie=CK+"=;max-age=0;path=/;SameSite=Lax";return}
  document.cookie=CK+"="+encodeURIComponent(s)+";max-age=31536000;path=/;SameSite=Lax"+(location.protocol==="https:"?";Secure":"")
 }catch(e){}}
 function restore(){try{
  var m=document.cookie.match(/(?:^|; )cr_bk=([^;]*)/);if(!m)return;
  var o=JSON.parse(decodeURIComponent(m[1])),i,k;if(!o||typeof o!=="object")return;
  /* the person removed their roll on purpose? then the cookie was already cleared by save() */
  for(i=0;i<KEYS.length;i++){k=KEYS[i];if(typeof o[k]==="string"&&localStorage.getItem(k)==null)localStorage.setItem(k,o[k])}
 }catch(e){}}
 restore();save();
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 try{addEventListener("pagehide",save);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")save()});setInterval(save,5000)}catch(e){}
 return{save:save,restore:restore};
})();
function crLoad(b,p,min){if(!b||b.classList.contains("ld"))return p;min=min==null?400:min;b.classList.add("ld");b.setAttribute("aria-busy","true");const t=Date.now();Promise.resolve(p).catch(()=>{}).then(()=>new Promise(r=>setTimeout(r,Math.max(0,min-(Date.now()-t))))).then(()=>{b.classList.remove("ld");b.removeAttribute("aria-busy")});return p}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".act:not(.soon),.go,.ni,.exhero");if(b)crLoad(b,null,450)},true);
const __goApp=c=>{
 const S=(c&&c.settings&&c.settings[0])||{},u=String(S.appUrl||"").trim();
 if(!(matchMedia("(display-mode: standalone)").matches||navigator.standalone)||!navigator.onLine||!/^https?:\/\//i.test(u))return;
 const n=x=>{try{const y=new URL(x,location.href);return y.origin+y.pathname.replace(/\/index\.html$/,"/").replace(/\/+$/,"")}catch(e){return""}};
 if(n(u)===n(location.href))return;
 try{if(sessionStorage.getItem("cr_go")===u)return;sessionStorage.setItem("cr_go",u)}catch(e){}
 location.replace(u)};
const crDeptLbl=l=>{l=String(l||"").trim();return !l||/^department:?$/i.test(l)?"Dept.":l};
const iso0=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const crNum=v=>{const n=parseInt(String(v==null?"":v).replace(/[\u09e6-\u09ef]/g,c=>c.charCodeAt(0)-2534).replace(/\D/g,""),10);return n>=10&&n<=120?n:0};
// developer phone ashe Admin > Settings theke; na thakle number ar Call button lukano
const crDevPhone=v=>{const n=String(v||"").replace(/[\u09e6-\u09ef]/g,c=>c.charCodeAt(0)-2534).replace(/[^\d+]/g,"");const set=()=>{const box=document.querySelector(".dvcr");if(!box)return;const t=box.querySelector(".dvph2"),a=box.querySelector("a.call");if(t){t.textContent=n;t.style.display=n?"":"none"}if(a){if(n)a.href="tel:"+n;a.style.display=n?"":"none"}};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",set);else set()};
window.__buildCfg=c=>{  crDevPhone(c&&c.settings&&c.settings[0]&&c.settings[0].devPhone);
 if(!c||!c.routine||!c.routine.length)return false;
 const S=(c.settings&&c.settings[0])||{},sb=c.subjects||[],tc=c.teachers||[],by=Object.fromEntries(sb.map(x=>[x.code,x]));
 const rt=g=>{const o={};c.routine.filter(r=>r.g===g).forEach(r=>(o[r.day]=o[r.day]||[]).push([r.code,r.t,r.room,+r.a,+r.z,String(r.bl||"").trim()]));for(const d in o)o[d].sort((x,y)=>x[3]-y[3]);return o};
 const [y,m,d]=(S.start||iso0()).split("-").map(Number);
 window.__C={S,SHIFTS:{"1st":{name:S.shiftName||"১ম শিফট",start:S.shiftStart||""},"2nd":{name:S.shift2Name||"২য় শিফট",start:S.shift2Start||""}},
   COL:Object.fromEntries(sb.map(x=>[x.code,/^#[0-9a-f]{3,8}$/i.test(String(x.color||"").trim())?String(x.color).trim():"#6366f1"])),COL2:Object.fromEntries(sb.filter(x=>x.code&&/^#[0-9a-f]{3,8}$/i.test(String(x.color2||"").trim())).map(x=>[x.code,String(x.color2).trim()])),BLD:Object.fromEntries(sb.filter(x=>x.code&&String(x.building||"").trim()).map(x=>[x.code,String(x.building).trim()])),NM:Object.fromEntries(sb.map(x=>[x.code,x.name])),ARTN:Object.fromEntries(sb.filter(x=>x.name&&/^[a-z0-9-]+:[a-z0-9-]+$/i.test(String(x.art||"").trim())).map(x=>[x.name,String(x.art).trim()])),RA:rt("A1"),RB:rt("B1"),RA2:rt("A2"),RB2:rt("B2"),STU:c.students||[],
  TN:Object.fromEntries(tc.filter(x=>x.key&&x.name).map(x=>[x.key,x.name])),
  TEACH:tc.map(x=>({n:x.name,t:x.title,s:(by[x.code]||{}).name||"",c:x.code,g:x.groups,p:x.phone,ci:x.ci==="yes"})),
  GL:(c.links||[]).map(x=>({n:x.name,s:x.sub,g:x.group||undefined,wa:x.wa,ms:x.ms||null})),
  GUIDES:Object.fromEntries((c.groups||[]).map(x=>[x.id,{n:x.guide,t:x.title,p:x.phone}])),HOL:(c.holidays||[]).filter(x=>x.from).map(x=>({f:x.from,t:x.to||x.from,r:x.reason||"",ev:x.kind==="event"})),EX:(c.exams||[]).filter(x=>x&&x.date).map(x=>({g:x.g||"",ti:String(x.title||""),c:String(x.code||""),d:String(x.date),s:String(x.start||""),e:String(x.end||""),rm:String(x.room||""),n:String(x.note||"")})),TCH:(c.timings||[]).filter(x=>x.sc&&x.from&&(x.start||x.len)).map(x=>({sc:x.sc,f:x.from,t:x.to||"",s:x.start||"",l:+x.len||0,r:x.reason||"",ev:x.kind==="event"})),PLEN:crNum(S.periodLen),START:new Date(y,m-1,d),NOTICES:(c.notices||[]).slice(),HW:(c.homework||[]).slice(),FILES:(c.files||[]).filter(x=>x&&x.title&&(/^https:\/\/\S+$/i.test(String(x.url||"").trim())||x.file&&/^(image\/(jpeg|png|webp|gif|avif|bmp)|application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet|presentationml\.presentation)|application\/vnd\.ms-(excel|powerpoint)|text\/(plain|csv))$/i.test(String(x.mime||"")))).map(x=>Object.assign({},x,{cat:x.cat==="Cover Page"?"Tools":["Tools","Files","Main Routine"].includes(x.cat)?x.cat:"Files"})),MEM:(c.memories||[]).filter(x=>x&&typeof x.file==="string"&&/^[0-9a-f]{16}$/.test(x.file)&&/^image\//i.test(String(x.mime||""))).map(x=>({by:String(x.by||""),al:String(x.album||""),t:String(x.title||""),d:String(x.date||""),x:String(x.text||""),f:x.file,n:String(x.fname||"")}))};
 return true};
window.__crBlock=()=>{try{localStorage.removeItem("cr_cfg");localStorage.removeItem("cr_sync")}catch(e){}
 try{window.caches&&caches.keys().then(ks=>ks.forEach(k=>caches.open(k).then(c=>c.keys().then(rs=>rs.forEach(r=>{if(/\/api\/(public|feedback)/.test(r.url))c.delete(r)})))))}catch(e){}
 try{if(document.getElementById("crblk"))return;
  const st=document.createElement("style");st.textContent=`
#crblk{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:20px;overflow:auto;background:radial-gradient(120% 70% at 50% 0,#dfe3ff 0,#f4f5fc 62%);font-family:"Redaction","ShurjoWeb",system-ui,sans-serif;color:#1e2255;animation:crbf .3s ease}
#crblk .crbc{width:min(380px,100%);box-sizing:border-box;background:#fff;border-radius:28px;padding:30px 22px 22px;text-align:center;box-shadow:0 28px 64px -18px rgba(40,50,140,.38),0 2px 6px rgba(40,50,140,.08);animation:crbp .5s cubic-bezier(.2,.9,.3,1.15)}
#crblk .crbi{width:88px;height:88px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;color:#dc2626;background:linear-gradient(135deg,#fee2e2,#fecaca);box-shadow:0 0 0 8px rgba(239,68,68,.09),0 0 0 18px rgba(239,68,68,.04);animation:crbz 2.4s ease-in-out infinite}
#crblk h2{margin:0 0 8px;font-size:20px;line-height:1.35;font-weight:700}
#crblk .crbb{margin:0;font-size:14.5px;line-height:1.65;color:#475085}
#crblk .crbe{margin:8px 0 0;font-size:12.5px;line-height:1.5;color:#8087b3}
#crblk .crbd{height:1px;margin:20px 0 16px;background:linear-gradient(90deg,transparent,#dfe3f5,transparent)}
#crblk .crbn{margin:0 0 12px;font-size:13.5px;font-weight:700;color:#334}
#crblk .crbl,#crblk .crbl span,#crblk h2,#crblk p,#crblk .crbh{font-family:inherit}
#crblk .crbl{display:flex;align-items:center;justify-content:center;gap:10px;min-height:50px;border-radius:15px;color:#fff;text-decoration:none;font-weight:700;font-size:14.5px;background:linear-gradient(135deg,#1877f2,#0a58d0);box-shadow:0 12px 24px -8px rgba(24,119,242,.55);transition:transform .15s,filter .2s}
#crblk .crbl:active{transform:scale(.97)}#crblk .crbl:hover{filter:brightness(1.07)}
#crblk .crbl svg{flex:none}
#crblk .crbh{display:block;margin-top:10px;font-size:12px;color:#8087b3;letter-spacing:.02em}
@keyframes crbf{from{opacity:0}to{opacity:1}}
@keyframes crbp{from{opacity:0;transform:translateY(24px) scale(.94)}to{opacity:1;transform:none}}
@keyframes crbz{50%{transform:scale(1.05)}}
@media(prefers-color-scheme:dark){#crblk{background:radial-gradient(120% 70% at 50% 0,#252a5c 0,#0f1226 62%);color:#e8eaff}#crblk .crbc{background:#171a35;box-shadow:0 28px 64px -18px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.06)}#crblk .crbb{color:#b6bbe0}#crblk .crbe,#crblk .crbh{color:#8a90c0}#crblk .crbn{color:#dfe2ff}#crblk .crbi{background:linear-gradient(135deg,#4c1d24,#7f1d1d);color:#fca5a5}#crblk .crbd{background:linear-gradient(90deg,transparent,#2c3166,transparent)}}
@media(prefers-reduced-motion:reduce){#crblk,#crblk .crbc,#crblk .crbi{animation:none}}`;
  const d=document.createElement("div");d.id="crblk";d.setAttribute("role","alertdialog");d.setAttribute("aria-modal","true");
  d.innerHTML=`<div class="crbc"><div class="crbi"><svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/></svg></div><h2>অ্যাক্সেস অনুমোদিত নয়</h2><p class="crbb">এই ওয়েবসাইট থেকে রুটিন দেখা যাবে না। অনুগ্রহ করে অফিসিয়াল লিংক থেকে অ্যাপটি খুলুন।</p><p class="crbe">Access denied · This website is not allowed to load the routine.</p><div class="crbd"></div><p class="crbn">সমস্যা মনে হলে অ্যাডমিনের সাথে যোগাযোগ করুন</p><a class="crbl" href="https://www.facebook.com/jamiul2168" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-.9.4-1.7 1.8-1.7h1.5V4.1S15.9 3.9 14.7 3.9c-2.6 0-4.2 1.5-4.2 4.3v2.5H7.8V14h2.7v8z"/></svg><span>Facebook-এ যোগাযোগ করুন</span></a><span class="crbh">facebook.com/jamiul2168</span></div>`;
  document.documentElement.appendChild(st);document.documentElement.appendChild(d);if(document.body)document.body.style.display="none"}catch(e){}};
window.__loadCfg=async()=>{
 const K="cr_cfg";let c=null;try{c=JSON.parse(localStorage.getItem(K))}catch(e){}
 if(!CR_API.includes("YOUR-WORKER"))try{const r=await fetch(CR_API+"/api/public",{signal:AbortSignal.timeout(c?1500:7000)});if(r.status===403){const j=await r.json().catch(()=>null);if(!j||!j.blocked)window.__crBlock();throw new Error("blocked")}if(r.ok){const fresh=!r.headers.get("X-CR-Cache");c=await r.json();localStorage.setItem(K,JSON.stringify(c));if(fresh){localStorage.setItem("cr_sync",String(Date.now()));try{window.__crShow&&window.__crShow()}catch(e){}}}}catch(e){if(e&&e.message==="blocked")throw e;try{if(!localStorage.getItem("cr_sync"))setTimeout(()=>{fetch(CR_API+"/api/public",{cache:"no-store",signal:AbortSignal.timeout(20000)}).then(r=>r.ok&&!r.headers.get("X-CR-Cache")?r.json():null).then(j=>{if(!j)return;localStorage.setItem(K,JSON.stringify(j));localStorage.setItem("cr_sync",String(Date.now()));try{window.__crShow&&window.__crShow()}catch(e){}try{window.__buildCfg(j)&&window.__crApply&&window.__crApply()}catch(e){}}).catch(()=>{})},1500)}catch(e){}}
 __goApp(c);
 window.__buildCfg(c)
};
;
window.__tk=S=>{const el=document.getElementById("tkr");if(!el)return;
 const L=String(S&&S.tickerText||"").split(/\n+/).map(x=>x.trim()).filter(Boolean);
 if(!L.length||(S&&S.tickerOn==="off")){el.hidden=true;el.innerHTML="";return}
 const c=/^#[0-9a-f]{3,8}$/i.test(S.tickerColor||"")?S.tickerColor:"";
 const px={slow:30,normal:50,fast:85}[S.tickerSpeed]||50;
 const build=()=>{
  el.hidden=false;
  const host=document.createElement("div");host.className="tkr";host.id="tkr";
  if(c){host.style.setProperty("--tk",c);host.style.color=c}
  host.innerHTML='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg><span class="tkl">Notice</span><div class="tkv"><div class="tkt"></div></div>';
  el.replaceWith(host);
  const v=host.querySelector(".tkv"),t=host.querySelector(".tkt"),txt=L.join("   •   ");
  const unit=()=>{const u=document.createElement("span");u.textContent=txt;return u};
  const fill=()=>{t.innerHTML="";t.style.removeProperty("--d");t.appendChild(unit());const w=t.scrollWidth,vw=v.clientWidth||300;
   const n=Math.max(1,Math.ceil(vw/Math.max(w,1)));t.innerHTML="";for(let i=0;i<n*2;i++)t.appendChild(unit());
   const half=t.scrollWidth/2;t.style.setProperty("--d",Math.max(6,half/px)+"s")};
  fill();
  let to;addEventListener("resize",()=>{clearTimeout(to);to=setTimeout(fill,200)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fill)};
 build()};
;
window.__mt=S=>{
 if(!S||S.maintOn!=="on")return;
 const BN=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
 let end=null;
 if(S.maintEnd&&/^\d{4}-\d{2}-\d{2}$/.test(S.maintEnd)){end=new Date(S.maintEnd+"T"+(/^\d{2}:\d{2}$/.test(S.maintEndTime||"")?S.maintEndTime+":00":"23:59:59"));if(isNaN(end))end=null}
 if(end&&end<=new Date())return;
 const block=S.maintBlock==="no";
 const link=/^https?:\/\//i.test(S.maintLink||"")?S.maintLink:"https://facebook.com/jamiul";
 const T=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 const SV=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
 const CAL='<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.5v4M16 2.5v4"/>';
 const star=(x,y,s,c,cl)=>'<path class="'+cl+'" style="transform-origin:'+x+'px '+y+'px" d="M'+x+' '+(y-s)+'l'+(s*.28)+' '+(s*.72)+'l'+(s*.72)+' '+(s*.28)+'l-'+(s*.72)+' '+(s*.28)+'l-'+(s*.28)+' '+(s*.72)+'l-'+(s*.28)+'-'+(s*.72)+'l-'+(s*.72)+'-'+(s*.28)+'l'+(s*.72)+'-'+(s*.28)+'z" fill="'+c+'"/>';
 const ART=`<svg viewBox="0 -14 400 214" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<linearGradient id="mtgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b2bd0"/><stop offset="1" stop-color="#9a107a"/></linearGradient>
<linearGradient id="mtgC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4617b4"/><stop offset=".55" stop-color="#6b149a"/><stop offset="1" stop-color="#9a107a"/></linearGradient>
<linearGradient id="mtgW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d89a4d"/><stop offset="1" stop-color="#8a5420"/></linearGradient>
<linearGradient id="mtgS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f4fb"/><stop offset=".6" stop-color="#b4bdd3"/><stop offset="1" stop-color="#7d89a8"/></linearGradient>
<radialGradient id="mtgF"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ffd28a"/><stop offset="1" stop-color="#ffd28a" stop-opacity="0"/></radialGradient></defs><ellipse cx="200" cy="190" rx="190" ry="8" fill="#e5def7" opacity=".7"/><g stroke-linecap="round"><path d="M92 188L112 104M112 188L132 104" stroke="#a8732f" stroke-width="3.2" fill="none"/><path d="M110.1 112L130.1 112" stroke="#c89a58" stroke-width="2.6"/><path d="M106.3 128L126.3 128" stroke="#c89a58" stroke-width="2.6"/><path d="M102.5 144L122.5 144" stroke="#c89a58" stroke-width="2.6"/><path d="M98.7 160L118.7 160" stroke="#c89a58" stroke-width="2.6"/><path d="M94.9 176L114.9 176" stroke="#c89a58" stroke-width="2.6"/></g><rect x="268" y="112" width="36" height="24.6" rx="2" fill="#e3b06a" stroke="#a8732f" stroke-width="1.3"/><path d="M268 112 L304 136.6M304 112 L268 136.6" stroke="#c28a43" stroke-width="1"/><rect x="268" y="136.6" width="36" height="24.6" rx="2" fill="#e3b06a" stroke="#a8732f" stroke-width="1.3"/><path d="M268 136.6 L304 161.2M304 136.6 L268 161.2" stroke="#c28a43" stroke-width="1"/><rect x="268" y="161.2" width="36" height="24.6" rx="2" fill="#e3b06a" stroke="#a8732f" stroke-width="1.3"/><path d="M268 161.2 L304 185.79999999999998M304 161.2 L268 185.79999999999998" stroke="#c28a43" stroke-width="1"/><g class="sw"><rect x="148" y="65" width="110" height="124" rx="14" fill="#cfc4ee" opacity=".35"/><rect x="145" y="60" width="110" height="124" rx="14" fill="#fff" stroke="#ddd5f3" stroke-width="1.5"/><path d="M145 74a14 14 0 0 1 14-14h82a14 14 0 0 1 14 14v10H145z" fill="url(#mtgA)"/><circle cx="159" cy="72" r="3.2" fill="#fff" opacity=".95"/><circle cx="170" cy="72" r="3.2" fill="#fff" opacity=".7"/><circle cx="181" cy="72" r="3.2" fill="#fff" opacity=".5"/><rect x="194" y="67.5" width="50" height="9" rx="4.5" fill="#fff" opacity=".28"/><rect x="161" y="98" width="62" height="8" rx="4" fill="#ece8f8"/><rect x="161" y="112" width="78" height="8" rx="4" fill="#f3f0fb"/><rect x="161" y="126" width="50" height="8" rx="4" fill="#ece8f8"/><rect x="161" y="146" width="78" height="10" rx="5" fill="#ece8f8"/><rect x="161" y="146" width="36" height="10" rx="5" fill="url(#mtgC)"/><rect x="161" y="164" width="44" height="7" rx="3.5" fill="#f3f0fb"/><g class="cr" fill="none" stroke="#4617b4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M145 153.6l12 -8l4 -12l9 -5"/><path pathLength="1" d="M157 145.6l13 6l4 12"/><path pathLength="1" d="M145 153.6l11 9l-1 10"/></g><g class="cr" fill="none" stroke="#4617b4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M145 83.5l12 -8l4 -12l9 -5"/><path pathLength="1" d="M157 75.5l13 6l4 12"/><path pathLength="1" d="M145 83.5l11 9l-1 10"/></g><g class="cr" fill="none" stroke="#4617b4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M255 155.4l-12 -8l-4 -12l-9 -5"/><path pathLength="1" d="M243 147.4l-13 6l-4 12"/><path pathLength="1" d="M255 155.4l-11 9l-1 10"/></g><g class="cr" fill="none" stroke="#4617b4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M255 89.5l-12 -8l-4 -12l-9 -5"/><path pathLength="1" d="M243 81.5l-13 6l-4 12"/><path pathLength="1" d="M255 89.5l-11 9l-1 10"/></g><g class="cr" fill="none" stroke="#4617b4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M183 60l6 10l-5 10l7 9"/><path pathLength="1" d="M189 70l11 3l4 10"/><path pathLength="1" d="M184 80l-9 5"/></g><g class="cr" fill="none" stroke="#4617b4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M215 60l6 10l-5 10l7 9"/><path pathLength="1" d="M221 70l11 3l4 10"/><path pathLength="1" d="M216 80l-9 5"/></g></g><g transform="translate(6.76 70.8) scale(0.72 0.72)" style="--d:0s"><g class="fx"><circle cx="192" cy="115" r="17" fill="url(#mtgF)"/><path transform="translate(-1 1)" d="M193 100l3 10 10-3-7 8 9 6-11 0 1 11-6-9-7 8 1-11-11-3 10-5-5-10 8 5z" fill="#fff" stroke="#f5a524" stroke-width="1" stroke-linejoin="round"/></g><circle class="rg" cx="192" cy="115" r="10" fill="none" stroke="#f5a524" stroke-width="2"/><ellipse cx="130" cy="162" rx="30" ry="4.5" fill="#cfc4ee" opacity=".75"/><ellipse class="du" cx="104" cy="160" rx="9" ry="4" fill="#d9d1f0"/><ellipse class="du" cx="156" cy="160" rx="9" ry="4" fill="#d9d1f0"/><g class="mn">
<path d="M126 126L116 146L110 159" stroke="#1f1a4d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="102" y="157" width="16" height="6" rx="3" fill="#12102e"/>
<path d="M133 126L142 144L146 159" stroke="#2d2670" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="140" y="157" width="17" height="6" rx="3" fill="#1a1640"/>
<path d="M114 88q0-8 10-8h10q10 0 10 8v30q0 10-10 10h-10q-10 0-10-10z" fill="url(#mtgA)"/><rect x="114" y="108" width="30" height="5" fill="#fde68a" opacity=".92"/>
<rect x="124" y="75" width="8" height="8" fill="#e3ae88"/>
<g class="ax" style="--h:17deg"><path d="M127 98L166 95" stroke="#36148f" stroke-width="7" stroke-linecap="round"/>
<rect x="140" y="92.2" width="58" height="4.2" rx="2.1" fill="url(#mtgW)"/><circle cx="141" cy="94.3" r="3" fill="#8a5420"/>
<circle cx="168" cy="94.6" r="4.2" fill="#e3ae88"/>
<path d="M128 92L152 94" stroke="#5a2bd0" stroke-width="8.5" stroke-linecap="round"/><circle cx="152" cy="94.3" r="4.8" fill="#f1c7a5"/>
<rect x="173" y="87" width="8" height="14" rx="2" fill="#6b7694"/>
<path d="M180 83L192 79.5Q203 94 192 108.5L180 105z" fill="url(#mtgS)" stroke="#5b6785" stroke-width="1.2" stroke-linejoin="round"/><path d="M192 80Q202.5 94 192 108" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/></g><ellipse cx="128" cy="67" rx="12.5" ry="13.5" fill="#f1c7a5"/><circle cx="118" cy="69" r="3" fill="#e3ae88"/>
<path d="M114 66a14 13 0 0 1 28 0z" fill="#fbbf24"/><rect x="125.5" y="52.5" width="5" height="9" rx="2" fill="#f59e0b"/><path d="M111 65.5h40a2.2 2.2 0 0 1 0 4.4H111z" fill="#f59e0b"/>
<circle cx="134" cy="73" r="1.6" fill="#1e1b4b"/><path d="M130 69.3l7 2.2" stroke="#1e1b4b" stroke-width="1.6" stroke-linecap="round"/><path d="M139 74l2 3h-2" stroke="#d99a73" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M133 79.5q3 1.4 6-.4" stroke="#a0522d" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g><g class="dx" style="--dx:-18px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#5b2bd0" style="--up:30px;--dn:18px;--r:-200deg"/></g><g class="dx" style="--dx:-4px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#c9bff2" style="--up:42px;--dn:14px;--r:240deg"/></g><g class="dx" style="--dx:16px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#9a107a" style="--up:46px;--dn:24px;--r:-260deg"/></g><g class="dx" style="--dx:30px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#f5a524" style="--up:30px;--dn:40px;--r:180deg"/></g></g><g transform="translate(393.2 77.2) scale(-0.68 0.68)" style="--d:0.05s"><g class="fx"><circle cx="192" cy="115" r="17" fill="url(#mtgF)"/><path transform="translate(-1 1)" d="M193 100l3 10 10-3-7 8 9 6-11 0 1 11-6-9-7 8 1-11-11-3 10-5-5-10 8 5z" fill="#fff" stroke="#f5a524" stroke-width="1" stroke-linejoin="round"/></g><circle class="rg" cx="192" cy="115" r="10" fill="none" stroke="#f5a524" stroke-width="2"/><ellipse cx="130" cy="162" rx="30" ry="4.5" fill="#cfc4ee" opacity=".75"/><ellipse class="du" cx="104" cy="160" rx="9" ry="4" fill="#d9d1f0"/><ellipse class="du" cx="156" cy="160" rx="9" ry="4" fill="#d9d1f0"/><g class="mn">
<path d="M126 126L116 146L110 159" stroke="#1f1a4d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="102" y="157" width="16" height="6" rx="3" fill="#12102e"/>
<path d="M133 126L142 144L146 159" stroke="#2d2670" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="140" y="157" width="17" height="6" rx="3" fill="#1a1640"/>
<path d="M114 88q0-8 10-8h10q10 0 10 8v30q0 10-10 10h-10q-10 0-10-10z" fill="url(#mtgA)"/><rect x="114" y="108" width="30" height="5" fill="#fde68a" opacity=".92"/>
<rect x="124" y="75" width="8" height="8" fill="#e3ae88"/>
<g class="ax" style="--h:17deg"><path d="M127 98L166 95" stroke="#36148f" stroke-width="7" stroke-linecap="round"/>
<rect x="140" y="92.2" width="58" height="4.2" rx="2.1" fill="url(#mtgW)"/><circle cx="141" cy="94.3" r="3" fill="#8a5420"/>
<circle cx="168" cy="94.6" r="4.2" fill="#e3ae88"/>
<path d="M128 92L152 94" stroke="#5a2bd0" stroke-width="8.5" stroke-linecap="round"/><circle cx="152" cy="94.3" r="4.8" fill="#f1c7a5"/>
<rect x="173" y="87" width="8" height="14" rx="2" fill="#6b7694"/>
<path d="M180 83L192 79.5Q203 94 192 108.5L180 105z" fill="url(#mtgS)" stroke="#5b6785" stroke-width="1.2" stroke-linejoin="round"/><path d="M192 80Q202.5 94 192 108" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/></g><ellipse cx="128" cy="67" rx="12.5" ry="13.5" fill="#f1c7a5"/><circle cx="118" cy="69" r="3" fill="#e3ae88"/>
<path d="M114 66a14 13 0 0 1 28 0z" fill="#fbbf24"/><rect x="125.5" y="52.5" width="5" height="9" rx="2" fill="#f59e0b"/><path d="M111 65.5h40a2.2 2.2 0 0 1 0 4.4H111z" fill="#f59e0b"/>
<circle cx="134" cy="73" r="1.6" fill="#1e1b4b"/><path d="M130 69.3l7 2.2" stroke="#1e1b4b" stroke-width="1.6" stroke-linecap="round"/><path d="M139 74l2 3h-2" stroke="#d99a73" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M133 79.5q3 1.4 6-.4" stroke="#a0522d" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g><g class="dx" style="--dx:-18px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#5b2bd0" style="--up:30px;--dn:18px;--r:-200deg"/></g><g class="dx" style="--dx:-4px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#c9bff2" style="--up:42px;--dn:14px;--r:240deg"/></g><g class="dx" style="--dx:16px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#9a107a" style="--up:46px;--dn:24px;--r:-260deg"/></g><g class="dx" style="--dx:30px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#f5a524" style="--up:30px;--dn:40px;--r:180deg"/></g></g><g transform="translate(49 26) scale(0.5 0.5)" style="--d:-0.04s"><g class="fx"><circle cx="192" cy="115" r="17" fill="url(#mtgF)"/><path transform="translate(-1 1)" d="M193 100l3 10 10-3-7 8 9 6-11 0 1 11-6-9-7 8 1-11-11-3 10-5-5-10 8 5z" fill="#fff" stroke="#f5a524" stroke-width="1" stroke-linejoin="round"/></g><circle class="rg" cx="192" cy="115" r="10" fill="none" stroke="#f5a524" stroke-width="2"/><ellipse class="du" cx="104" cy="160" rx="9" ry="4" fill="#d9d1f0"/><ellipse class="du" cx="156" cy="160" rx="9" ry="4" fill="#d9d1f0"/><g class="mn">
<path d="M126 126L116 146L110 159" stroke="#1f1a4d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="102" y="157" width="16" height="6" rx="3" fill="#12102e"/>
<path d="M133 126L142 144L146 159" stroke="#2d2670" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="140" y="157" width="17" height="6" rx="3" fill="#1a1640"/>
<path d="M114 88q0-8 10-8h10q10 0 10 8v30q0 10-10 10h-10q-10 0-10-10z" fill="url(#mtgA)"/><rect x="114" y="108" width="30" height="5" fill="#fde68a" opacity=".92"/>
<rect x="124" y="75" width="8" height="8" fill="#e3ae88"/>
<g class="ax" style="--h:17deg"><path d="M127 98L166 95" stroke="#36148f" stroke-width="7" stroke-linecap="round"/>
<rect x="140" y="92.2" width="58" height="4.2" rx="2.1" fill="url(#mtgW)"/><circle cx="141" cy="94.3" r="3" fill="#8a5420"/>
<circle cx="168" cy="94.6" r="4.2" fill="#e3ae88"/>
<path d="M128 92L152 94" stroke="#5a2bd0" stroke-width="8.5" stroke-linecap="round"/><circle cx="152" cy="94.3" r="4.8" fill="#f1c7a5"/>
<rect x="173" y="87" width="8" height="14" rx="2" fill="#6b7694"/>
<path d="M180 83L192 79.5Q203 94 192 108.5L180 105z" fill="url(#mtgS)" stroke="#5b6785" stroke-width="1.2" stroke-linejoin="round"/><path d="M192 80Q202.5 94 192 108" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/></g><ellipse cx="128" cy="67" rx="12.5" ry="13.5" fill="#f1c7a5"/><circle cx="118" cy="69" r="3" fill="#e3ae88"/>
<path d="M114 66a14 13 0 0 1 28 0z" fill="#fbbf24"/><rect x="125.5" y="52.5" width="5" height="9" rx="2" fill="#f59e0b"/><path d="M111 65.5h40a2.2 2.2 0 0 1 0 4.4H111z" fill="#f59e0b"/>
<circle cx="134" cy="73" r="1.6" fill="#1e1b4b"/><path d="M130 69.3l7 2.2" stroke="#1e1b4b" stroke-width="1.6" stroke-linecap="round"/><path d="M139 74l2 3h-2" stroke="#d99a73" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M133 79.5q3 1.4 6-.4" stroke="#a0522d" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g><g class="dx" style="--dx:-18px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#5b2bd0" style="--up:30px;--dn:18px;--r:-200deg"/></g><g class="dx" style="--dx:-4px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#c9bff2" style="--up:42px;--dn:14px;--r:240deg"/></g><g class="dx" style="--dx:16px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#9a107a" style="--up:46px;--dn:24px;--r:-260deg"/></g><g class="dx" style="--dx:30px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#f5a524" style="--up:30px;--dn:40px;--r:180deg"/></g></g><g transform="translate(351 32) scale(-0.5 0.5)" style="--d:0.07s"><g class="fx"><circle cx="192" cy="115" r="17" fill="url(#mtgF)"/><path transform="translate(-1 1)" d="M193 100l3 10 10-3-7 8 9 6-11 0 1 11-6-9-7 8 1-11-11-3 10-5-5-10 8 5z" fill="#fff" stroke="#f5a524" stroke-width="1" stroke-linejoin="round"/></g><circle class="rg" cx="192" cy="115" r="10" fill="none" stroke="#f5a524" stroke-width="2"/><ellipse class="du" cx="104" cy="160" rx="9" ry="4" fill="#d9d1f0"/><ellipse class="du" cx="156" cy="160" rx="9" ry="4" fill="#d9d1f0"/><g class="mn">
<path d="M126 126L116 146L110 159" stroke="#1f1a4d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="102" y="157" width="16" height="6" rx="3" fill="#12102e"/>
<path d="M133 126L142 144L146 159" stroke="#2d2670" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="140" y="157" width="17" height="6" rx="3" fill="#1a1640"/>
<path d="M114 88q0-8 10-8h10q10 0 10 8v30q0 10-10 10h-10q-10 0-10-10z" fill="url(#mtgA)"/><rect x="114" y="108" width="30" height="5" fill="#fde68a" opacity=".92"/>
<rect x="124" y="75" width="8" height="8" fill="#e3ae88"/>
<g class="ax" style="--h:17deg"><path d="M127 98L166 95" stroke="#36148f" stroke-width="7" stroke-linecap="round"/>
<rect x="140" y="92.2" width="58" height="4.2" rx="2.1" fill="url(#mtgW)"/><circle cx="141" cy="94.3" r="3" fill="#8a5420"/>
<circle cx="168" cy="94.6" r="4.2" fill="#e3ae88"/>
<path d="M128 92L152 94" stroke="#5a2bd0" stroke-width="8.5" stroke-linecap="round"/><circle cx="152" cy="94.3" r="4.8" fill="#f1c7a5"/>
<rect x="173" y="87" width="8" height="14" rx="2" fill="#6b7694"/>
<path d="M180 83L192 79.5Q203 94 192 108.5L180 105z" fill="url(#mtgS)" stroke="#5b6785" stroke-width="1.2" stroke-linejoin="round"/><path d="M192 80Q202.5 94 192 108" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/></g><ellipse cx="128" cy="67" rx="12.5" ry="13.5" fill="#f1c7a5"/><circle cx="118" cy="69" r="3" fill="#e3ae88"/>
<path d="M114 66a14 13 0 0 1 28 0z" fill="#fbbf24"/><rect x="125.5" y="52.5" width="5" height="9" rx="2" fill="#f59e0b"/><path d="M111 65.5h40a2.2 2.2 0 0 1 0 4.4H111z" fill="#f59e0b"/>
<circle cx="134" cy="73" r="1.6" fill="#1e1b4b"/><path d="M130 69.3l7 2.2" stroke="#1e1b4b" stroke-width="1.6" stroke-linecap="round"/><path d="M139 74l2 3h-2" stroke="#d99a73" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M133 79.5q3 1.4 6-.4" stroke="#a0522d" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g><g class="dx" style="--dx:-18px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#5b2bd0" style="--up:30px;--dn:18px;--r:-200deg"/></g><g class="dx" style="--dx:-4px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#c9bff2" style="--up:42px;--dn:14px;--r:240deg"/></g><g class="dx" style="--dx:16px"><rect class="dy" x="189" y="111" width="6" height="4" rx="1.2" fill="#9a107a" style="--up:46px;--dn:24px;--r:-260deg"/></g><g class="dx" style="--dx:30px"><rect class="dy" x="189" y="111" width="5" height="5" rx="1.2" fill="#f5a524" style="--up:30px;--dn:40px;--r:180deg"/></g></g><g transform="translate(99 -20) scale(0.5 0.5)" style="--d:-0.06s"><g class="fx"><circle cx="168" cy="156" r="17" fill="url(#mtgF)"/><path transform="translate(-25 42)" d="M193 100l3 10 10-3-7 8 9 6-11 0 1 11-6-9-7 8 1-11-11-3 10-5-5-10 8 5z" fill="#fff" stroke="#f5a524" stroke-width="1" stroke-linejoin="round"/></g><circle class="rg" cx="168" cy="156" r="10" fill="none" stroke="#f5a524" stroke-width="2"/><ellipse class="du" cx="104" cy="160" rx="9" ry="4" fill="#d9d1f0"/><ellipse class="du" cx="156" cy="160" rx="9" ry="4" fill="#d9d1f0"/><g class="mn">
<path d="M126 126L116 146L110 159" stroke="#1f1a4d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="102" y="157" width="16" height="6" rx="3" fill="#12102e"/>
<path d="M133 126L142 144L146 159" stroke="#2d2670" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="140" y="157" width="17" height="6" rx="3" fill="#1a1640"/>
<path d="M114 88q0-8 10-8h10q10 0 10 8v30q0 10-10 10h-10q-10 0-10-10z" fill="url(#mtgA)"/><rect x="114" y="108" width="30" height="5" fill="#fde68a" opacity=".92"/>
<rect x="124" y="75" width="8" height="8" fill="#e3ae88"/>
<g class="ax" style="--h:57deg"><path d="M127 98L166 95" stroke="#36148f" stroke-width="7" stroke-linecap="round"/>
<rect x="140" y="92.2" width="58" height="4.2" rx="2.1" fill="url(#mtgW)"/><circle cx="141" cy="94.3" r="3" fill="#8a5420"/>
<circle cx="168" cy="94.6" r="4.2" fill="#e3ae88"/>
<path d="M128 92L152 94" stroke="#5a2bd0" stroke-width="8.5" stroke-linecap="round"/><circle cx="152" cy="94.3" r="4.8" fill="#f1c7a5"/>
<rect x="173" y="87" width="8" height="14" rx="2" fill="#6b7694"/>
<path d="M180 83L192 79.5Q203 94 192 108.5L180 105z" fill="url(#mtgS)" stroke="#5b6785" stroke-width="1.2" stroke-linejoin="round"/><path d="M192 80Q202.5 94 192 108" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/></g><ellipse cx="128" cy="67" rx="12.5" ry="13.5" fill="#f1c7a5"/><circle cx="118" cy="69" r="3" fill="#e3ae88"/>
<path d="M114 66a14 13 0 0 1 28 0z" fill="#fbbf24"/><rect x="125.5" y="52.5" width="5" height="9" rx="2" fill="#f59e0b"/><path d="M111 65.5h40a2.2 2.2 0 0 1 0 4.4H111z" fill="#f59e0b"/>
<circle cx="134" cy="73" r="1.6" fill="#1e1b4b"/><path d="M130 69.3l7 2.2" stroke="#1e1b4b" stroke-width="1.6" stroke-linecap="round"/><path d="M139 74l2 3h-2" stroke="#d99a73" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M133 79.5q3 1.4 6-.4" stroke="#a0522d" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g><g class="dx" style="--dx:-18px"><rect class="dy" x="165" y="152" width="6" height="4" rx="1.2" fill="#5b2bd0" style="--up:30px;--dn:18px;--r:-200deg"/></g><g class="dx" style="--dx:-4px"><rect class="dy" x="165" y="152" width="5" height="5" rx="1.2" fill="#c9bff2" style="--up:42px;--dn:14px;--r:240deg"/></g><g class="dx" style="--dx:16px"><rect class="dy" x="165" y="152" width="6" height="4" rx="1.2" fill="#9a107a" style="--up:46px;--dn:24px;--r:-260deg"/></g><g class="dx" style="--dx:30px"><rect class="dy" x="165" y="152" width="5" height="5" rx="1.2" fill="#f5a524" style="--up:30px;--dn:40px;--r:180deg"/></g></g><g transform="translate(299 -20) scale(-0.5 0.5)" style="--d:0.03s"><g class="fx"><circle cx="168" cy="156" r="17" fill="url(#mtgF)"/><path transform="translate(-25 42)" d="M193 100l3 10 10-3-7 8 9 6-11 0 1 11-6-9-7 8 1-11-11-3 10-5-5-10 8 5z" fill="#fff" stroke="#f5a524" stroke-width="1" stroke-linejoin="round"/></g><circle class="rg" cx="168" cy="156" r="10" fill="none" stroke="#f5a524" stroke-width="2"/><ellipse class="du" cx="104" cy="160" rx="9" ry="4" fill="#d9d1f0"/><ellipse class="du" cx="156" cy="160" rx="9" ry="4" fill="#d9d1f0"/><g class="mn">
<path d="M126 126L116 146L110 159" stroke="#1f1a4d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="102" y="157" width="16" height="6" rx="3" fill="#12102e"/>
<path d="M133 126L142 144L146 159" stroke="#2d2670" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="140" y="157" width="17" height="6" rx="3" fill="#1a1640"/>
<path d="M114 88q0-8 10-8h10q10 0 10 8v30q0 10-10 10h-10q-10 0-10-10z" fill="url(#mtgA)"/><rect x="114" y="108" width="30" height="5" fill="#fde68a" opacity=".92"/>
<rect x="124" y="75" width="8" height="8" fill="#e3ae88"/>
<g class="ax" style="--h:57deg"><path d="M127 98L166 95" stroke="#36148f" stroke-width="7" stroke-linecap="round"/>
<rect x="140" y="92.2" width="58" height="4.2" rx="2.1" fill="url(#mtgW)"/><circle cx="141" cy="94.3" r="3" fill="#8a5420"/>
<circle cx="168" cy="94.6" r="4.2" fill="#e3ae88"/>
<path d="M128 92L152 94" stroke="#5a2bd0" stroke-width="8.5" stroke-linecap="round"/><circle cx="152" cy="94.3" r="4.8" fill="#f1c7a5"/>
<rect x="173" y="87" width="8" height="14" rx="2" fill="#6b7694"/>
<path d="M180 83L192 79.5Q203 94 192 108.5L180 105z" fill="url(#mtgS)" stroke="#5b6785" stroke-width="1.2" stroke-linejoin="round"/><path d="M192 80Q202.5 94 192 108" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/></g><ellipse cx="128" cy="67" rx="12.5" ry="13.5" fill="#f1c7a5"/><circle cx="118" cy="69" r="3" fill="#e3ae88"/>
<path d="M114 66a14 13 0 0 1 28 0z" fill="#fbbf24"/><rect x="125.5" y="52.5" width="5" height="9" rx="2" fill="#f59e0b"/><path d="M111 65.5h40a2.2 2.2 0 0 1 0 4.4H111z" fill="#f59e0b"/>
<circle cx="134" cy="73" r="1.6" fill="#1e1b4b"/><path d="M130 69.3l7 2.2" stroke="#1e1b4b" stroke-width="1.6" stroke-linecap="round"/><path d="M139 74l2 3h-2" stroke="#d99a73" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M133 79.5q3 1.4 6-.4" stroke="#a0522d" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g><g class="dx" style="--dx:-18px"><rect class="dy" x="165" y="152" width="6" height="4" rx="1.2" fill="#5b2bd0" style="--up:30px;--dn:18px;--r:-200deg"/></g><g class="dx" style="--dx:-4px"><rect class="dy" x="165" y="152" width="5" height="5" rx="1.2" fill="#c9bff2" style="--up:42px;--dn:14px;--r:240deg"/></g><g class="dx" style="--dx:16px"><rect class="dy" x="165" y="152" width="6" height="4" rx="1.2" fill="#9a107a" style="--up:46px;--dn:24px;--r:-260deg"/></g><g class="dx" style="--dx:30px"><rect class="dy" x="165" y="152" width="5" height="5" rx="1.2" fill="#f5a524" style="--up:30px;--dn:40px;--r:180deg"/></g></g>`+star(40,60,8,"#8b6fe8","tw")+star(364,72,7,"#c04fa8","tw")+star(100,22,6,"#a78bfa","tw")+star(300,18,6,"#f5a524","tw")+`</svg>`;
 const ov=T("div","mtov");ov.id="mtov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","mtt");
 const c=T("div","mtc");
 const art=T("div","mtart");art.innerHTML=ART;c.append(art);
 const bd=T("div","mtbody");
 const tg=T("span","mttag");tg.append(T("i"),"আপডেট চলছে");
 const h=T("h2",null,"Under Maintenance");h.id="mtt";
 const nt=T("div","mtnote"),ni=T("span","mtni"),nx=T("div","mtnt");
 ni.innerHTML=SV('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/>');
 nx.append(T("small",null,"গুরুত্বপূর্ণ নোট"),T("p","mtm",S.maintText||"আমরা অ্যাপটি আপডেট করছি। একটু পরে আবার দেখুন।"));
 nt.append(ni,nx);
 const mm=nx.querySelector(".mtm"),mb=T("button","mtmb");mb.type="button";mb.hidden=true;mb.textContent="পুরো নোট পড়ুন";
 let nop=false;
 mb.onclick=()=>{nop=!nop;nt.classList.toggle("open",nop);mb.textContent=nop?"সংক্ষেপে দেখুন":"পুরো নোট পড়ুন";if(!nop)mm.scrollTop=0};
 nx.append(mb);
 const chk=()=>{if(nop)return;const o=mm.scrollHeight>mm.clientHeight+2;nt.classList.toggle("more",o);mb.hidden=!o};
 const man=(S.maintPercent!==undefined&&S.maintPercent!==null&&String(S.maintPercent).trim()!==""&&isFinite(+S.maintPercent))?Math.min(100,Math.max(0,Math.round(+S.maintPercent))):null;
 let st=null;
 if(end){
  if(S.maintStart&&/^\d{4}-\d{2}-\d{2}$/.test(S.maintStart)){st=new Date(S.maintStart+"T"+(/^\d{2}:\d{2}$/.test(S.maintStartTime||"")?S.maintStartTime+":00":"00:00:00"));if(isNaN(st)||st>=end)st=null}
  if(!st){const k="cr_mt0:"+S.maintEnd+(S.maintEndTime||"");let v=0;try{v=+localStorage.getItem(k)||0;if(!v||v>=end){v=Date.now();localStorage.setItem(k,String(v))}}catch(e){v=v||Date.now()}st=new Date(v)}}
 const pg=T("div","mtpg"),ph=T("div","mtpgh"),pv=T("b"),pt=T("div","mtpt"),pf=T("i","mtpf");
 ph.append(T("span",null,"আপডেটের অগ্রগতি"),pv);pt.append(pf);pg.append(ph,pt);
 const STEPS=["সমস্যা স্ক্যান করা হচ্ছে","ডাটা ও রুটিন ঠিক করা হচ্ছে","টেস্ট চালানো হচ্ছে","সাইট আপডেট করা হচ্ছে"];
 const ag=T("div","mtag2"),ah=T("div","mtah"),av=T("span","mtav"),at=T("div","mtat"),lv=T("span","mtlive");
 av.innerHTML=SV('<rect x="5" y="8" width="14" height="11" rx="3.5"/><path d="M12 8V5.5M9.5 13h.01M14.5 13h.01M9.7 16.3h4.6"/><circle cx="12" cy="4.2" r="1.2"/>');
 at.innerHTML="<b>Site Agent</b><small>AI এজেন্ট সাইট ঠিক করছে</small>";
 lv.append(T("i"),"LIVE");ah.append(av,at,lv);
 const stp=T("div","mtst"),dots=[],lines=[],sx=T("div","mtstx");
 STEPS.forEach((_,k)=>{const d=T("span","mtsd");dots.push(d);stp.append(d);if(k<STEPS.length-1){const l=T("span","mtsl");lines.push(l);stp.append(l)}});
 ag.append(pg);
 const setP=()=>{let n=man;if(n==null&&end&&st)n=Math.min(99,Math.max(1,Math.round((Date.now()-st)/(end-st)*100)));
  const idx=n==null?Math.floor(Date.now()/3500)%STEPS.length:n<25?0:n<55?1:n<85?2:3;
  dots.forEach((d,k)=>{d.className="mtsd"+(k<idx?" done":k===idx?" on":"");d.textContent=k<idx?"✓":BN(k+1)});
  lines.forEach((l,k)=>{l.className="mtsl"+(k<idx?" done":"")});
  if(sx.dataset.i!=String(idx)){sx.dataset.i=idx;sx.innerHTML='<span class="mtsp"></span><span class="mtxt"></span><span class="mtty"><i></i><i></i><i></i></span>';sx.querySelector(".mtxt").textContent=STEPS[idx]}
  if(n==null){pt.classList.add("ind");pv.textContent="চলছে…";return}
  pt.classList.remove("ind");pf.style.width=n+"%";pv.textContent=BN(n)+"%"};
 bd.append(tg,h,nt,ag);
 let cells=null,grid=null;
 if(end){
  const M=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"],H=end.getHours(),h12=H%12||12,pr=H<4?"রাত":H<12?"সকাল":H<15?"দুপুর":H<18?"বিকেল":H<20?"সন্ধ্যা":"রাত";
  const tm0=T("div","mttime");tm0.innerHTML=SV(CAL);
  tm0.append(T("span",null,"শেষ হবে: "+BN(end.getDate())+" "+M[end.getMonth()]+" "+BN(end.getFullYear())+", "+pr+" "+BN(h12)+":"+BN(String(end.getMinutes()).padStart(2,"0"))));
  bd.append(tm0);
  grid=T("div","mtg");
  cells=["দিন","ঘণ্টা","মিনিট","সেকেন্ড"].map(n=>{const w=T("div","mts"),b=T("b",null,"০");w.append(b,T("span",null,n));grid.append(w);return{w,b}});
  bd.append(grid)}
 const ft=T("div","mtft");
 const a=T("a","mtb");a.href=link;a.target="_blank";a.rel="noopener noreferrer";
 const fb=T("span","fb");fb.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>';
 a.append(fb,T("span",null,S.maintBtn||"Contact Admin!"));
 a.insertAdjacentHTML("beforeend",'<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>');
 ft.append(a);
 const close=()=>{clearInterval(tm);ov.remove();document.documentElement.style.overflow="";document.documentElement.classList.remove("mtq")};
 if(!block){const x=T("button","mtx");x.type="button";x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';x.append(T("span",null,"বুঝেছি, বন্ধ করুন"));x.onclick=close;ft.append(x)}
 bd.append(ft);c.append(bd);ov.append(c);
 const wk=art.querySelector('svg g[style*="--d"]'),cw=[];
 if(wk){[["l","-.03s"],["r","0.06s"],["l","-.09s"],["r","0.02s"],["l","0.05s"],["l","-.06s"]].forEach(([k,d],i)=>{
  const w=T("div","mtart mtcw "+(k[0]==="r"?"r":""));w.style.setProperty("--d",d);
  const g=wk.cloneNode(true);g.removeAttribute("transform");g.removeAttribute("style");
  if(i>3){w.classList.add("mtwk");
   const ch=[...g.querySelector(".mn").children];[[0,"a"],[2,"b"]].forEach(([n,c])=>{const lg=document.createElementNS("http://www.w3.org/2000/svg","g");lg.setAttribute("class","lg "+c);ch[n].before(lg);lg.append(ch[n],ch[n+1])})}
  const sv=document.createElementNS("http://www.w3.org/2000/svg","svg");sv.setAttribute("viewBox","96 44 128 124");sv.setAttribute("aria-hidden","true");sv.appendChild(g);
  w.append(sv);bd.append(w);cw.push(w)})}
 const oy=e=>{let y=0;while(e&&e!==bd){y+=e.offsetTop;e=e.offsetParent}return y};
 const place=()=>{if(cw.length<6)return;const FH=cw[0].offsetHeight||43,at=(w,y,x,right)=>{w.style.top=Math.round(y-FH*.97)+"px";w.style.left=right?"auto":x;w.style.right=right?x:"auto"};
  const y1=oy(h)+h.offsetHeight;at(cw[0],y1,"2px");at(cw[1],y1,"2px",1);
  const tmE=bd.querySelector(".mttime");if(tmE){const y2=oy(tmE)+tmE.offsetHeight;at(cw[2],y2,"2px");at(cw[3],y2,"2px",1);cw[2].hidden=cw[3].hidden=false}else{cw[2].hidden=cw[3].hidden=true}
  const y3=oy(pt)+3;[cw[4],cw[5]].forEach(w=>{w.style.top=Math.round(y3-FH*.97)+"px";w.style.right="auto";w.style.left=(pt.offsetLeft-11)+"px"})};
 const wps=[0,0],wof=[0,-30];let lt=0;
 const loop=t=>{if(!ov.isConnected||cw.length<6)return;const dt=Math.min(.05,(t-lt)/1000);lt=t;const bw=pt.offsetWidth,tip=Math.max(0,Math.min(bw,pf.offsetLeft+pf.offsetWidth));
  [cw[4],cw[5]].forEach((w,i)=>{const tg=Math.max(4,Math.min(bw-6,tip+wof[i])),d=tg-wps[i],sp=72*dt;let mv=false;if(Math.abs(d)>sp){wps[i]+=Math.sign(d)*sp;mv=true}else wps[i]=tg;
   w.style.transform="translateX("+wps[i].toFixed(1)+"px)";w.classList.toggle("go",mv);w.classList.toggle("bk",mv&&d<0)});requestAnimationFrame(loop)};
 const tick=()=>{setP();place();if(!end)return;const ms=end-new Date();if(ms<=0){close();return}
  const t=Math.floor(ms/1e3),v=[Math.floor(t/86400),Math.floor(t%86400/3600),Math.floor(t%3600/60),t%60];
  cells.forEach((x,i)=>{x.b.textContent=BN(v[i])});cells[0].w.hidden=!v[0];grid.style.gridTemplateColumns="repeat("+(v[0]?4:3)+",1fr)"};
 const tm=setInterval(tick,1000);tick();
 const go=()=>{document.body.appendChild(ov);document.documentElement.style.overflow="hidden";document.documentElement.classList.add("mtq");chk();place();lt=performance.now();requestAnimationFrame(loop);setTimeout(()=>{chk();place()},300);addEventListener("resize",()=>{chk();place()});if(window.ResizeObserver)new ResizeObserver(place).observe(bd);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(chk)};
 document.body?go():addEventListener("DOMContentLoaded",go)};
;
