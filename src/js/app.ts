// @ts-nocheck
(async()=>{await window.__loadCfg();const __rf=[],__d=f=>{__rf.push(f);f()};let _S;const __hdr=re=>{_S=window.__C&&window.__C.S;if(_S){const set=(i,v)=>{const e=document.getElementById(i);if(e&&v)e.textContent=v};set("inst",_S.institute);set("dpt",_S.dept&&crDeptLbl(_S.deptLabel)+" "+_S.dept);set("sem",_S.semester);try{document.title="Class Routine"+(_S.dept?" – "+String(_S.dept).split(" ")[0]:"")+(_S.semester?" "+_S.semester:"")}catch(e){}set("ttl",_S.title);set("sub",_S.subtitle);try{window.__tk&&window.__tk(_S)}catch(e){}try{if(re){const m=document.getElementById("mtov");if(_S.maintOn!=="on"){if(m)m.remove()}else if(!m&&window.__mt)window.__mt(_S)}else window.__mt&&window.__mt(_S)}catch(e){}if(_S.logo){const lg=document.getElementById("lgi");if(lg)lg.src=_S.logo}}};__hdr();
let GRL;__d(()=>{GRL=(_S&&_S.groupLabel)||"Group"});
let HOL;__d(()=>{HOL=(window.__C&&window.__C.HOL)||[]});
// শিফট অনুযায়ী সময়: শুরুর সময় বদলালেই সব পিরিয়ডের সময় নিজে থেকে বদলে যাবে (প্রতি পিরিয়ড ৪৫ মিনিট)
let SHIFTS;__d(()=>{SHIFTS=(window.__C&&window.__C.SHIFTS)||{"1st":{name:"",start:""},"2nd":{name:"",start:""}}});
let SHIFT="1st"; // A1 = 1st shift (B1 চালু হলে "2nd")
const mm=t=>{const m=/^(\d{1,2}):(\d{2})/.exec(String(t||""));return m?+m[1]*60+ +m[2]:NaN};
let BASELEN,TCH;__d(()=>{BASELEN=(window.__C&&window.__C.PLEN)||0;TCH=(window.__C&&window.__C.TCH)||[]});
const P=Array.from({length:7},(_,i)=>{const a=mm(SHIFTS[SHIFT].start);return [a+BASELEN*i,a+BASELEN*(i+1)]});
const f12=m=>{if(!isFinite(m))return{l:"",t:"\u2014"};const h=Math.floor(m/60),mi=m%60;const l=h<12?"সকাল":h<15?"দুপুর":h<18?"বিকেল":"সন্ধ্যা";return {l,t:bn((h%12||12)+":"+String(mi).padStart(2,"0"))}};
const dur=m=>{if(!isFinite(m))return"\u2014";const h=Math.floor(m/60),r=m%60;return (h?bn(h)+" ঘণ্টা":"")+(h&&r?" ":"")+(r?bn(r)+" মিনিট":"")};
const rng=(a,b)=>{const x=f12(a),y=f12(b);return x.l+" "+x.t+" – "+(x.l===y.l?"":y.l+" ")+y.t};const f12E=m=>{if(!isFinite(m))return{l:"",t:"\u2014"};const h=Math.floor(m/60),mi=m%60;return {l:h<12?"Morning":h<15?"Noon":h<18?"Afternoon":"Evening",t:(h%12||12)+":"+String(mi).padStart(2,"0")}};const rngE=(a,b)=>{const x=f12E(a),y=f12E(b);return x.l+" "+x.t+" – "+(x.l===y.l?"":y.l+" ")+y.t};
const GSPAN=.7;const GF=(x,x0,w,it,def)=>{if(!it||!it.c2)return def;const g=x.createLinearGradient(x0,0,x0+Math.max(w*GSPAN,1),0);g.addColorStop(0,fit(it.c,false));g.addColorStop(1,fit(it.c2,false));return g};
const GLX=(x,x0,y0,x1,y1,it,a)=>{const A=h=>{const c=_rgb(h);return c?"rgba("+c[0]+","+c[1]+","+c[2]+","+a+")":h};if(!it.c2)return A(it.c);const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,A(it.c));g.addColorStop(1,A(it.c2));return g};
const HC=()=>{const S=(window.__C&&window.__C.S)||{},ok=h=>/^#[0-9a-f]{6}$/i.test(String(h||"").trim())?String(h).trim():"",a=ok(S.headColor),b=ok(S.headColor2);return a?[a,b||a]:null};
const HEADSTYLE=()=>{const e=document.getElementById("t");if(!e)return;const h=HC();if(h){e.classList.add("hg");e.style.setProperty("--hc",fit(h[0]));e.style.setProperty("--hc2",fit(h[1]))}else{e.classList.remove("hg");e.style.removeProperty("--hc");e.style.removeProperty("--hc2")}};
const HG=(x,x0,w)=>{const h=HC();if(!h)return null;if(h[0]===h[1])return fit(h[0],false);const g=x.createLinearGradient(x0,0,x0+Math.max(w,1),0);g.addColorStop(0,fit(h[0],false));g.addColorStop(1,fit(h[1],false));return g};
let COL,COL2;__d(()=>{COL=(window.__C&&window.__C.COL)||{};COL2=(window.__C&&window.__C.COL2)||{}});
let BLD;__d(()=>{BLD=(window.__C&&window.__C.BLD)||{}});
let NM;__d(()=>{NM=(window.__C&&window.__C.NM)||{}});
let RA;__d(()=>{RA=(window.__C&&window.__C.RA)||{}});
let RB;__d(()=>{RB=(window.__C&&window.__C.RB)||{}});
let TN;__d(()=>{TN=(window.__C&&window.__C.TN)||{}});
let GROUP="A1",R=RA;
const _ne=o=>o&&Object.keys(o).length?o:null;
let RA2;__d(()=>{RA2=(window.__C&&window.__C.RA2)||{}});
let RB2;__d(()=>{RB2=(window.__C&&window.__C.RB2)||{}});
let RT;__d(()=>{RT={A1:RA,B1:RB,A2:RA2,B2:RB2}});const GSH={A1:"1st",B1:"1st",A2:"2nd",B2:"2nd"};
// সময় পরিবর্তন (অ্যাডমিন > Time changes): গ্রুপ ও তারিখ অনুযায়ী শুরুর সময় ও পিরিয়ডের দৈর্ঘ্য
const TSC={A1:["A1"],B1:["B1"],A1B1:["A1","B1"],A2:["A2"],B2:["B2"],A2B2:["A2","B2"]};
const gM=(g,G)=>!g||g===G||(TSC[g]||[]).includes(G)||(String(g).indexOf(",")>0&&String(g).split(",").map(x=>x.trim()).includes(G));
const tchFor=(g,k)=>{let b=null;TCH.forEach(r=>{if(r.f<=k&&(!r.t||k<=r.t)&&(r.sc==="ALL"||(TSC[r.sc]||[]).includes(g))&&(!b||r.f>b.f||(r.f===b.f&&(b.sc==="ALL"||r.sc!=="ALL"))))b=r});return b};
const pFor=(g,d)=>{const r=tchFor(g,iso(d||today)),st=mm((r&&r.s&&r.sc!=="ALL"&&r.s)||SHIFTS[GSH[g]||"1st"].start),L=(r&&r.l)||BASELEN;return Array.from({length:7},(_,i)=>[st+L*i,st+L*(i+1)])};
const setPer=d=>{const q=pFor(GROUP,d);for(let i=0;i<7;i++){P[i][0]=q[i][0];P[i][1]=q[i][1]}};
const setShift=()=>{SHIFT=GSH[GROUP]||"1st";setPer(today)};
const instLine=()=>{const S=(window.__C&&window.__C.S)||{};return [S.institute,String(S.dept||"").split(" ")[0],S.semester].filter(Boolean).join(" · ")};
const deptTxt=()=>{const d=window.__C&&window.__C.S&&window.__C.S.dept;if(d)return SHIFT==="2nd"?d.replace(/first\s*shift/i,"Second Shift"):d;return ""};
const DAYS=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
const SHORT=["রবি","সোম","মঙ্গল","বুধ","বৃহঃ","শুক্র","শনি"];
const MON=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
const ORD=["১ম","২য়","৩য়","৪র্থ","৫ম","৬ষ্ঠ","৭ম"];
let START;__d(()=>{START=(window.__C&&window.__C.START)||(()=>{const d=new Date();d.setHours(0,0,0,0);return d})()});
const _rgb=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(String(h||"").trim());if(!m)return null;const n=parseInt(m[1],16);return[n>>16&255,n>>8&255,n&255]};
const _lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const _cr=(a,b)=>{const x=_lum(a),y=_lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const ink=h=>{const c=_rgb(h);if(!c)return"#fff";return _cr(c,[255,255,255])>=_cr(c,[15,23,42])?"#fff":"#0f172a"};
const fit=(h)=>{let c=_rgb(h);if(!c)return h;const bg=[255,255,255],to=0;for(let i=0;i<14&&_cr(c,bg)<4.5;i++)c=c.map(v=>Math.round(v+(to-v)*.1));return"#"+c.map(v=>v.toString(16).padStart(2,"0")).join("")};
const ico=n=>`<svg class="i"><use href="#i-${n}"/></svg>`;
/* class card: same design as the downloaded picture card */
const crSic=(s,p)=>{s=String(s||"");return/drawing|ড্রয়িং|ড্রইং|ড্রয়ীং/i.test(s)?"draw":/electric|ইলেকট্রিক|ইলেক্ট্রিক|বিদ্যুৎ/i.test(s)?"bolt":/comput|application|কম্পিউটার|অ্যাপ্লিকেশন|এপ্লিকেশন/i.test(s)?"mon":/physic|পদার্থ|ফিজিক্স/i.test(s)?"atom":/english|ইংরেজি|ইংলিশ/i.test(s)?"eng":/bangla|bengali|বাংলা/i.test(s)?"bkopen":/math|গণিত|ম্যাথ|calcul|statist/i.test(s)?"calc":/electric|electron|physic|power|circuit|পদার্থ|ইলেক/i.test(s)?"bolt":/chem|রসায়ন/i.test(s)?"flask":/workshop|mechan|machine|weld|ওয়ার্কশপ/i.test(s)?"tool":(/comput|ict|program|web|database|network|software|office|কম্পিউটার|প্রোগ্রাম/i.test(s)||p)?"mon":"bkopen"};
const crItemH=(it,live)=>{const prac=it.prac!=null?!!it.prac:it.type==="ব্যবহারিক",ty=it.type||(prac?"ব্যবহারিক":"তত্ত্বীয়");
 const sn=it.sn&&it.sn.length?it.sn:null;
 return `<div class="item${sn?" imp":""}" style="--c:${it.c};--ct:${ink(it.c)};--cx:${fit(it.c)}${it.c2?`;--c2:${it.c2};--cx2:${fit(it.c2)}`:""}"><svg class="crwm" aria-hidden="true"><use href="#s-${crSic(it.n,prac)}"/></svg>${(()=>{const q=((window.__C&&window.__C.ARTN)||{})[it.n];return q?`<img class="crwm" alt="" loading="lazy" referrerpolicy="no-referrer" src="https://api.iconify.design/${q.replace(":","/")}.svg?color=${encodeURIComponent(fit(it.c))}" onload="this.previousElementSibling.style.display='none'" onerror="this.remove()">`:""})()}<span class="sic">${ico(crSic(it.n,prac))}</span><div class="ihd"><div class="top"><span class="code">${eh(it.n)}</span><span class="bdg">${live?'<span class="tag live"><svg class="i" viewBox="0 0 8 8" style="width:8px;height:8px;fill:#fff;stroke:none;margin-right:6px;vertical-align:middle"><circle cx="4" cy="4" r="4"/></svg>এখন চলছে</span>':""}<span class="tag"><i class="bd1"></i>${ty}</span></span></div><div class="time">${ico("clock")} <span class="gt">${it.time}</span><span class="cd">· কোড ${eh(it.code)}</span></div></div><div class="meta2"><span>${ico("user")} ${eh(it.t)}</span><span class="rm">${ico("pin")} রুম: ${eh(it.room)}</span><span>${ico("cap")} ${it.pr}</span><span class="du">${ico("hour")} সময়কাল: ${it.dur}</span>${it.bld?`<span class="rm bd">${ico("bld")} ভবন: ${eh(it.bld)}</span>`:""}</div>${sn?`<div class="snb" style="cursor:default;pointer-events:none"><span class="sni">${ico("bell")}</span><span class="snt"><b>গুরুত্বপূর্ণ নোটিশ</b>${sn.map(s=>`<span>${eh(s.t)}</span>`).join("")}</span></div>`:""}</div>`};
const bn=s=>String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
/* ফাঁকা পিরিয়ড: দুই ক্লাসের মাঝে যে পিরিয়ডে ক্লাস নেই */
const crGapInfo=(rows,ix)=>{if(!ix||!rows[ix]||!rows[ix-1])return null;const f=(+rows[ix-1][4])+1,t=(+rows[ix][3])-1;if(!(t>=f)||!P[f-1]||!P[t-1])return null;
 return{n:t-f+1,pr:f===t?ORD[f-1]+" পিরিয়ড":ORD[f-1]+" – "+ORD[t-1]+" পিরিয়ড",time:rng(P[f-1][0],P[t-1][1]),dur:dur(P[t-1][1]-P[f-1][0])}};
const crDrawGap=async(x,F,rr,dr,ft,cx,y,w,h,g)=>{
 x.save();x.shadowColor="rgba(99,102,241,.08)";x.shadowBlur=16;x.shadowOffsetY=5;rr(cx,y,w,h,28,"#f5f6ff");x.restore();
 x.save();x.setLineDash([13,9]);rr(cx,y,w,h,28,null,"#aeb6f3");x.restore();
 const my=y+h/2,x0=cx+104;
 x.beginPath();x.arc(cx+52,my,31,0,7);x.fillStyle="rgba(99,102,241,.13)";x.fill();
 await dr("hour","#4f46e5",cx+52-16,my-16,32);
 x.textAlign="left";const mw=w-104-24,meta=g.pr+" · "+g.dur;
 if(h>=150){
  x.fillStyle="#4338ca";x.fillText(ft("ফাঁকা পিরিয়ড",mw,"800",30,18),x0,my-30);
  x.fillStyle="#475569";x.fillText(ft(g.time,mw,"700",25,15),x0,my+12);
  x.fillStyle="#64748b";x.fillText(ft(meta,mw,"600",21,13),x0,my+50);
 }else{
  x.fillStyle="#4338ca";x.fillText(ft("ফাঁকা পিরিয়ড",mw,"800",30,18),x0,my-6);
  const t1=ft(g.time,mw*.5,"700",24,14);x.fillStyle="#475569";x.fillText(t1,x0,my+32);const tw=x.measureText(t1).width;
  const m1=ft(meta,mw-tw-24,"600",21,12);x.fillStyle="#64748b";x.textAlign="right";x.fillText(m1,cx+w-24,my+32);x.textAlign="left";
 }
};
const crGapH=g=>`<div class="gapc"><span class="gico">${ico("hour")}</span><div class="gtx"><b>ফাঁকা পিরিয়ড</b><span class="gtm">${g.time}</span></div><div class="gms"><span>${g.pr}</span><span>${g.dur}</span></div></div>`;
/* সেভ করা ছবিতে সাবজেক্ট নোটিশের ব্যানার ও হাইলাইট বর্ডার */
const SNF='"Redaction","ShurjoWeb",sans-serif',snMx=document.createElement("canvas").getContext("2d");
const snWrap=(t,w,sz)=>{snMx.font="600 "+sz+"px "+SNF;const o=[];let l="";for(const ch of String(t).split(/\s+/)){const n=l?l+" "+ch:ch;if(snMx.measureText(n).width>w&&l){o.push(l);l=ch}else l=n}o.push(l);if(o.length>2){o.length=2;let t2=o[1];while(t2.length>1&&snMx.measureText(t2+"…").width>w)t2=t2.slice(0,-1);o[1]=t2+"…"}return o.map(s=>{if(snMx.measureText(s).width<=w)return s;while(s.length>1&&snMx.measureText(s+"…").width>w)s=s.slice(0,-1);return s+"…"})};
const snBoxH=L=>L.length>1?112:80;
const snPrep=(it,w,sz)=>{if(it&&it.sn&&it.sn.length){it._snL=snWrap(snTxt(it.sn),w,sz);it._snX=snBoxH(it._snL)+8}else if(it)it._snX=0;return it?it._snX||0:0};
const crDrawSn=async(x,F,rr,dr,cx,y,w,L,sz)=>{const h=snBoxH(L);
 const g=x.createLinearGradient(cx,y,cx+w,y);g.addColorStop(0,"#fff1f2");g.addColorStop(1,"#fff7ed");rr(cx,y,w,h,20,g,"#fda4af");
 x.beginPath();x.arc(cx+38,y+h/2,22,0,7);x.fillStyle="#e11d48";x.fill();await dr("bell","#ffffff",cx+38-12,y+h/2-12,24);
 x.textAlign="left";x.font="800 19px "+F;x.fillStyle="#be123c";x.fillText("গুরুত্বপূর্ণ নোটিশ",cx+74,y+30);
 x.font="600 "+sz+"px "+F;x.fillStyle="#881337";L.forEach((l,i)=>x.fillText(l,cx+74,y+62+i*32))};
const crSnRing=(x,cx,y,w,h,r)=>{x.save();x.beginPath();x.roundRect(cx-1.5,y-1.5,w+3,h+3,r+1.5);x.strokeStyle="#f43f5e";x.lineWidth=3.5;x.stroke();x.restore()};
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const $=id=>document.getElementById(id);
const today=new Date();today.setHours(0,0,0,0);
const tom=new Date(today);tom.setDate(tom.getDate()+1);
// দুপুর ১টার পর স্বয়ংক্রিয়ভাবে আগামীকালের তারিখ
const autoDate=()=>{const n=new Date(),d=new Date(n.getFullYear(),n.getMonth(),n.getDate());if(n.getHours()*60+n.getMinutes()>=pFor(GROUP,d)[6][1]-15)d.setDate(d.getDate()+1);if(d<START)d.setTime(START.getTime());return d};
const hol=d=>{const k=iso(d);return HOL.find(x=>k>=x.f&&k<=x.t)};
const fdt=k=>{const [y,m,d]=k.split("-").map(Number);return bn(d)+" "+MON[m-1]+" "+bn(y)};
const eh=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),su=u=>/^https:\/\/[^\s<>"']+$/i.test(String(u||"").trim())?String(u).trim():"",telN=p=>String(p==null?"":p).replace(/[^\d+]/g,"");const waN=p=>{let d=String(p==null?"":p).replace(/\D/g,"");if(/^01\d{9}$/.test(d))d="88"+d;else if(/^1\d{9}$/.test(d))d="880"+d;return d};
let userPicked=false,wkOff=0;
$("d").value=iso(autoDate());
const cur=()=>{const [y,m,d]=$("d").value.split("-").map(Number);return new Date(y,m-1,d)};
/* সাবজেক্টের বিশেষ নোটিশ (অ্যাডমিন > Notices > "Highlight subject"): ওই সাবজেক্টের ক্লাস কার্ড হাইলাইট হবে, সেভ করা ছবিতেও দেখা যাবে।
   hg = কোন কোন গ্রুপ (কমা দিয়ে, যেমন "A1,B2"; খালি = সব গ্রুপ), hlFrom/hlTo = কোন তারিখ থেকে কোন তারিখ পর্যন্ত (খালি = সীমা নেই) */
const SNG={A1B1:["A1","B1"],A2B2:["A2","B2"]};
const snFor=(code,d,g)=>{try{const k=iso(d||today),G=g||GROUP,L=(window.__C&&window.__C.NOTICES)||[],c=String(code||""),dc=c==="25811"?"28511":c;
 const o=[];L.forEach((n,i)=>{if(!n||!n.code)return;const nc=String(n.code).trim();if(nc!==c&&nc!==dc)return;
  const gs=String(n.hg||"").split(",").map(s=>s.trim()).filter(Boolean);if(gs.length&&!gs.some(x=>x===G||(SNG[x]||[]).includes(G)))return;
  if(n.hlTo){if(k!==n.hlTo)return}else if(n.hlFrom&&k<n.hlFrom)return; /* ক্লাস কার্ডে নোটিশ শুধু নির্বাচিত (শেষ) তারিখে দেখাবে, মাঝের দিনগুলোতে নয় */
  o.push({t:String(n.hlTxt||n.title||"").trim()||"গুরুত্বপূর্ণ নোটিশ",i})});return o}catch(e){return[]}};
const snTxt=sn=>sn&&sn.length?sn.map(s=>s.t).join(" · "):"";

// বৃহস্পতিবারের (শেষ ক্লাস দিন) ক্লাস শেষ হলে সাপ্তাহিক ছুটির দিনগুলোতে পরের সপ্তাহ দেখাবে
const wkShift=()=>{const dt=autoDate();let L=4;try{for(let i=6;i>=0;i--)if(R[i]){L=i;break}}catch(e){}return dt.getDay()>L?7:0};
const wkRangeO=o=>{const dt=autoDate(),a=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()-dt.getDay()+wkShift()+(o||0)*7);return[a,new Date(a.getFullYear(),a.getMonth(),a.getDate()+4)]};const wkRange=()=>wkRangeO(0);
const wkOpen=()=>{const[a,b]=wkRange(),o=[];for(let d=new Date(a);d<=b;d.setDate(d.getDate()+1))if(R[d.getDay()]&&!hol(d)&&d>=START)o.push(new Date(d));return o};
const wkFmt=(a,b)=>{const f=d=>bn(d.getDate())+" "+MON[d.getMonth()];return(a.getTime()===b.getTime()?f(b):(a.getMonth()===b.getMonth()?bn(a.getDate()):f(a))+" – "+f(b))+" "+bn(b.getFullYear())};
const wkTxt=()=>{const o=wkOpen();return o.length?wkFmt(o[0],o[o.length-1]):"এই সপ্তাহে কোনো খোলা দিন নেই"};
function week(){
  const n=new Date(),tdy=new Date(n.getFullYear(),n.getMonth(),n.getDate());
  const sel=userPicked?cur():tdy;
  const s=new Date(tdy);s.setDate(tdy.getDate()-tdy.getDay()+wkOff*7);
  let h="",open=[];
  for(let i=0;i<7;i++){const x=new Date(s);x.setDate(s.getDate()+i);
    const isOpen=!!(R[i]&&!hol(x)&&x>=START);if(isOpen)open.push(x);
    h+=`<button class="day ${x.getTime()===sel.getTime()?"on":""} ${isOpen?"":"off"}" data-d="${iso(x)}"><small>${SHORT[i]}</small><b>${bn(x.getDate())}</b></button>`;}
  $("wk").innerHTML=h;
  {const l=$("wkl");if(l)l.textContent=wkShift()&&!wkOff?"· Next week":"· Current week"}
  $("wkr").textContent=wkTxt()+(wkOpen().length?" · শুধু খোলা দিন":"");
  $("wk").querySelectorAll("button").forEach(b=>b.onclick=()=>{userPicked=true;$("d").value=b.dataset.d;week();show()});
}

function holCard(o,noAct){
 const weekly=/সাপ্তাহিক/.test(o.kick||"");
 const flags=["#f97316","#6366f1","#06b6d4","#f43f5e","#22c55e","#eab308","#8b5cf6","#f97316","#06b6d4"];
 let fl="";flags.forEach((c,i)=>{const x=14+i*37,y=Math.round(10+Math.sin(i/8*Math.PI)*16*-1+16);fl+=`<path class="fl" d="M${x} ${y}l15 0l-7.5 17z" fill="${c}" opacity=".92"/>`});
 const art=`<svg viewBox="0 0 320 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-2 14Q160 52 322 14" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.6" style="color:var(--muted)"/><g transform="translate(0,6)">${fl}</g> <g class="sun"><g stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="236" y1="${52-30}" x2="236" y2="${52-39}" transform="rotate(${a} 236 52)"/>`).join("")}</g></g> <circle cx="236" cy="52" r="30" fill="#fde68a" opacity=".28"/><circle cx="236" cy="52" r="22" fill="#fbbf24"/><circle cx="236" cy="52" r="22" fill="#fde68a" opacity=".45" transform="translate(-4 -4)"/> <g transform="translate(0,-18)"><g class="cl1" fill="#fff" opacity=".9"><ellipse cx="70" cy="70" rx="26" ry="10"/><ellipse cx="88" cy="62" rx="18" ry="11"/><ellipse cx="54" cy="64" rx="14" ry="8"/></g> <g class="cl2" fill="#fff" opacity=".75"><ellipse cx="150" cy="48" rx="20" ry="8"/><ellipse cx="164" cy="42" rx="13" ry="8"/></g></g> <g transform="translate(0,-34)"><path d="M-2 140V108Q60 84 130 104T270 98 322 106V140Z" style="fill:color-mix(in srgb,var(--accent2) 38%,var(--card))"/> <path d="M-2 140V122Q80 100 160 118T322 114V140Z" style="fill:color-mix(in srgb,var(--accent) 34%,var(--card))"/></g></svg>`;
 const row=(ic,l,v,t,c)=>`<div class="hol-row${c?" "+c:""}"><span class="ri">${ico(ic)}</span><div><small>${l}</small><b>${v}</b></div>${t?`<em>${ico("clock")}${t}</em>`:""}</div>`;
 const hs=[...String(o.title)+JSON.stringify(o.rows&&o.rows[0]||"")].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
 const EM=weekly?["😴","☕","🌴","🎧","📚","🍿","🛋️"]:["🎉","🏖️","🌿","🎈","🧳"];
 const TIP=weekly?[
  "বিশ্রামও পড়াশোনার অংশ। আজ একটু রিচার্জ হয়ে নিন।",
  "পুরনো পড়াগুলো একবার ঝালিয়ে নিলে সামনের সপ্তাহ অনেক সহজ হবে।",
  "পরিবার আর বন্ধুদের সময় দিন, মন ভালো থাকবে।",
  "পানি খান, ভালো করে ঘুমান, আর নতুন উদ্যমে ফেরার প্রস্তুতি নিন। 💪",
  "আজকের দিনটা নিজের জন্য। শখের কাজে কিছুটা সময় কাটান।"
 ]:[
  "ছুটিতে নিরাপদে থাকুন, ছুটি শেষে আবার দেখা হবে।",
  "একটু বিশ্রাম, একটু পড়া। দুটোই চালিয়ে যান।",
  "ছুটির আগে হোমওয়ার্ক আর নোটিশগুলো একবার দেখে নিন।"
 ];
 const em=EM[hs%EM.length],tip=TIP[(hs>>>3)%TIP.length];
 try{if(!noAct)VIEW.hol=Object.assign({},o,{tip:tip})}catch(e){}
 return `<div class="hol${weekly?" wk":""}"><div class="hol-art">${art}<i class="fx f1">✨</i><i class="fx f2">${weekly?"💤":"🎈"}</i><i class="fx f3">✨</i></div><div class="hol-em" aria-hidden="true">${em}</div>${o.kick?`<span class="hol-kick">${ico("clock")} ${o.kick}</span>`:""}<h3>${String(o.title).replace(/^(\S+)/,'<span class="hul">$1</span>')}</h3><p class="hol-sub">${o.sub}</p>${o.reason?`<div class="hol-rs"><span class="ri">${ico("bell")}</span><div><small>ছুটির কারণ</small><b>${eh(o.reason)}</b></div></div>`:""}${o.note?`<div class="hol-note"><small>${ico("bell")} নোটিশ</small><p>${eh(o.note)}</p></div>`:""}<div class="hol-tip"><b>💡 ছোট্ট পরামর্শ</b><span>${tip}</span></div><div class="hol-rows">${o.rows.map(r=>row(...r)).join("")}</div>${noAct?"":`<div class="hol-act"><button type="button" class="hs" data-hm="share">${ico("share")}<span>গ্রুপে শেয়ার</span></button><button type="button" class="hv" data-hm="save">${ico("dl")}<span>সেভ</span></button></div>`}</div>`;
 }
 function holNext(dt){
  try{const d=nextCls(dt);if(!d)return null;const n=dBt(today,d),g=dBt(dt,d),t=dt.getTime()===today.getTime()?(n>0?bn(n)+" দিন বাকি":""):(g>0?bn(g)+" দিন পর":"");return ["hour","পরবর্তী ক্লাস",DAYS[d.getDay()]+", "+bn(d.getDate())+" "+MON[d.getMonth()]+" "+bn(d.getFullYear()),t,"nx"]}catch(e){return null}
}
function show(){
  if(!$("d").value)return;
  const dt=cur();setPer(dt);try{setNt()}catch(e){}const isTom=dt.getTime()===tom.getTime();
  const dd=Math.round((dt-today)/864e5);
  $("t").textContent=dd===-1?"আপনার গতকালের ক্লাস রুটিন ছিল":dd===0?"আপনার আজকের ক্লাস রুটিন"+((n=>n.getHours()*60+n.getMinutes()>=P[6][1]+15)(new Date())?" ছিল":""):dd===1?"আপনার আগামীকালের ক্লাস রুটিন":dd>1?"আপনার আগামী ক্লাসের রুটিন":"আপনার ক্লাস রুটিন ছিল";
  {const off=dt<START?"ক্লাস শুরুর তথ্য":hol(dt)?(hol(dt).ev?"ক্লাস না হওয়ার তথ্য":"ছুটির তথ্য"):!R[dt.getDay()]?"ছুটির দিনের তথ্য":"";if(off)$("t").textContent=off}
  $("s").innerHTML=ico("cal")+" "+GROUP+" · "+DAYS[dt.getDay()]+", "+bn(dt.getDate())+" "+MON[dt.getMonth()]+" "+bn(dt.getFullYear());
  HEADSTYLE();let h="";VIEW={title:$("t").textContent,iso:iso(dt),date:DAYS[dt.getDay()]+", "+bn(dt.getDate())+" "+MON[dt.getMonth()]+" "+bn(dt.getFullYear()),items:[],msg:""};
  if(dt<START){
    h=`<div class="empty"><div class="big">${ico("hour")}</div><b>ক্লাস এখনো শুরু হয়নি</b><p>ক্লাস শুরু হবে ${bn(START.getDate())} ${MON[START.getMonth()]} ${bn(START.getFullYear())} থেকে</p></div>`;
  VIEW.msg="ক্লাস এখনো শুরু হয়নি (শুরু: "+bn(START.getDate())+" "+MON[START.getMonth()]+" "+bn(START.getFullYear())+")";
  }else if(hol(dt)&&hol(dt).ev){
    const E=hol(dt),nx=holNext(dt),rows=[["cal","তারিখ",sd(E.f,E.t),""]];if(nx)rows.push(nx);
    const P2=evParts(E.r);VIEW.msg="ক্লাস হবে না — "+P2.t+(P2.n?": "+P2.n:"");
    h=holCard({kick:"ক্লাস হবে না",title:eh(P2.t),note:P2.n,sub:"কলেজ খোলা থাকবে, তবে ক্লাস হবে না।",reason:"",rows});
  }else if(hol(dt)){
    const H0=hol(dt),SP=holSpan(H0),H={f:SP.f,t:SP.t,r:H0.r},one=H.f===H.t,rg=one?"":fdt(H.f)+" থেকে "+fdt(H.t)+" পর্যন্ত কলেজ বন্ধ থাকবে।";
    VIEW.msg="কলেজ বন্ধ"+(one?"":" ("+fdt(H.f)+" – "+fdt(H.t)+")")+(H.r?" — "+H.r:"");
    {const nd=SP.n,past=dd<0,nx=holNext(dt),rows=[["cal","ছুটির তারিখ",sd(H.f,H.t),one?"":bn(nd)+" দিন (সাপ্তাহিক ছুটি সহ)"]];if(nx)rows.push(nx);
    h=holCard({kick:"ছুটির দিন",title:"কলেজ বন্ধ"+(past?" ছিল":""),sub:one?(dd===0?"আজ কলেজ বন্ধ। বাড়িতে থাকুন, বিশ্রাম নিন!":past?"এই দিন কলেজ বন্ধ ছিল।":"এই দিন কলেজ বন্ধ থাকবে, কোনো ক্লাস হবে না।"):(past?"এই সময়ে কলেজ বন্ধ ছিল।":"এই সময়ে কলেজ বন্ধ থাকবে, কোনো ক্লাস হবে না।"),reason:H.r,rows})}
  }else if(!R[dt.getDay()]){
    VIEW.msg=DAYS[dt.getDay()]+" সাপ্তাহিক ছুটি — কোনো ক্লাস নেই";
    {const nx=holNext(dt),rows=[["cal","ছুটির দিন",DAYS[dt.getDay()]+", "+bn(dt.getDate())+" "+MON[dt.getMonth()]+" "+bn(dt.getFullYear()),""]];if(nx)rows.push(nx);
    h=holCard({kick:"সাপ্তাহিক ছুটি",title:DAYS[dt.getDay()]+" ছুটি",sub:"এই দিন কোনো ক্লাস নেই। বিশ্রাম নিন, নতুন উদ্যমে ফিরে আসুন!",reason:"",rows})}
  }else{
    const list=R[dt.getDay()];
    VIEW.sum="মোট "+bn(list.length)+"টি ক্লাস · মোট "+dur(list.reduce((s,it)=>s+P[it[4]-1][1]-P[it[3]-1][0],0));
    const n0=new Date(),nm0=n0.getHours()*60+n0.getMinutes();
    let nextIdx=-1;
    if(dt>today)nextIdx=0;else if(dt.getTime()===today.getTime())nextIdx=list.findIndex(it=>P[it[3]-1][0]>nm0);
    h=`<p class="count">মোট ${bn(list.length)}টি ক্লাস · মোট ${dur(list.reduce((s,it)=>s+P[it[4]-1][1]-P[it[3]-1][0],0))}</p><div class="tl">`;
    list.forEach(([code,sh,room,a,z,bo],ix)=>{
      const gp=crGapInfo(list,ix);if(gp)h+=crGapH(gp);
      const prac=isNaN(room);const c=COL[code];const dc=code==="25811"?"28511":code;const c2=COL2[code]||COL2[dc]||"";const bld=bo||BLD[code]||BLD[dc]||"";const nw=new Date(),nm=nw.getHours()*60+nw.getMinutes();const live=dt.getTime()===today.getTime()&&nm>=P[a-1][0]&&nm<P[z-1][1];const up=ix===nextIdx;
      const t=TN[sh]||sh;
      const pr=a===z?ORD[a-1]+" পিরিয়ড":ORD[a-1]+" – "+ORD[z-1]+" পিরিয়ড";
      const sn=snFor(code,dt);VIEW.items.push({sn:sn,gp:gp,n:NM[dc],code:bn(dc),type:prac?"ব্যবহারিক":"তত্ত্বীয়",time:rng(P[a-1][0],P[z-1][1]),dur:dur(P[z-1][1]-P[a-1][0]),t:t,room:prac?room:bn(room),bld:bld,pr:pr,c:c,c2:c2});
      h+=crItemH({sn:sn,n:NM[dc],code:bn(dc),type:prac?"ব্যবহারিক":"তত্ত্বীয়",prac:prac,time:rng(P[a-1][0],P[z-1][1]),dur:dur(P[z-1][1]-P[a-1][0]),t:t,room:prac?room:bn(room),bld:bld,pr:pr,c:c,c2:c2},live);
    });
    h+="</div>";
  }
  $("b").innerHTML=h;$("b").querySelectorAll(".hol-act button").forEach(b=>b.onclick=()=>crLoad(b,saveImg(b.dataset.hm==="share"?"share":undefined)));{const off=!VIEW.items.length;$("sv").style.display=$("shd").style.display=off?"none":""}$("ov").classList.add("show");document.body.classList.add("lock");$("b").scrollTop=0;try{exSync()}catch(e){}
}
const hide=()=>{try{ETAB=false}catch(e){}$("ov").classList.remove("show");document.body.classList.remove("lock")};
let VIEW={items:[]};
const QCAP=/iPhone|iPad|iPod/i.test(navigator.userAgent)?16e6:16e6;
/* safe canvas scale: weak phones (Android) tear/blank big canvases; keep area <=16M px and each side <=8192px */
const crScale=(W,H)=>{let S=2;if(W*H*S*S>QCAP)S=Math.sqrt(QCAP/(W*H));const m=8192/Math.max(W,H);if(S>m)S=m;return Math.max(.5,Math.floor(S*100)/100)};
const toast=m=>{const e=$("tz");e.textContent=m;e.classList.toggle("bad",/যায়নি|হয়নি|নেই/.test(m));e.classList.add("show");clearTimeout(toast.k);toast.k=setTimeout(()=>e.classList.remove("show"),2600)};
const LOGO_URL="https://res.cloudinary.com/ddgebw6ej/image/upload/f_auto,q_auto/v1791972086/pb1im5uat1y45jgjeq1p.jpg";
let LGP=null;
const getLogo=()=>LGP||(LGP=(async()=>{const ld=u=>new Promise(r=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});let i=await ld((_S&&_S.logo)||"logo.png");if(!i)i=await ld(LOGO_URL);return i?{i,c:0}:null})());
let WKO=0,WK=null;
// সপ্তাহের অফসেট: ০ = এই সপ্তাহ, ১ = পরের সপ্তাহ, -১ = আগের সপ্তাহ
const wkMinO=()=>{const dt=autoDate(),b=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()-dt.getDay()+wkShift()),s=new Date(START.getFullYear(),START.getMonth(),START.getDate()-START.getDay());return Math.round((s-b)/6048e5)};
const LIVE_TAG='<span class="tag live"><svg class="i" viewBox="0 0 8 8" style="width:8px;height:8px;fill:#fff;stroke:none;margin-right:6px;vertical-align:middle"><circle cx="4" cy="4" r="4"/></svg>এখন চলছে</span>';
function wkData(o){
  const[fD,tD]=wkRangeO(o),days=[];
  const n0=new Date(),nm0=n0.getHours()*60+n0.getMinutes();
  for(let d=new Date(fD);d<=tD;d.setDate(d.getDate()+1)){const i=d.getDay();
    const hh=hol(d),xp=!hh&&R[i]&&d>=START?exIn(d):null;
    if(xp){days.push({d:new Date(d),i,items:[],off:true,ex:true,skip:false,hol:null,sp:null,rng:"",why:xp.day.length?"পরীক্ষা: "+xp.day.map(x=>exName(x)+(exTime(x)?" ("+exTime(x)+")":"")).join(", "):"এই দিন পরীক্ষা নেই, তবে ক্লাসও নেই"});continue}
    if(!R[i]||hh||d<START){{const hd=!!hh&&!!R[i]&&d>=START,sp=hd?holSpan(hh):null;days.push({d:new Date(d),i,items:[],off:true,skip:!hd,hol:hd?hh:null,sp,rng:sp?sd(sp.f,sp.t)+(sp.n>1?" · "+bn(sp.n)+(hh.ev?" দিন":" দিন ছুটি"):""):"",why:hh?(hh.ev?evParts(hh.r).t:hh.r||"কলেজ বন্ধ"):(d<START?"ক্লাস এখনো শুরু হয়নি":"সাপ্তাহিক ছুটি")})}continue}
    setPer(d);const isT=d.getTime()===today.getTime();
    const items=R[i].map(([code,sh,room,a,z,bo],ix,arr)=>{const prac=isNaN(room),dc=code==="25811"?"28511":code;
      return{sn:snFor(code,d),gp:crGapInfo(arr,ix),n:NM[dc],prac,type:prac?"ব্যবহারিক":"তত্ত্বীয়",code:bn(dc),dur:dur(P[z-1][1]-P[a-1][0]),time:rng(P[a-1][0],P[z-1][1]),t:TN[sh]||sh,room:prac?room:bn(room),bld:bo||BLD[code]||BLD[dc]||"",pr:a===z?ORD[a-1]+" পিরিয়ড":ORD[a-1]+" – "+ORD[z-1]+" পিরিয়ড",c:COL[code]||"#6366f1",c2:COL2[code]||"",live:isT&&nm0>=P[a-1][0]&&nm0<P[z-1][1]}});
    days.push({d:new Date(d),i,items})}
  try{setPer(cur())}catch(e){}
  while(days.length&&days[0].skip)days.shift();while(days.length&&days[days.length-1].skip)days.pop();
  if(!days.length){const full=wkFmt(fD,tD);return{o,empty:true,date:full,html:`<div class="empty"><div class="big">${ico("hour")}</div><b>এই সপ্তাহে কোনো খোলা দিন নেই</b><p>${full} · ক্লাস বা ছুটির তথ্য নেই। অন্য সপ্তাহ দেখতে সোয়াইপ করুন।</p></div>`}}
  const oD=days[0].d,oE=days[days.length-1].d,date=wkFmt(oD,oE);
  const nCls=days.reduce((a,d)=>a+d.items.length,0),nOpen=days.filter(d=>!d.off).length;
  const sum=nOpen?"মোট "+bn(nOpen)+" দিন · মোট "+bn(nCls)+"টি ক্লাস":"এই সপ্তাহে সব দিন ছুটি";
  const items=[],seq=[];
  days.forEach(dy=>{const lab=DAYS[dy.i],sub=bn(dy.d.getDate())+" "+MON[dy.d.getMonth()];
    if(dy.off){seq.push({k:"h",label:lab,sub,cnt:dy.ex?"পরীক্ষা":dy.hol&&dy.hol.ev?"ক্লাস নেই":"ছুটি"},{k:"o",why:dy.why,ex:dy.ex,ev:!!(dy.hol&&dy.hol.ev)})}
    else{seq.push({k:"h",label:lab,sub,cnt:bn(dy.items.length)+"টি ক্লাস"});dy.items.forEach(it=>{if(it.gp)seq.push({k:"g",g:it.gp});items.push(it);seq.push({k:"i",it})})}});
  const itemH=it=>crItemH(it,it.live);
  const holBox=g=>{const d0=g[0].d,sp=g[0].sp,one=sp.f===sp.t,past=d0<today,isT=d0.getTime()===today.getTime();
    const nx=holNext(d0),rows=[["cal","ছুটির তারিখ",sd(sp.f,sp.t),one?"":bn(sp.n)+" দিন (সাপ্তাহিক ছুটি সহ)"]];if(nx)rows.push(nx);
    return holCard({kick:"ছুটির দিন",title:"কলেজ বন্ধ"+(past&&!isT?" ছিল":""),sub:one?(isT?"আজ কলেজ বন্ধ। বাড়িতে থাকুন, বিশ্রাম নিন!":past?"এই দিন কলেজ বন্ধ ছিল।":"এই দিন কলেজ বন্ধ থাকবে, কোনো ক্লাস হবে না।"):(past&&!isT?"এই সময়ে কলেজ বন্ধ ছিল।":"এই সময়ে কলেজ বন্ধ থাকবে, কোনো ক্লাস হবে না।"),reason:g[0].hol.r||"",rows},true)};
  const parts=[];for(let k=0;k<days.length;){const dy=days[k];
    if(dy.off&&dy.hol&&!dy.hol.ev){const g=[dy];let m=k+1;while(m<days.length&&days[m].off&&days[m].hol&&days[m].sp.f===dy.sp.f&&days[m].sp.t===dy.sp.t){g.push(days[m]);m++}
      const lab=g.length>1?DAYS[g[0].i]+" – "+DAYS[g[g.length-1].i]:DAYS[dy.i],sub=g.length>1?bn(g[0].d.getDate())+" – "+bn(g[g.length-1].d.getDate())+" "+MON[g[g.length-1].d.getMonth()]:bn(dy.d.getDate())+" "+MON[dy.d.getMonth()];
      parts.push(`<div class="wkdg"><div class="wkdh"><b>${lab}</b><span>${sub} · ছুটি</span></div>${holBox(g)}</div>`);k=m;continue}
    parts.push(`<div class="wkdg"><div class="wkdh"><b>${DAYS[dy.i]}</b><span>${bn(dy.d.getDate())} ${MON[dy.d.getMonth()]} · ${dy.off?(dy.ex?"পরীক্ষা":dy.hol&&dy.hol.ev?"ক্লাস নেই":"ছুটি"):bn(dy.items.length)+"টি ক্লাস"}</span></div>`+(dy.off?`<div class="wkoff"><b>${dy.ex?"পরীক্ষার সময় · কোনো ক্লাস নেই":dy.hol&&dy.hol.ev?"ক্লাস হবে না · কলেজ খোলা":"ছুটির দিন · কলেজ বন্ধ"}</b><small>${eh(dy.why)}</small></div>`:`<div class="tl">`+dy.items.map(it=>(it.gp?crGapH(it.gp):"")+itemH(it)).join("")+`</div>`)+`</div>`);k++}
  const ban=(o===0&&wkShift())?`<div class="wkoff" style="margin-bottom:10px"><b>🌴 সাপ্তাহিক ছুটি চলছে</b><small>এই সপ্তাহের ক্লাস শেষ। নিচে আগামী সপ্তাহের রুটিন দেওয়া হলো।</small></div>`:"";
  const html=ban+`<p class="count">${sum}</p>`+parts.join("");
  const title="সাপ্তাহিক ক্লাস রুটিন";
  return{o,empty:false,date,html,img:{title,date,sum,items,seq,fn:"weekly-routine-"+GROUP+"-"+iso(oD)+"_to_"+iso(oE)+".png",shareTitle:title+" · "+date}};
}
function wkRender(dir){
  const r=wkData(WKO);WK=r;
  $("wvt").textContent="সাপ্তাহিক ক্লাস রুটিন";
  $("wvs").innerHTML=ico("cal")+" "+GROUP+" · "+r.date;
  $("wvb").innerHTML=r.html;$("wvb").scrollTop=0;
  $("wvd").style.display=$("wvsh").style.display=r.empty?"none":"";
  $("wv").classList.add("show");document.body.classList.add("lock");
  if(dir)anim($("wvb"),dir>0?"swl":"swr");
}
function openWk(){WKO=0;wkRender()}
const shiftWv=n=>{const t=WKO+n;if(t<wkMinO()){toast("এর আগে ক্লাস শুরু হয়নি");return}if(t>52)return;WKO=t;wkRender(n)};
const wkClose=()=>{$("wv").classList.remove("show");document.body.classList.remove("lock")};
/* downloaded picture: same bottom glow + faded subject illustration as the modal class card */
const crWmC={};
const crWmImg=it=>{
 const key=String(it.n||"")+"|"+it.c+"|"+(it.c2||"");
 if(crWmC[key])return crWmC[key];
 return crWmC[key]=(async()=>{
  const q=((window.__C&&window.__C.ARTN)||{})[it.n];
  if(q){
   const im=await new Promise(r=>{let d=0;const f=v=>{if(!d){d=1;r(v)}};const i=new Image();i.crossOrigin="anonymous";i.onload=()=>f(i);i.onerror=()=>f(null);
    i.src="https://api.iconify.design/"+q.replace(":","/")+".svg?color="+encodeURIComponent(fit(it.c2||it.c));setTimeout(()=>f(null),4000)});
   if(im)return im}
  const el=document.getElementById("s-"+crSic(it.n,!!it.prac));if(!el)return null;
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256" fill="none" stroke="'+(it.c2||it.c)+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+el.innerHTML.replace(/currentColor/g,it.c2||it.c)+'</svg>';
  return await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)})
 })()};
const crWm=async(x,it,cx,y,cw,h,r)=>{
 x.save();
 try{
  const c=_rgb(it.c2||it.c);
  x.beginPath();x.roundRect(cx,y,cw,h,r);x.clip();
  if(c){x.save();x.translate(cx+cw*.88,y+h*1.08);x.scale(1,.307);
   const g=x.createRadialGradient(0,0,0,0,0,300);g.addColorStop(0,"rgba("+c[0]+","+c[1]+","+c[2]+",.22)");g.addColorStop(1,"rgba("+c[0]+","+c[1]+","+c[2]+",0)");
   x.fillStyle=g;x.beginPath();x.arc(0,0,300,0,7);x.fill();x.restore()}
  const im=await crWmImg(it);
  if(im){const s=Math.min(84,Math.round(h*.4));x.globalAlpha=.5;x.drawImage(im,cx+cw-16-s,y+h-12-s,s,s)}
 }catch(e){console.warn("crWm",e)}
 x.restore()};
async function weekBuild(o){
  try{for(const w of[500,600,700,800]){await document.fonts.load(w+' 20px "ShurjoWeb"','০১২৩৪৫৬৭৮৯');await document.fonts.load(w+' 20px "Redaction"','Aa0')}}catch(e){}
  const[fD,tD]=wkRangeO(o);
  const days=[];
  for(let d=new Date(fD);d<=tD;d.setDate(d.getDate()+1)){const i=d.getDay();
    const hh=hol(d),xp=!hh&&R[i]&&d>=START?exIn(d):null;
    if(xp){days.push({d:new Date(d),i,items:[],off:true,ex:true,skip:false,hol:null,sp:null,rng:"",why:xp.day.length?"পরীক্ষা: "+xp.day.map(x=>exName(x)+(exTime(x)?" ("+exTime(x)+")":"")).join(", "):"এই দিন পরীক্ষা নেই, তবে ক্লাসও নেই"});continue}
    if(!R[i]||hh||d<START){{const hd=!!hh&&!!R[i]&&d>=START,sp=hd?holSpan(hh):null;days.push({d:new Date(d),i,items:[],off:true,skip:!hd,hol:hd?hh:null,sp,rng:sp?sd(sp.f,sp.t)+(sp.n>1?" · "+bn(sp.n)+(hh.ev?" দিন":" দিন ছুটি"):""):"",why:hh?(hh.ev?evParts(hh.r).t:hh.r||"কলেজ বন্ধ"):(d<START?"ক্লাস এখনো শুরু হয়নি":"সাপ্তাহিক ছুটি")})}continue}
    setPer(d);
    const items=R[i].map(([code,sh,room,a,z,bo],ix,arr)=>{const prac=isNaN(room),dc=code==="25811"?"28511":code;
      return{sn:snFor(code,d),gp:crGapInfo(arr,ix),n:NM[dc],prac,code:bn(dc),dur:dur(P[z-1][1]-P[a-1][0]),time:rng(P[a-1][0],P[z-1][1]),t:TN[sh]||sh,room:prac?room:bn(room),bld:bo||BLD[code]||BLD[dc]||"",pr:a===z?ORD[a-1]+" পিরিয়ড":ORD[a-1]+" – "+ORD[z-1]+" পিরিয়ড",c:COL[code]||"#6366f1",c2:COL2[code]||""}});
    days.push({d:new Date(d),i,items})}
  try{setPer(cur())}catch(e){}
  while(days.length&&days[0].skip)days.shift();while(days.length&&days[days.length-1].skip)days.pop();
  if(!days.length){toast("এই সপ্তাহে কোনো খোলা দিন নেই");return null}
  const fm=d=>bn(d.getDate())+" "+MON[d.getMonth()];
  const oD=days[0].d,oE=days[days.length-1].d;
  const V={title:"সাপ্তাহিক ক্লাস রুটিন",date:wkFmt(oD,oE)};
  const nCls=days.reduce((a,d)=>a+d.items.length,0),nOpen=days.filter(d=>!d.off).length;
  const F='"Redaction","ShurjoWeb",sans-serif';
  const mx=document.createElement("canvas").getContext("2d");
  const wrapL=(t,w,fnt,max)=>{mx.font=fnt;const o=[];let l="";for(const ch of String(t).split(" ")){const n=l?l+" "+ch:ch;if(mx.measureText(n).width>w&&l){o.push(l);l=ch}else l=n}o.push(l);if(o.length>max){o.length=max;let t2=o[max-1];while(t2.length>1&&mx.measureText(t2+"…").width>w)t2=t2.slice(0,-1);o[max-1]=t2+"…"}return o};
  days.forEach(dy=>{dy.cells=dy.items.flatMap(it=>it.gp?[{gap:it.gp,n:"",bld:""},it]:[it])});
  const pad=40,HH=328,LW=200,G=20,RG=26,maxN=Math.max(...days.map(d=>d.cells.length)),PER=maxN?Math.max(1,Math.min(5,maxN)):3,cw={1:560,2:560,3:520,4:470,5:404}[PER];
  const totW=LW+G+PER*cw+(PER-1)*G,W=Math.max(1900,totW+pad*2),ox=Math.round((W-totW)/2),cx0=ox+LW+G,hasB=days.some(d=>d.items.some(it=>it.bld)),nameW=cw-88-18-128;
  days.forEach(dy=>{dy.rows=[];for(let i=0;i<dy.cells.length;i+=PER){const its=dy.cells.slice(i,i+PER);its.forEach(it=>{it.nl=wrapL(it.n,nameW,"800 26px "+F,2)});const nl=Math.max(...its.map(it=>it.nl.length));const sx=Math.max(0,...its.map(it=>it.gap?0:snPrep(it,cw-134,20)));dy.rows.push({its,nl,sx,h:(hasB?242:206)+(nl-1)*32+sx})}
    dy.h=dy.off?(dy.rng?176:140):dy.rows.reduce((a,r)=>a+r.h,0)+G*(dy.rows.length-1)});
  const Y0=HH+88,H=Y0+days.reduce((a,d)=>a+d.h+RG,0)-RG+44+133;
  const S=crScale(W,H);
  const cv=document.createElement("canvas");cv.width=Math.round(W*S);cv.height=Math.round(H*S);
  const x=cv.getContext("2d");x.scale(S,S);
  const rr=(a,b,w,h,r,fill,stroke)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(fill){const gl=(fill==="#fff"||fill==="#ffffff")&&w>200&&h>60;x.fillStyle=gl?crGlass(x,a,b,w,h):fill;x.fill();if(gl){x.shadowColor="transparent";crGlow(x,a,b,w,h,r);stroke="rgba(255,255,255,.95)"}}if(stroke){x.strokeStyle=stroke;x.lineWidth=1.5;x.stroke()}};
  const al=(h,a)=>{const c=_rgb(h);return c?"rgba("+c[0]+","+c[1]+","+c[2]+","+a+")":h};
  const IC={},ic=(n,c)=>{const k=n+c;if(IC[k])return IC[k];const el=document.getElementById("i-"+n);return IC[k]=new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+((el&&el.getAttribute("viewBox"))||"0 0 24 24")+'" width="96" height="96" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(el?el.innerHTML.replace(/currentColor/g,c):"")+"</svg>")})};
  const dr=async(n,c,a,b,s)=>{const im=await ic(n,c);if(im)x.drawImage(im,a,b,s,s)};
  const drawLogo=async(a,b,s)=>{const L=await getLogo();if(!L){rr(a,b,s,s,16,"#eef0ff","#dfe3ff");await dr("cap","#4f46e5",a+13,b+13,30);return}x.save();x.beginPath();x.roundRect(a,b,s,s,s*.2);x.clip();x.fillStyle="#fff";x.fillRect(a,b,s,s);const w=L.i.naturalWidth,h=L.i.naturalHeight;if(L.c)x.drawImage(L.i,w*.079,h*.0797,w*.8421,h*.8421,a,b,s,s);else x.drawImage(L.i,a,b,s,s);x.restore()};
  const ft=(t,w,wt,sz,mn)=>{t=String(t);let s=sz;x.font=wt+" "+s+"px "+F;while(s>mn&&x.measureText(t).width>w){s--;x.font=wt+" "+s+"px "+F}if(x.measureText(t).width>w){while(t.length>1&&x.measureText(t+"…").width>w)t=t.slice(0,-1);t+="…"}return t};
  const sIc=it=>crSic(it.n,!!it.prac);
  x.textBaseline="alphabetic";x.textAlign="left";
  x.fillStyle="#f6f8fd";x.fillRect(0,0,W,H);crWater(x,W,H);
  x.fillStyle="rgba(199,210,254,.30)";x.beginPath();x.arc(10,H-50,175,0,7);x.fill();
  x.fillStyle="rgba(251,207,232,.24)";x.beginPath();x.arc(W+20,H-70,150,0,7);x.fill();
  // header card (same as class routine card)
  const HX=22,HY=18,HW=W-44,HT=HH-HY;
  x.save();x.shadowColor="rgba(15,23,42,.10)";x.shadowBlur=30;x.shadowOffsetY=10;rr(HX,HY,HW,HT,40,"#ffffff");x.restore();
  x.save();x.beginPath();x.roundRect(HX,HY,HW,HT,40);x.clip();
  {const lg=x.createLinearGradient(650,HY,W,210);lg.addColorStop(0,"rgba(214,218,255,.95)");lg.addColorStop(1,"rgba(232,224,255,.75)");
   x.fillStyle=lg;x.beginPath();x.ellipse(W-100,62,250,150,0,0,7);x.fill();
   x.fillStyle="rgba(125,211,252,.40)";x.beginPath();x.ellipse(W-60,HH+8,95,50,0,0,7);x.fill();
   const bw=480,bh=182,bo=document.createElement("canvas");bo.width=Math.round(bw*S);bo.height=Math.round(bh*S);const b=bo.getContext("2d");b.scale(S,S);
   const bk=(a,c,w,h,f)=>{b.fillStyle=f;b.fillRect(a,c,w,h)};
   bk(40,104,120,78,"#d9e0f1");bk(40,104,120,5,"#c5cfe8");
   b.fillStyle="#b9c6e4";for(let r=0;r<3;r++)for(let c=0;c<6;c++)b.fillRect(50+c*18,116+r*20,12,11);
   bk(150,34,240,148,"#dfe5f4");bk(150,34,240,7,"#c8d2ea");bk(150,60,240,3,"#cdd6ec");
   b.fillStyle="#b9c6e4";for(let r=0;r<5;r++)for(let c=0;c<9;c++)b.fillRect(164+c*25,72+r*21,17,12);
   bk(212,122,116,60,"#cfd8ed");for(let i=0;i<6;i++)bk(220+i*18,126,8,56,"#eef1fa");
   bk(380,72,100,110,"#dbe2f2");bk(380,72,100,5,"#c5cfe8");
   b.fillStyle="#b9c6e4";for(let r=0;r<4;r++)for(let c=0;c<4;c++)b.fillRect(390+c*22,86+r*22,14,12);
   bk(0,174,bw,8,"#e4e9f5");
   b.globalCompositeOperation="destination-in";
   let m=b.createLinearGradient(0,0,bw,0);m.addColorStop(0,"rgba(0,0,0,0)");m.addColorStop(.34,"rgba(0,0,0,.30)");m.addColorStop(.72,"rgba(0,0,0,.95)");m.addColorStop(1,"rgba(0,0,0,1)");b.fillStyle=m;b.fillRect(0,0,bw,bh);
   m=b.createLinearGradient(0,20,0,100);m.addColorStop(0,"rgba(0,0,0,0)");m.addColorStop(1,"rgba(0,0,0,1)");b.fillStyle=m;b.fillRect(0,0,bw,bh);
   x.drawImage(bo,W-22-bw+8,HH-bh,bw,bh)}
  x.restore();
  x.save();x.beginPath();x.roundRect(HX,HY,HW,HT,40);x.strokeStyle="#edf0f8";x.lineWidth=2;x.stroke();x.restore();
  await drawLogo(57,37,80);
  {const inst=(_S&&_S.institute)||"",city=(_S&&_S.city)||(/^(govt|government)\b/i.test(inst)?"":inst.split(" ")[0]);
   x.fillStyle="#0f172a";x.fillText(ft(inst,W-164-300,"700",23,14),164,city?70:86);
   if(city){x.fillStyle="#64748b";x.fillText(ft(city,300,"500",20,13),164,97)}}
  {const t0=ft(V.title,660,"800",45,28);x.fillStyle=HG(x,57,660*GSPAN)||"#0f172a";x.fillText(t0,57,176)}
  await dr("cal","#6366f1",57,200,32);x.font="600 27px "+F;x.fillStyle="#475569";x.fillText(V.date,104,227);
  {const bw=166,bh=125,bx=W-54-bw,by=52,bg=x.createLinearGradient(bx,by,bx+bw,by+bh);bg.addColorStop(0,"#eef0ff");bg.addColorStop(1,"#e2e0ff");
   x.save();x.shadowColor="rgba(99,102,241,.14)";x.shadowBlur=18;x.shadowOffsetY=6;rr(bx,by,bw,bh,30,bg);x.restore();rr(bx,by,bw,bh,30,null,"#cdd2fb");
   x.textAlign="center";x.fillStyle="#64748b";x.font="700 23px "+F;x.fillText(GRL,bx+bw/2,by+40);
   x.fillStyle="#3b37c4";x.font="800 "+(String(GROUP).length>2?50:74)+"px "+F;x.fillText(String(GROUP),bx+bw/2,by+108);x.textAlign="left"}
  {let px=52;for(const t of[deptTxt(),(_S&&_S.semester)||"",GSH[GROUP]==="2nd"?"2nd Shift":"1st Shift"].filter(Boolean)){x.font="600 22px "+F;const w=x.measureText(t).width+42;rr(px,251,w,51,25.5,"#eceeff","#dfe3ff");x.fillStyle="#4f46e5";x.fillText(t,px+21,284);px+=w+13}}
  await dr("book","#64748b",ox+8,HH+34,28);x.fillStyle="#475569";x.font="600 23px "+F;x.fillText(nOpen?"মোট "+bn(nOpen)+" দিন · মোট "+bn(nCls)+"টি ক্লাস":"এই সপ্তাহে সব দিন ছুটি",ox+51,HH+56);
  let y=Y0;
  for(const dy of days){
    // day label card
    {const g=x.createLinearGradient(ox,y,ox+LW,y+dy.h);g.addColorStop(0,"#f3f4ff");g.addColorStop(1,"#e7e9ff");
     x.save();x.shadowColor="rgba(99,102,241,.14)";x.shadowBlur=18;x.shadowOffsetY=6;rr(ox,y,LW,dy.h,28,g);x.restore();rr(ox,y,LW,dy.h,28,null,"#d6dbff");
     const my=y+dy.h/2;x.textAlign="center";
     if(dy.h>=200)await dr("cal","#6366f1",ox+LW/2-16,my-74,32);
     x.fillStyle="#0f172a";x.fillText(ft(DAYS[dy.i],LW-24,"800",32,19),ox+LW/2,my-10);
     x.fillStyle="#64748b";x.fillText(ft(fm(dy.d),LW-24,"600",22,14),ox+LW/2,my+22);
     const ct=dy.off?(dy.ex?"পরীক্ষা":dy.hol&&dy.hol.ev?"ক্লাস নেই":"ছুটি"):bn(dy.items.length)+"টি ক্লাস";x.font="700 19px "+F;const cwid=x.measureText(ct).width+34;
     rr(ox+LW/2-cwid/2,my+36,cwid,34,17,"#ffffff","#dfe3ff");x.fillStyle=dy.off?"#c2410c":"#4f46e5";x.fillText(ct,ox+LW/2,my+60);x.textAlign="left"}
    if(dy.off){const bw=PER*cw+(PER-1)*G,my=y+dy.h/2;x.save();x.shadowColor="rgba(15,23,42,.06)";x.shadowBlur=18;x.shadowOffsetY=6;rr(cx0,y,bw,dy.h,28,"#fff7ed");x.restore();rr(cx0,y,bw,dy.h,28,null,"#fed7aa");x.textAlign="center";const t3=!!dy.rng;x.fillStyle="#c2410c";x.font="800 34px "+F;x.fillText(dy.ex?"পরীক্ষার সময় · কোনো ক্লাস নেই":dy.hol&&dy.hol.ev?"ক্লাস হবে না · কলেজ খোলা":"ছুটির দিন · কলেজ বন্ধ",cx0+bw/2,my-(t3?26:2));x.fillStyle="#9a3412";x.fillText(ft(dy.why,bw-80,"600",23,14),cx0+bw/2,my+(t3?14:38));if(t3){x.fillStyle="#b45309";x.fillText(ft(dy.rng,bw-80,"600",21,14),cx0+bw/2,my+52)}x.textAlign="left"}
    let yy=y;
    for(const row of dy.rows){
      const o=(row.nl-1)*32;
      for(let k=0;k<row.its.length;k++){
        const it=row.its[k],cx=cx0+k*(cw+G);if(it.gap){await crDrawGap(x,F,rr,dr,ft,cx,yy,cw,row.h,it.gap);continue}const cc=fit(it.c,false),mu="#64748b",x0=cx+28,iw=cw-28-24,h=row.h,type=it.prac?"ব্যবহারিক":"তত্ত্বীয়";
        x.save();x.shadowColor="rgba(15,23,42,.09)";x.shadowBlur=22;x.shadowOffsetY=7;rr(cx,yy,cw,h,28,"#ffffff");x.restore();rr(cx,yy,cw,h,28,null,"#e9edf6");
        x.save();x.beginPath();x.roundRect(cx,yy,cw,h,28);x.clip();const ag=x.createLinearGradient(0,yy,0,yy+h);ag.addColorStop(0,it.c);ag.addColorStop(1,it.c2?it.c2:al(it.c,.55));x.fillStyle=ag;x.fillRect(cx,yy,5,h);x.restore();
        await crWm(x,it,cx,yy,cw,h,28);
        x.beginPath();x.arc(cx+52,yy+50,25,0,7);x.fillStyle=GLX(x,cx+27,yy+25,cx+77,yy+75,it,.16);x.fill();await dr(sIc(it),cc,cx+52-14,yy+50-14,28);
        x.font="700 18px "+F;const tw=x.measureText(type).width+46,bx=cx+cw-tw-18,by=yy+18;
        rr(bx,by,tw,38,19,al(it.c,.10),al(it.c,.45));x.fillStyle=al(it.c,.24);x.beginPath();x.arc(bx+21,by+19,8.5,0,7);x.fill();x.fillStyle=it.c2||it.c;x.beginPath();x.arc(bx+21,by+19,5,0,7);x.fill();
        x.fillStyle=cc;x.fillText(type,bx+37,by+26);
        x.fillStyle="#0f172a";x.font="800 26px "+F;it.nl.forEach((l,j)=>{x.fillStyle=GF(x,cx+88,x.measureText(l).width/GSPAN,it,"#0f172a");x.fillText(l,cx+88,yy+46+j*32)});
        const T0=yy+o+86,T1=yy+o+128,T2=yy+o+162,T3=yy+o+198;
        await dr("clock",cc,x0,T0,26);const tt=ft(it.time,iw-36,"700",25,14);x.fillStyle=GF(x,x0+36,x.measureText(tt).width/GSPAN,it,cc);x.fillText(tt,x0+36,T0+22);
        {const tw2=x.measureText(tt).width,cs="· কোড "+it.code;x.font="600 18px "+F;if(36+tw2+12+x.measureText(cs).width<=iw){x.fillStyle=mu;x.fillText(cs,x0+36+tw2+12,T0+22)}}
        const c2=x0+Math.floor(iw*.46),tW=c2-x0-34-8,tW2=x0+iw-c2-34;
        await dr("user",mu,x0,T1,24);x.fillStyle="#334155";x.fillText(ft(it.t,tW,"500",20,13),x0+34,T1+21);
        await dr("pin",cc,c2,T1,24);x.fillStyle=cc;x.fillText(ft("রুম: "+it.room,tW2,"700",20,13),c2+34,T1+21);
        await dr("cap",mu,x0,T2,24);x.fillStyle="#334155";x.fillText(ft(it.pr,tW,"500",20,13),x0+34,T2+21);
        await dr("hour",mu,c2,T2,24);x.fillStyle="#334155";{x.font="600 20px "+F;const dl="সময়কাল: "+it.dur;x.fillText(ft(x.measureText(dl).width<=tW2?dl:it.dur,tW2,"500",20,13),c2+34,T2+21)}
        if(it.bld){await dr("bld",cc,x0,T3,24);x.fillStyle=cc;x.fillText(ft("ভবন: "+it.bld,iw-34,"700",21,14),x0+34,T3+21)}
        if(it._snX){await crDrawSn(x,F,rr,dr,cx+18,yy+h-row.sx-12,cw-36,it._snL,20);crSnRing(x,cx,yy,cw,h,28)}
      }
      yy+=row.h+G;
    }
    y+=dy.h+RG;
  }
  {const SY=H-133;
   if(SITE){x.font="700 24px "+F;const tw=x.measureText(SITE).width,pw=30+30+14+tw+26+24+30,px=(W-pw)/2,pg=x.createLinearGradient(px,0,px+pw,0);pg.addColorStop(0,"#eceeff");pg.addColorStop(1,"#e3e9ff");
    rr(px,SY,pw,58,29,pg);await dr("link","#4f46e5",px+30,SY+14,30);x.font="700 24px "+F;x.fillStyle="#4338ca";x.textAlign="left";x.fillText(SITE,px+74,SY+38);await dr("chr","#4f46e5",px+pw-54,SY+17,24)}
   x.fillStyle="#7a869c";x.font="600 18px "+F;x.textAlign="center";x.fillText("Developed by Jamiul Hasan · facebook.com/jamiul2168",W/2,H-42);x.textAlign="left"}
  
  crBorder(x,W,H,S);const blob=await new Promise(r=>cv.toBlob(r,"image/png"));if(!blob){toast("সেভ করা যায়নি");return}
  const itemH=it=>crItemH(it,false);
  const html=`<p class="count">মোট ${bn(nOpen)} দিন · মোট ${bn(nCls)}টি ক্লাস</p>`+days.map(dy=>`<div class="wkdg"><div class="wkdh"><b>${DAYS[dy.i]}</b><span>${bn(dy.d.getDate())} ${MON[dy.d.getMonth()]} · ${dy.off?(dy.ex?"পরীক্ষা":dy.hol&&dy.hol.ev?"ক্লাস নেই":"ছুটি"):bn(dy.items.length)+"টি ক্লাস"}</span></div>`+(dy.off?`<div class="wkoff"><b>${dy.ex?"পরীক্ষার সময় · কোনো ক্লাস নেই":dy.hol&&dy.hol.ev?"ক্লাস হবে না · কলেজ খোলা":"ছুটির দিন · কলেজ বন্ধ"}</b><small>${eh(dy.why)}</small></div>`:`<div class="tl">`+dy.items.map(it=>(it.gp?crGapH(it.gp):"")+itemH(it)).join("")+`</div>`)+`</div>`).join("");
  return{blob,V,html,fn:"weekly-routine-"+GROUP+"-"+iso(oD)+"_to_"+iso(oE)+".png"};
}
async function wkSave(mode){
  if(!WK||WK.empty)return;const r=await weekBuild(WKO);if(!r)return;const{blob,fn,V}=r;
  if(mode==="share"){await shareBlob(blob,fn,V.title+" · "+V.date);return}
  let dl=null;try{dl=window.claude&&await claude.use("downloads")}catch(e){}
  if(dl){try{await dl.save({filename:fn,data:blob});toast("ছবি সেভ হয়েছে")}catch(e){if(!e||e.code!=="declined")toast("সেভ করা যায়নি")}}
  else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("ছবি সেভ হয়েছে")}
}
async function saveImg(mode,WV){const VV=WV||VIEW;
  try{for(const w of[500,600,700,800]){await document.fonts.load(w+' 20px "ShurjoWeb"','০১২৩৪৫৬৭৮৯');await document.fonts.load(w+' 20px "Redaction"','Aa0')}}catch(e){}
  const W=952,pad=44,items=VV.items,CD=items.some(i=>i.bld)?246:214,CH=CD+26,HH=328,empty=!items.length,Y0=HH+(empty?44:88);
  const HOL=empty&&VV.hol?VV.hol:null;let HLY=null;
  if(HOL){
    const mc=document.createElement("canvas").getContext("2d"),FF='"Redaction","ShurjoWeb",sans-serif',cwi=W-pad*2-80;
    const wrapM=(t,w,font)=>{mc.font=font;const o=[];let l="";String(t).split(" ").forEach(ch=>{const n=l?l+" "+ch:ch;if(mc.measureText(n).width>w&&l){o.push(l);l=ch}else l=n});o.push(l);return o};
    const subL=wrapM(HOL.sub||"",cwi,"500 26px "+FF),tipT=String(HOL.tip||"").replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu,"").trim(),tipL=tipT?wrapM(tipT,cwi-48,"500 23px "+FF):[],rows=HOL.rows||[];
    let y=220;const titleY=y+62;y=titleY;const subY=y+48;y=subY+(subL.length-1)*38;
    let noteY=null,noteL=[];if(HOL.note){noteL=wrapM(HOL.note,cwi-48,"600 25px "+FF);y+=28;noteY=y;y+=62+noteL.length*38}
    let rsY=null;if(HOL.reason){rsY=y+24;y=rsY+54}
    const rowsY=y+32;y=rowsY+rows.length*104;
    let tipY=null;if(tipL.length){tipY=y+6;y=tipY+60+tipL.length*34}
    HLY={noteY,noteL,subL,tipL,rows,titleY,subY,rsY,rowsY,tipY,cardH:y+30};
  }
  const seq=VV.seq||items.flatMap(it=>(it.gp?[{k:"g",g:it.gp}]:[]).concat({k:"i",it}));seq.forEach(s=>{if(s.k==="i")snPrep(s.it,W-34-91-134,22)});let yp=0;const pos=seq.map((s,i)=>{if(s.k==="h"&&i)yp+=10;const p=yp;yp+=s.k==="i"?CH+(s.it._snX||0):s.k==="h"?76:s.k==="g"?122:136;return p});const contentH=Math.max(0,yp-26);
  const H=empty?(HLY?Y0+HLY.cardH+160:Y0+260+160):Y0+contentH+44+133;
  const S=crScale(W,H);
  const cv=document.createElement("canvas");cv.width=Math.round(W*S);cv.height=Math.round(H*S);
  const x=cv.getContext("2d");x.scale(S,S);
  const F='"Redaction","ShurjoWeb",sans-serif';
  const rr=(a,b,w,h,r,fill,stroke)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(fill){const gl=(fill==="#fff"||fill==="#ffffff")&&w>200&&h>60;x.fillStyle=gl?crGlass(x,a,b,w,h):fill;x.fill();if(gl){x.shadowColor="transparent";crGlow(x,a,b,w,h,r);stroke="rgba(255,255,255,.95)"}}if(stroke){x.strokeStyle=stroke;x.lineWidth=1.5;x.stroke()}};
  const al=(h,a)=>{const c=_rgb(h);return c?"rgba("+c[0]+","+c[1]+","+c[2]+","+a+")":h};
  const IC={},ic=(n,c)=>{const k=n+c;if(IC[k])return IC[k];const el=document.getElementById("i-"+n);return IC[k]=new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+((el&&el.getAttribute("viewBox"))||"0 0 24 24")+'" width="96" height="96" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(el?el.innerHTML.replace(/currentColor/g,c):"")+"</svg>")})};
  const dr=async(n,c,a,b,s)=>{const im=await ic(n,c);if(im)x.drawImage(im,a,b,s,s)};
  const drawLogo=async(a,b,s)=>{const L=await getLogo();if(!L){rr(a,b,s,s,16,"#eef0ff","#dfe3ff");await dr("cap","#4f46e5",a+13,b+13,30);return}x.save();x.beginPath();x.roundRect(a,b,s,s,s*.2);x.clip();x.fillStyle="#fff";x.fillRect(a,b,s,s);const w=L.i.naturalWidth,h=L.i.naturalHeight;if(L.c)x.drawImage(L.i,w*.079,h*.0797,w*.8421,h*.8421,a,b,s,s);else x.drawImage(L.i,a,b,s,s);x.restore()};
  const ft=(t,w,wt,sz,mn)=>{t=String(t);let s=sz;x.font=wt+" "+s+"px "+F;while(s>mn&&x.measureText(t).width>w){s--;x.font=wt+" "+s+"px "+F}if(x.measureText(t).width>w){while(t.length>1&&x.measureText(t+"…").width>w)t=t.slice(0,-1);t+="…"}return t};
  const wr=(t,w)=>{const o=[];let l="";String(t).split(" ").forEach(ch=>{const n=l?l+" "+ch:ch;if(x.measureText(n).width>w&&l){o.push(l);l=ch}else l=n});o.push(l);return o};
  x.textBaseline="alphabetic";x.textAlign="left";
  x.fillStyle="#f6f8fd";x.fillRect(0,0,W,H);crWater(x,W,H);
  x.fillStyle="rgba(199,210,254,.30)";x.beginPath();x.arc(10,H-50,175,0,7);x.fill();
  x.fillStyle="rgba(251,207,232,.24)";x.beginPath();x.arc(W+20,H-70,150,0,7);x.fill();
  // header card
  const HX=22,HY=18,HW=W-44,HT=HH-HY;
  x.save();x.shadowColor="rgba(15,23,42,.10)";x.shadowBlur=30;x.shadowOffsetY=10;rr(HX,HY,HW,HT,40,"#ffffff");x.restore();
  x.save();x.beginPath();x.roundRect(HX,HY,HW,HT,40);x.clip();
  {const lg=x.createLinearGradient(650,HY,W,210);lg.addColorStop(0,"rgba(214,218,255,.95)");lg.addColorStop(1,"rgba(232,224,255,.75)");
   x.fillStyle=lg;x.beginPath();x.ellipse(W-100,62,250,150,0,0,7);x.fill();
   x.fillStyle="rgba(125,211,252,.40)";x.beginPath();x.ellipse(W-60,HH+8,95,50,0,0,7);x.fill();
   // faded campus building
   const bw=480,bh=182,bo=document.createElement("canvas");bo.width=Math.round(bw*S);bo.height=Math.round(bh*S);const b=bo.getContext("2d");b.scale(S,S);
   const bk=(a,c,w,h,f)=>{b.fillStyle=f;b.fillRect(a,c,w,h)};
   bk(40,104,120,78,"#d9e0f1");bk(40,104,120,5,"#c5cfe8");
   b.fillStyle="#b9c6e4";for(let r=0;r<3;r++)for(let c=0;c<6;c++)b.fillRect(50+c*18,116+r*20,12,11);
   bk(150,34,240,148,"#dfe5f4");bk(150,34,240,7,"#c8d2ea");bk(150,60,240,3,"#cdd6ec");
   b.fillStyle="#b9c6e4";for(let r=0;r<5;r++)for(let c=0;c<9;c++)b.fillRect(164+c*25,72+r*21,17,12);
   bk(212,122,116,60,"#cfd8ed");for(let i=0;i<6;i++)bk(220+i*18,126,8,56,"#eef1fa");
   bk(380,72,100,110,"#dbe2f2");bk(380,72,100,5,"#c5cfe8");
   b.fillStyle="#b9c6e4";for(let r=0;r<4;r++)for(let c=0;c<4;c++)b.fillRect(390+c*22,86+r*22,14,12);
   bk(0,174,bw,8,"#e4e9f5");
   b.globalCompositeOperation="destination-in";
   let m=b.createLinearGradient(0,0,bw,0);m.addColorStop(0,"rgba(0,0,0,0)");m.addColorStop(.34,"rgba(0,0,0,.30)");m.addColorStop(.72,"rgba(0,0,0,.95)");m.addColorStop(1,"rgba(0,0,0,1)");b.fillStyle=m;b.fillRect(0,0,bw,bh);
   m=b.createLinearGradient(0,20,0,100);m.addColorStop(0,"rgba(0,0,0,0)");m.addColorStop(1,"rgba(0,0,0,1)");b.fillStyle=m;b.fillRect(0,0,bw,bh);
   x.drawImage(bo,W-22-bw+8,HH-bh,bw,bh)}
  x.restore();
  x.save();x.beginPath();x.roundRect(HX,HY,HW,HT,40);x.strokeStyle="#edf0f8";x.lineWidth=2;x.stroke();x.restore();
  await drawLogo(57,37,80);
  {const inst=(_S&&_S.institute)||"",city=(_S&&_S.city)||(/^(govt|government)\b/i.test(inst)?"":inst.split(" ")[0]);
   x.fillStyle="#0f172a";x.fillText(ft(inst,W-164-300,"700",23,14),164,city?70:86);
   if(city){x.fillStyle="#64748b";x.fillText(ft(city,300,"500",20,13),164,97)}}
  {const t1=ft(VV.title,660,"800",45,28);x.fillStyle=HG(x,57,660*GSPAN)||"#0f172a";x.fillText(t1,57,176)}
  await dr("cal","#6366f1",57,200,32);x.font="600 27px "+F;x.fillStyle="#475569";x.fillText(VV.date,104,227);
  {const bw=166,bh=125,bx=W-54-bw,by=52,bg=x.createLinearGradient(bx,by,bx+bw,by+bh);bg.addColorStop(0,"#eef0ff");bg.addColorStop(1,"#e2e0ff");
   x.save();x.shadowColor="rgba(99,102,241,.14)";x.shadowBlur=18;x.shadowOffsetY=6;rr(bx,by,bw,bh,30,bg);x.restore();rr(bx,by,bw,bh,30,null,"#cdd2fb");
   x.textAlign="center";x.fillStyle="#64748b";x.font="700 23px "+F;x.fillText(GRL,bx+bw/2,by+40);
   x.fillStyle="#3b37c4";x.font="800 "+(String(GROUP).length>2?50:74)+"px "+F;x.fillText(String(GROUP),bx+bw/2,by+108);x.textAlign="left"}
  {let px=52;for(const t of[deptTxt(),(_S&&_S.semester)||"",GSH[GROUP]==="2nd"?"2nd Shift":"1st Shift"].filter(Boolean)){x.font="600 22px "+F;const w=x.measureText(t).width+42;rr(px,251,w,51,25.5,"#eceeff","#dfe3ff");x.fillStyle="#4f46e5";x.fillText(t,px+21,284);px+=w+13}}
  if(empty&&HLY){
    const cx=pad,cwd=W-pad*2,cy=Y0,mid=W/2,L=HLY;
    x.save();x.shadowColor="rgba(15,23,42,.10)";x.shadowBlur=26;x.shadowOffsetY=8;rr(cx,cy,cwd,L.cardH,38,"#ffffff");x.restore();
    x.save();x.beginPath();x.roundRect(cx,cy,cwd,L.cardH,38);x.clip();
    const bg=x.createLinearGradient(cx,cy,cx+cwd,cy+150);bg.addColorStop(0,"#e0e7ff");bg.addColorStop(1,"#cffafe");x.fillStyle=bg;x.fillRect(cx,cy,cwd,150);
    const sx=cx+cwd-170,sy=cy+82;x.strokeStyle="#fbbf24";x.lineWidth=6;x.lineCap="round";
    for(let a=0;a<8;a++){const t=a*Math.PI/4;x.beginPath();x.moveTo(sx+Math.cos(t)*46,sy+Math.sin(t)*46);x.lineTo(sx+Math.cos(t)*60,sy+Math.sin(t)*60);x.stroke()}
    x.fillStyle="rgba(253,230,138,.5)";x.beginPath();x.arc(sx,sy,50,0,7);x.fill();x.fillStyle="#fbbf24";x.beginPath();x.arc(sx,sy,36,0,7);x.fill();
    x.fillStyle="rgba(255,255,255,.92)";[[cx+150,cy+112,52,18],[cx+190,cy+98,34,20],[cx+112,cy+104,28,14],[cx+430,cy+92,40,14],[cx+456,cy+84,26,15]].forEach(c=>{x.beginPath();x.ellipse(c[0],c[1],c[2],c[3],0,0,7);x.fill()});
    const yl=t=>16*(1-t)*(1-t)+140*t*(1-t)+16*t*t,FC=["#f97316","#6366f1","#06b6d4","#f43f5e","#22c55e","#eab308","#8b5cf6","#f97316","#06b6d4","#f43f5e","#22c55e","#6366f1","#eab308"];
    x.strokeStyle="rgba(100,116,139,.45)";x.lineWidth=2.5;x.beginPath();for(let i=0;i<=60;i++){const t=i/60,px=cx+t*cwd,py=cy+yl(t);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    for(let i=0;i<13;i++){const t=(i+.5)/13,px=cx+t*cwd,py=cy+yl(t);x.fillStyle=FC[i%FC.length];x.beginPath();x.moveTo(px-15,py);x.lineTo(px+15,py);x.lineTo(px,py+36);x.closePath();x.fill()}
    x.restore();
    x.textAlign="left";x.font="700 22px "+F;const kt=HOL.kick||"ছুটির দিন",kw=x.measureText(kt).width+80;
    rr(mid-kw/2,cy+176,kw,44,22,"#eef0ff","#dfe3ff");await dr("smile","#4f46e5",mid-kw/2+16,cy+185,26);x.fillStyle="#4f46e5";x.fillText(kt,mid-kw/2+54,cy+207);
    x.textAlign="center";x.fillStyle="#0f172a";x.fillText(ft(String(HOL.title).replace(/&(amp|lt|gt|quot|#39);/g,(_,e)=>({amp:"&",lt:"<",gt:">",quot:'"',"#39":"'"}[e])),cwd-80,"800",52,30),mid,cy+L.titleY);
    x.fillStyle="#64748b";x.font="600 26px "+F;L.subL.forEach((l,i)=>x.fillText(l,mid,cy+L.subY+i*38));
    if(L.noteY!=null){const ny=cy+L.noteY;rr(cx+40,ny,cwd-80,60+L.noteL.length*38,22,"#eef0ff","#dfe3ff");x.textAlign="left";x.fillStyle="#4f46e5";x.font="700 21px "+F;x.fillText("নোটিশ",cx+64,ny+38);x.fillStyle="#0f172a";x.font="600 25px "+F;L.noteL.forEach((l,i)=>x.fillText(l,cx+64,ny+78+i*38));x.textAlign="center"}
    if(L.rsY!=null){x.font="700 26px "+F;const rt=ft(HOL.reason,cwd-160,"700",26,18),rw=x.measureText(rt).width+64,gg=x.createLinearGradient(mid-rw/2,0,mid+rw/2,0);gg.addColorStop(0,"#4f46e5");gg.addColorStop(1,"#06b6d4");rr(mid-rw/2,cy+L.rsY,rw,54,27,gg);x.fillStyle="#ffffff";x.fillText(rt,mid,cy+L.rsY+36)}
    x.textAlign="left";
    for(let i=0;i<L.rows.length;i++){
      const r=L.rows[i],ry=cy+L.rowsY+i*104,rx=cx+40,rw2=cwd-80;
      rr(rx,ry,rw2,92,26,"#f8faff","#e6eaf3");rr(rx+18,ry+20,52,52,16,"#eef0ff");await dr(r[0]||"cal","#4f46e5",rx+30,ry+32,28);
      let ew=0;if(r[3]){x.font="700 19px "+F;ew=x.measureText(r[3]).width+30;rr(rx+rw2-18-ew,ry+26,ew,40,20,"#eef0ff","#dfe3ff");x.fillStyle="#4f46e5";x.fillText(r[3],rx+rw2-18-ew+15,ry+53)}
      x.fillStyle="#64748b";x.font="600 19px "+F;x.fillText(r[1],rx+90,ry+37);
      x.fillStyle="#0f172a";x.fillText(ft(r[2],rw2-90-18-(ew?ew+16:0),"700",25,16),rx+90,ry+72);
    }
    if(L.tipY!=null){const tx=cx+40,tw=cwd-80,ty=cy+L.tipY,th=54+L.tipL.length*34;
      rr(tx,ty,tw,th,22,"#fffbeb");x.save();x.setLineDash([8,6]);x.strokeStyle="#fcd34d";x.lineWidth=2;x.beginPath();x.roundRect(tx,ty,tw,th,22);x.stroke();x.restore();
      x.fillStyle="#b45309";x.font="700 21px "+F;x.fillText("ছোট্ট পরামর্শ",tx+24,ty+38);
      x.fillStyle="#334155";x.font="600 23px "+F;L.tipL.forEach((l,i)=>x.fillText(l,tx+24,ty+76+i*34))}
  }else if(empty){
    rr(pad,Y0,W-pad*2,260,28,"#ffffff","#e6eaf3");
    await dr(/বন্ধ|ছুটি/.test(VV.msg)?"smile":"hour","#6366f1",W/2-36,Y0+34,72);
    x.fillStyle="#334155";x.font="600 27px "+F;x.textAlign="center";wr(VV.msg,W-pad*2-80).slice(0,3).forEach((l,i)=>x.fillText(l,W/2,Y0+152+i*40));x.textAlign="left";
  }else{
    if(VV.sum){await dr("book","#64748b",62,HH+34,28);x.fillStyle="#475569";x.font="600 23px "+F;x.fillText(VV.sum,105,HH+56)}
    const sIc=it=>crSic(it.n,!!it.prac);
    const lx=49,cx=91,cw=W-34-cx,h=CD;
    x.strokeStyle="#d9deef";x.lineWidth=3;x.lineCap="round";{let la=null,lb=null;const fl=()=>{if(la!=null&&lb>la){x.beginPath();x.moveTo(lx,Y0+la+31);x.lineTo(lx,Y0+lb+31);x.stroke()}la=lb=null};seq.forEach((s,i)=>{if(s.k==="i"||s.k==="g"){if(la==null)la=pos[i];lb=pos[i]}else fl()});fl()}
    for(let si=0;si<seq.length;si++){
      const sq=seq[si];
      if(sq.k==="h"){const y=Y0+pos[si],hx=24,hw=W-48,hg=x.createLinearGradient(hx,y,hx+hw,y);hg.addColorStop(0,"#eef0ff");hg.addColorStop(1,"#e6eaff");
        x.save();x.shadowColor="rgba(99,102,241,.12)";x.shadowBlur=14;x.shadowOffsetY=4;rr(hx,y,hw,58,29,hg);x.restore();rr(hx,y,hw,58,29,null,"#d6dbff");
        await dr("cal","#4f46e5",hx+20,y+13,32);
        x.font="800 28px "+F;x.fillStyle="#0f172a";x.fillText(sq.label,hx+64,y+39);const lw=x.measureText(sq.label).width;
        x.font="600 21px "+F;x.fillStyle="#64748b";x.fillText(sq.sub,hx+64+lw+14,y+38);
        x.font="700 20px "+F;const cw2=x.measureText(sq.cnt).width+32;rr(hx+hw-14-cw2,y+10,cw2,38,19,"#ffffff","#dfe3ff");x.fillStyle=sq.cnt==="ছুটি"?"#c2410c":"#4f46e5";x.fillText(sq.cnt,hx+hw-14-cw2+16,y+36);
        continue}
      if(sq.k==="o"){const y=Y0+pos[si];
        x.save();x.shadowColor="rgba(15,23,42,.06)";x.shadowBlur=18;x.shadowOffsetY=6;rr(cx,y,cw,110,28,"#fff7ed");x.restore();rr(cx,y,cw,110,28,null,"#fed7aa");
        await dr("smile","#c2410c",cx+30,y+34,42);
        x.font="800 30px "+F;x.fillStyle="#c2410c";x.fillText(sq.ex?"পরীক্ষার সময় · কোনো ক্লাস নেই":sq.ev?"ক্লাস হবে না · কলেজ খোলা":"ছুটির দিন · কলেজ বন্ধ",cx+88,y+50);
        x.fillStyle="#9a3412";x.fillText(ft(sq.why,cw-88-24,"600",22,14),cx+88,y+86);
        continue}
      if(sq.k==="g"){const y=Y0+pos[si];await crDrawGap(x,F,rr,dr,ft,cx,y,cw,96,sq.g);x.beginPath();x.arc(lx,y+48,9,0,7);x.fillStyle="#fff";x.fill();x.strokeStyle="#aeb6f3";x.lineWidth=3;x.stroke();continue}
      const it=sq.it,y=Y0+pos[si],cc=fit(it.c,false),mu="#64748b",hh=h+(it._snX||0);
      x.save();x.shadowColor=it._snX?"rgba(244,63,94,.22)":"rgba(15,23,42,.09)";x.shadowBlur=22;x.shadowOffsetY=7;rr(cx,y,cw,hh,28,"#ffffff");x.restore();rr(cx,y,cw,hh,28,null,"#e9edf6");
      x.save();x.beginPath();x.roundRect(cx,y,cw,hh,28);x.clip();const ag=x.createLinearGradient(0,y,0,y+hh);ag.addColorStop(0,it.c);ag.addColorStop(1,it.c2?it.c2:al(it.c,.55));x.fillStyle=ag;x.fillRect(cx,y,5,hh);x.restore();
      await crWm(x,it,cx,y,cw,hh,28);
      // timeline dot
      {const dy=y+31;x.fillStyle=al(it.c,.16);x.beginPath();x.arc(lx,dy,20,0,7);x.fill();x.beginPath();x.arc(lx,dy,13,0,7);x.fillStyle="#fff";x.fill();x.strokeStyle=it.c;x.lineWidth=3;x.stroke();x.beginPath();x.arc(lx,dy,6,0,7);x.fillStyle=it.c2||it.c;x.fill()}
      // subject icon
      x.beginPath();x.arc(cx+61,y+51,39,0,7);x.fillStyle=GLX(x,cx+22,y+12,cx+100,y+90,it,.16);x.fill();
      await dr(sIc(it),cc,cx+61-19,y+51-19,38);
      // type badge
      x.font="700 20px "+F;const tw=x.measureText(it.type).width,bw=tw+62,bx=cx+cw-bw-20,by=y+16;
      rr(bx,by,bw,44,22,al(it.c,.10),al(it.c,.45));
      x.fillStyle=al(it.c,.24);x.beginPath();x.arc(bx+25,by+22,9.5,0,7);x.fill();x.fillStyle=it.c2||it.c;x.beginPath();x.arc(bx+25,by+22,5.5,0,7);x.fill();
      x.fillStyle=cc;x.fillText(it.type,bx+42,by+30);
      const x0=cx+127;
      {const nn=ft(it.n,bx-x0-14,"800",33,20);x.fillStyle=GF(x,x0,x.measureText(nn).width/GSPAN,it,"#0f172a");x.fillText(nn,x0,y+53)}
      await dr("clock",cc,x0,y+76,30);const tt=ft(it.time,cw-127-46-24,"700",25,15);x.fillStyle=GF(x,x0+46,x.measureText(tt).width/GSPAN,it,cc);x.fillText(tt,x0+46,y+99);
      {const tw2=x.measureText(tt).width,cs="· কোড "+it.code;x.font="600 20px "+F;if(x0+46+tw2+14+x.measureText(cs).width<=cx+cw-20){x.fillStyle=mu;x.fillText(cs,x0+46+tw2+14,y+99)}}
      const c2=cx+501,mw=c2-(x0+46)-14,mw2=cx+cw-24-(c2+40);
      await dr("user",mu,x0,y+120,26);x.fillStyle="#334155";x.fillText(ft(it.t,mw,"500",22,14),x0+46,y+141);
      await dr("pin",cc,c2,y+120,26);x.fillStyle=cc;x.fillText(ft("রুম: "+it.room,mw2,"700",21,14),c2+40,y+141);
      await dr("cap",mu,x0,y+160,26);x.fillStyle="#334155";x.fillText(ft(it.pr,mw,"500",22,14),x0+46,y+181);
      await dr("hour",mu,c2,y+160,26);x.fillStyle="#334155";x.font="600 21px "+F;{const dl="সময়কাল: "+it.dur;x.fillText(ft(x.measureText(dl).width<=mw2?dl:it.dur,mw2,"500",21,14),c2+40,y+181)}
      if(it.bld){await dr("bld",cc,x0,y+196,26);x.fillStyle=cc;x.fillText(ft("ভবন: "+it.bld,cx+cw-24-(x0+46),"700",22,14),x0+46,y+217)}
      if(it._snX){await crDrawSn(x,F,rr,dr,cx+20,y+h-12,cw-40,it._snL,22);crSnRing(x,cx,y,cw,hh,28)}
    }
  }
  {const SY=H-133;
   if(SITE){x.font="700 24px "+F;const tw=x.measureText(SITE).width,pw=30+30+14+tw+26+24+30,px=(W-pw)/2,pg=x.createLinearGradient(px,0,px+pw,0);pg.addColorStop(0,"#eceeff");pg.addColorStop(1,"#e3e9ff");
    rr(px,SY,pw,58,29,pg);await dr("link","#4f46e5",px+30,SY+14,30);x.font="700 24px "+F;x.fillStyle="#4338ca";x.textAlign="left";x.fillText(SITE,px+74,SY+38);await dr("chr","#4f46e5",px+pw-54,SY+17,24)}
   x.fillStyle="#7a869c";x.font="600 18px "+F;x.textAlign="center";x.fillText("Developed by Jamiul Hasan · facebook.com/jamiul2168",W/2,H-42);x.textAlign="left"}
crBorder(x,W,H,S);const blob=await new Promise(r=>cv.toBlob(r,"image/png"));if(!blob){toast("সেভ করা যায়নি");return}
  const fn=VV.fn||("class-routine-"+GROUP+"-"+VV.iso+".png");
  if(mode==="share"){await shareBlob(blob,fn,VV.shareTitle||VV.title);return}
  let dl=null;try{dl=window.claude&&await claude.use("downloads")}catch(e){}
  if(dl){
    try{await dl.save({filename:fn,data:blob});toast("ছবি সেভ হয়েছে")}catch(e){if(!e||e.code!=="declined")toast("সেভ করা যায়নি")}
  }else{
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("ছবি সেভ হয়েছে");
  }
}
const shareBlob=async(blob,fn,title)=>{
  try{const f=new File([blob],fn,{type:blob.type});
   if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:title||""});return}}
  catch(e){if(e&&e.name==="AbortError")return;
    // chobi banate deri hole browser "tap" vule jay: abar ekta tap niye share kori
    if(e&&e.name==="NotAllowedError"){const b=document.createElement("button");b.type="button";b.textContent="📤 শেয়ার করতে চাপুন";
      b.style.cssText="position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:100001;padding:14px 24px;border:0;border-radius:99px;background:#4f46e5;color:#fff;font-weight:700;font-size:16px;box-shadow:0 10px 30px rgba(0,0,0,.35)";
      b.onclick=()=>{b.remove();shareBlob(blob,fn,title)};document.body.appendChild(b);setTimeout(()=>b.remove(),15000);return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast("এই ডিভাইসে সরাসরি শেয়ার হয় না, ছবি ডাউনলোড হয়েছে")};
const b64ToBlob=(b,t)=>{const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return new Blob([u],{type:t})};
let TEACH;__d(()=>{TEACH=(window.__C&&window.__C.TEACH)||[]});
// number er pashe: call, WhatsApp, copy
const cpSvg='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/></svg>';
const phAct=(p,nm,label)=>`<div class="tcact"><a class="call" href="tel:${telN(p)}" aria-label="${eh(nm)} কে কল করুন">${ico("phone")}<span>${eh(label||p)}</span></a><a class="call wa" href="https://wa.me/${waN(p)}" target="_blank" rel="noopener noreferrer" aria-label="${eh(nm)} কে WhatsApp করুন">${ico("wa")}</a><button type="button" class="call cp" data-cp="${eh(p)}" aria-label="${eh(nm)} এর নম্বর কপি করুন">${cpSvg}</button></div>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-cp]");if(!b)return;e.preventDefault();const n=b.dataset.cp,no=()=>toast("কপি করা যায়নি");navigator.clipboard?navigator.clipboard.writeText(n).then(()=>toast("নম্বর কপি হয়েছে: "+n),no):no()});
function openTc(){
  $("tcs").textContent="গ্রুপ "+GROUP+" এর শিক্ষক";
  let L;
  const CI=TEACH.filter(x=>x.ci),cin=new Set(CI.map(x=>x.n));
  if(SHIFT==="2nd"){const seen={};L=[];Object.values(R).forEach(rows=>rows.forEach(r=>{const dc=r[0]==="25811"?"28511":r[0],nm=TN[r[1]]||r[1],k=nm+dc;if(seen[k]||cin.has(nm))return;seen[k]=1;L.push({n:nm,s:NM[dc]||dc,c:dc,p:(TEACH.find(y=>y.n===nm&&y.p)||{}).p})}))}
  else{const g=GROUP[0];L=TEACH.filter(x=>!x.ci&&(x.g==="AB"||x.g===g))}
  const row=(x,ci)=>`<div class="tcr${ci?" ci":""}"><div class="tca" style="--c:${ci?"var(--accent)":COL[x.c]||"#6366f1"};--ct:${ci?"#fff":ink(COL[x.c]||"#6366f1")}${!ci&&COL2[x.c]?`;--c2:${COL2[x.c]}`:""}">${eh(x.n[0]||"")}</div><div class="tci"><b>${eh(x.n)}${x.t?" ("+eh(x.t)+")":""}${ci?'<span class="cib">CI</span>':""}</b><small>${ci?(x.s?eh(x.s)+" · "+bn(eh(x.c)):"সিআই"):eh(x.s)+" · "+bn(eh(x.c))}</small></div>${x.p?`${phAct(x.p,x.n)}`:`<span class="nonum">নম্বর শিগগিরই</span>`}</div>`;
  $("tcb").innerHTML=(CI.length?`<div class="tsh">সিআই</div>`+CI.map(x=>row(x,1)).join("")+(L.length?`<div class="tsh">বিষয় শিক্ষক</div>`:""):"")+L.map(x=>row(x,0)).join("");
  $("tc").classList.add("show");document.body.classList.add("lock");$("tcb").scrollTop=0;
}
let STU;__d(()=>{STU=(window.__C&&window.__C.STU)||[]});
// student phone numbers: students add their own (Worker /api/phones) + numbers the admin typed in the student list
let PH={};try{PH=JSON.parse(localStorage.getItem("cr_ph")||"{}")||{}}catch(e){}
const phOf=x=>x.phone||PH[String(x.roll).trim()]||""; // admin-typed number wins over the number a student added
let stRedraw=null;
const loadPh=async()=>{try{if(!navigator.onLine||String(CR_API).includes("YOUR-WORKER"))return;const r=await fetch(CR_API+"/api/phones",{cache:"no-store"});if(!r.ok)return;const o=await r.json();if(o&&typeof o==="object"&&!Array.isArray(o)){PH=o;try{localStorage.setItem("cr_ph",JSON.stringify(o))}catch(e){}if(stRedraw&&$("st").classList.contains("show"))stRedraw()}}catch(e){}};
setTimeout(loadPh,2500);
const dg=v=>String(v==null?"":v).replace(/[০-৯]/g,d=>"০১২৩৪৫৬৭৮৯".indexOf(d)).trim();
function openSt(){const L=STU.filter(x=>x.g===GROUP);$("sts").textContent="গ্রুপ "+GROUP+" · মোট "+bn(L.length)+" জন";
 const draw=q=>{q=q.trim().toLowerCase();const rows=L.map((x,i)=>({x,i})).filter(o=>!q||String(o.x.name).toLowerCase().includes(q)||String(o.x.roll).toLowerCase().includes(q)||phOf(o.x).includes(q));
  $("stb").innerHTML=rows.length?rows.map(o=>`<div class="tcr"><span class="sn">${bn(o.i+1)}</span><div class="tci"><b>${eh(o.x.name)}</b>${phOf(o.x)?`<small>${eh(phOf(o.x))}</small>`:""}</div>${phOf(o.x)?phAct(phOf(o.x),o.x.name,"Call"):""}<span class="rl">${eh(o.x.roll)}</span></div>`).join(""):`<p class="note" style="text-align:center">${L.length?"কিছু পাওয়া যায়নি":"এই গ্রুপের তালিকা এখনো যোগ করা হয়নি"}</p>`};
 $("sq").value="";$("sq").oninput=e=>draw(e.target.value);stRedraw=()=>draw($("sq").value);draw("");loadPh();$("st").classList.add("show");document.body.classList.add("lock");$("stb").parentNode.scrollTop=0}
document.querySelectorAll(".act.soon").forEach(b=>b.onclick=()=>toast("Coming soon"));
const spFind=r=>{r=dg(r);if(!r)return null;return STU.find(x=>{const a=String(x.roll).trim();return a===r||(/^\d+$/.test(a)&&/^\d+$/.test(r)&&+a===+r)})||null};
const nmShow=()=>{const m=$("spm"),r=dg($("spr").value);if(!r){m.textContent="";m.className="spm";return}const s=spFind(r);
 if(s){m.textContent="✓ "+s.name+(phOf(s)?" · নম্বর আগেই যোগ করা আছে":"");m.className="spm "+(phOf(s)?"no":"ok")}
 else if(r.length>=5){m.textContent="এই রোল তালিকায় নেই";m.className="spm no"}else{m.textContent="";m.className="spm"}};
$("spr").addEventListener("input",nmShow);
[$("spr"),$("spn")].forEach((i,k)=>{i.maxLength=k?13:12;i.addEventListener("input",()=>{const v=i.value,c=v.replace(/[\u09e6-\u09ef]/g,d=>d.charCodeAt(0)-2534).replace(/\D/g,"");if(c!==v){i.value=c;if(i===$("spr"))nmShow()}})});
const spOpen=(n,p)=>{$("spon").textContent=n;$("spop").textContent=p;$("spo").classList.add("show");document.body.classList.add("lock")};
const spClose=()=>{$("spo").classList.remove("show");document.body.classList.remove("lock")};
$("spoc").onclick=spClose;$("spo").onclick=e=>{if(e.target.id==="spo")spClose()};$("spol").onclick=()=>{spClose();$("sto").click()};
$("spb").onclick=async()=>{const roll=dg($("spr").value),ph=dg($("spn").value).replace(/[\s\-()]/g,""),m=$("spm"),b=$("spb");
 const set=(t,ok)=>{m.textContent=t;m.className="spm "+(ok?"ok":"no")};
 if(!roll){set("আপনার রোল নম্বর লিখুন");return}
 if(!STU.some(x=>String(x.roll).trim()===roll)){set("এই রোল তালিকায় নেই, রোল আবার দেখুন");return}
 if(!/^(\+?88)?01[3-9]\d{8}$/.test(ph)){set("সঠিক মোবাইল নম্বর দিন (যেমন: 01XXXXXXXXX)");return}
 const sx=spFind(roll);if(sx&&phOf(sx)){set("এই রোলের নম্বর আগেই যোগ করা আছে। বদলাতে হলে অ্যাডমিনের সাথে যোগাযোগ করুন।");return}
 const num=ph.replace(/^\+?88/,"");b.disabled=true;
 let hs=0;try{const r=await fetch(CR_API+"/api/phones",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({roll,phone:num})}),o=await r.json().catch(()=>({}));
  hs=r.status;if(!r.ok||!o.ok)throw new Error(o.error||"");
  PH[roll]=num;try{localStorage.setItem("cr_ph",JSON.stringify(PH))}catch(e){}
  $("spn").value="";set("");$("spr").value="";nmShow();if(stRedraw)stRedraw();spOpen(sx?sx.name:"",num)}
 catch(e){set(hs===404||/^Not found$/i.test(e.message)?"সার্ভারে নম্বর সংরক্ষণ এখনো চালু হয়নি। অ্যাডমিনকে জানান।":hs===403?"এই ওয়েবসাইট থেকে নম্বর যোগ করার অনুমতি নেই। অ্যাডমিনকে জানান।":e.message&&!/fetch|JSON|Unexpected|Failed/i.test(e.message)?e.message:"যোগ করা যায়নি, ইন্টারনেট দেখে আবার চেষ্টা করুন")}
 b.disabled=false};
$("ctl").onclick=()=>$("sto").click();
const closeSt=()=>{$("st").classList.remove("show");document.body.classList.remove("lock")};
$("sto").onclick=openSt;$("stx").onclick=closeSt;$("stc").onclick=closeSt;$("st").onclick=e=>{if(e.target.id==="st")closeSt()};
const closeTc=()=>{$("tc").classList.remove("show");document.body.classList.remove("lock")};
$("tco").onclick=openTc;$("tcx").onclick=closeTc;$("tcc").onclick=closeTc;
$("tc").onclick=e=>{if(e.target.id==="tc")closeTc()};
let GL;__d(()=>{GL=(window.__C&&window.__C.GL)||[]});
const esc=u=>eh(u==null?"":u);
function openGl(){
  $("glb").innerHTML=GL.map(x=>`<div class="gl ${x.g&&gM(x.g,GROUP)?"cur":""}"><b>${eh(x.n)}</b><small>${eh(x.s)}</small><div class="glb"><a class="lk wa" href="${esc(su(x.wa)||"#")}" target="_blank" rel="noopener noreferrer"><svg class="i b"><use href="#i-wa"/></svg>WhatsApp</a>${su(x.ms)?`<a class="lk ms" href="${esc(su(x.ms))}" target="_blank" rel="noopener noreferrer"><svg class="i b"><use href="#i-msgr"/></svg>Messenger</a>`:`<span class="lk off">Messenger<small>শিগগিরই আসছে</small></span>`}</div></div>`).join("");
  $("gl").classList.add("show");document.body.classList.add("lock");$("glb").scrollTop=0;
}
const closeGl=()=>{$("gl").classList.remove("show");document.body.classList.remove("lock")};
$("glo").onclick=openGl;$("glx").onclick=closeGl;$("glc").onclick=closeGl;
$("gl").onclick=e=>{if(e.target.id==="gl")closeGl()};
const NOIMG="এই গ্রুপের রুটিন ছবি এখনো যোগ করা হয়নি";
const RIMG=g=>{const S=(window.__C&&window.__C.S)||{};return String(S["img"+g]||"").trim()};
function openIv(){const src=su(RIMG(GROUP));if(!src){toast(NOIMG);return}$("ivo").href=src;const im=$("ivi");im.src=src;$("ivt").textContent="মূল ক্লাস রুটিন · গ্রুপ "+GROUP;$("ivsub").textContent=instLine();$("ivb").classList.remove("z");$("iv").classList.add("show");document.body.classList.add("lock")}
const closeIv=()=>{$("iv").classList.remove("show");document.body.classList.remove("lock")};
async function dlRoutine(mode){
  const ru=RIMG(GROUP);let blob;
  if(!ru){toast(NOIMG);return}
  try{const r=await fetch(ru);if(!r.ok)throw 0;blob=await r.blob()}catch(e){window.open(ru,"_blank","noopener");return}
  try{blob=await crFrame(blob)||blob}catch(e){}
  const fn=(instLine().split(" · ").slice(1).join("-").replace(/\s+/g,"-")||"Class")+"-"+GROUP+"-Class-Routine.jpg";
  if(mode==="share"){await shareBlob(blob,fn,"ক্লাস রুটিন · গ্রুপ "+GROUP);return}
  let dl=null;try{dl=window.claude&&await claude.use("downloads")}catch(e){}
  if(dl){try{await dl.save({filename:fn,data:blob});toast("ডাউনলোড হয়েছে")}catch(e){if(!e||e.code!=="declined")toast("ডাউনলোড করা যায়নি")}}
  else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("ডাউনলোড হয়েছে")}
}
$("ivx").onclick=closeIv;$("ivc").onclick=closeIv;$("ivd").onclick=e=>crLoad(e.currentTarget,dlRoutine());$("ivs").onclick=e=>crLoad(e.currentTarget,dlRoutine("share"));
$("sv").onclick=e=>crLoad(e.currentTarget,ETAB?exSave():saveImg());$("wkd").onclick=e=>crLoad(e.currentTarget,openWk());$("wvd").onclick=e=>crLoad(e.currentTarget,wkSave());$("wvsh").onclick=e=>crLoad(e.currentTarget,wkSave("share"));$("wvx").onclick=$("wvc").onclick=wkClose;$("wv").onclick=e=>{if(e.target.id==="wv")wkClose()};document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("wv").classList.contains("show"))wkClose()});$("shd").onclick=e=>crLoad(e.currentTarget,ETAB?exSave("share"):saveImg("share"));
$("iv").onclick=e=>{if(e.target.id==="iv")closeIv()};

let GUIDES;__d(()=>{GUIDES=(window.__C&&window.__C.GUIDES)||{}});
function setGuide(){const g=GUIDES[GROUP],gd=document.querySelector(".guide");if(gd)gd.style.display=g?"":"none";if(!g)return;$("gname").textContent=g.n+" ("+g.t+")";$("gnum").textContent=g.p;$("gcall").href="tel:"+telN(g.p);const w=$("gwa"),c=$("gcp");if(w&&c){w.href="https://wa.me/"+waN(g.p);c.dataset.cp=g.p;c.innerHTML=cpSvg;w.style.display=c.style.display=g.p?"":"none"}}
const pickGroup=(g,q)=>{GROUP=g;setShift();R=RT[GROUP];if(!userPicked)$("d").value=iso(autoDate());$("dpt").textContent=crDeptLbl(window.__C&&window.__C.S&&window.__C.S.deptLabel)+" "+deptTxt();setNt();document.querySelectorAll(".g").forEach(x=>x.classList.toggle("on",x.dataset.g===g));$("gch").textContent=GRL+" "+GROUP;setGuide();week();if($("ov").classList.contains("show"))show();if(!q)toast("গ্রুপ "+GROUP+" নির্বাচিত")};
document.querySelectorAll(".g").forEach(b=>b.onclick=()=>pickGroup(b.dataset.g));
setGuide();$("gch").textContent=GRL+" "+GROUP;

// গ্রুপ পপআপ: আর নিজে থেকে আসে না; ডিফল্ট গ্রুপ ব্রাউজারে সেভ থাকে (cr_defgrp)
{const DK="cr_defgrp",SK="cr_gpshown",GS=["A1","B1","A2","B2"],po=$("gpov"),pg=$("gpg"),pd=$("gpd"),pn=$("gpn"),df=$("gdf");
 const rd=()=>{try{const v=localStorage.getItem(DK);return GS.includes(v)?v:null}catch(e){return null}};
 const wr=v=>{try{v?localStorage.setItem(DK,v):localStorage.removeItem(DK)}catch(e){}};
 const shn=g=>{const S=(window.__C&&window.__C.SHIFTS)||{},x=S[GSH[g]];return(x&&x.name)||(GSH[g]==="2nd"?"২য় শিফট":"১ম শিফট")};
 const sync=()=>{const d=rd();
  if(df){const on=d===GROUP;df.classList.toggle("on",on);df.setAttribute("aria-checked",on?"true":"false");const t=df.querySelector(".gdt");if(t)t.innerHTML=on?"<b>"+GROUP+" সেকশন ডিফল্ট আছে</b><small>বন্ধ করতে সুইচটি চাপুন</small>":"<b>"+GROUP+" সেকশন ডিফল্ট করুন</b><small>চালু করলে অ্যাপ খুললেই এই সেকশন আগে থেকে দেখাবে</small>";df.title=d?"ডিফল্ট সেকশন: "+d:"ডিফল্ট সেকশন সেট করা নেই"}
  document.querySelectorAll(".g .gsw2").forEach(x=>{const g=x.closest(".g").dataset.g,on=d===g;x.classList.toggle("on",on);x.setAttribute("aria-checked",on?"true":"false");x.title=on?"ডিফল্ট বন্ধ করুন":"ডিফল্ট করুন"});
  pg.innerHTML=GS.map(g=>`<button type="button" class="gpo${g===GROUP?" on":""}" data-g="${g}">${g===d?"<i>ডিফল্ট</i>":""}<b>${g}</b><small>${shn(g)}</small></button>`).join("");
  {const on=d===GROUP;pd.classList.toggle("on",on);pd.setAttribute("aria-checked",on?"true":"false");const b=pd.querySelector("b"),m=pd.querySelector("small");if(b)b.textContent=on?GROUP+" ডিফল্ট আছে":GROUP+" ডিফল্ট করুন";if(m)m.textContent=on?"বন্ধ করতে সুইচটি চাপুন":"চালু করলে অ্যাপ খুললেই এই গ্রুপ আগে থেকে দেখাবে"}
  pn.textContent=d?"ডিফল্ট গ্রুপ: "+d+" · প্রতিবার এটি আগে থেকে বাছাই থাকবে":"ডিফল্ট সেট করা নেই"};
 const toggle=()=>{if(rd()===GROUP){wr(null);toast("ডিফল্ট সেকশন বন্ধ করা হয়েছে")}else{wr(GROUP);toast(GROUP+" ডিফল্ট সেকশন হিসেবে সেভ হয়েছে")}sync()};
 const open=()=>{sync();po.classList.add("show");document.body.classList.add("lock")};
 const close=()=>{po.classList.remove("show");if(!$("ov").classList.contains("show"))document.body.classList.remove("lock")};
 pg.onclick=e=>{const b=e.target.closest(".gpo");if(!b)return;pickGroup(b.dataset.g,true);sync()};
 document.querySelectorAll(".grp").forEach(w=>w.addEventListener("click",e=>{if(!e.target.closest(".gsw2"))return;e.stopPropagation();e.preventDefault();const b=e.target.closest(".g");if(b&&b.dataset.g!==GROUP)pickGroup(b.dataset.g,true);toggle()},true));
 pd.onclick=toggle;if(df)df.onclick=toggle;$("gpc").onclick=close;$("gpx").onclick=close;po.onclick=e=>{if(e.target===po)close()};
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&po.classList.contains("show"))close()});
 document.querySelectorAll(".g").forEach(b=>b.addEventListener("click",sync));
 const init=n=>{try{const d=rd();if(d&&d!==GROUP)pickGroup(d,true);sync()
   /* group popup no longer opens by itself on page load */
  }catch(e){if(n<30)setTimeout(()=>init(n+1),150)}};
 setTimeout(()=>init(0),0)}

/* View Routine button er tarikh (Bangladesh time) */
const vrDate=()=>{const d=new Date(),f=(o:Intl.DateTimeFormatOptions)=>d.toLocaleDateString("en-US",{timeZone:"Asia/Dhaka",...o});
 $("vrm").textContent=f({month:"short"}).toUpperCase();$("vrd").textContent=f({day:"numeric"});$("vrw").textContent=f({weekday:"short"})};
vrDate();setInterval(vrDate,60000);document.addEventListener("visibilitychange",vrDate);

$("go").onclick=()=>{$("d").value=iso(autoDate());show()};$("x").onclick=hide;$("c").onclick=hide;
$("ov").onclick=e=>{if(e.target.id==="ov")hide()};
const anim=(el,c)=>{el.classList.remove("swl","swr");void el.offsetWidth;el.classList.add(c)};
const shiftWk=n=>{wkOff+=n/7;week();anim($("wk"),n>0?"swl":"swr")};
const shiftDay=n=>{if(ETAB)return;userPicked=true;const d=cur();d.setDate(d.getDate()+n);$("d").value=iso(d);show();anim($("b"),n>0?"swl":"swr")};
function swipe(el,onL,onR){let x0=0,y0=0;
  el.addEventListener("touchstart",e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY},{passive:true});
  el.addEventListener("touchend",e=>{const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){dx<0?onL():onR()}},{passive:true})}
$("wp").onclick=()=>shiftWk(-7);$("wnx").onclick=()=>shiftWk(7);
swipe(document.querySelector(".wkr"),()=>shiftWk(7),()=>shiftWk(-7));
swipe(document.querySelector("#ov .modal"),()=>shiftDay(1),()=>shiftDay(-1));
swipe(document.querySelector("#wv .modal"),()=>shiftWv(1),()=>shiftWv(-1));
document.addEventListener("keydown",e=>{if(!$("wv").classList.contains("show"))return;if(e.key==="ArrowRight")shiftWv(1);if(e.key==="ArrowLeft")shiftWv(-1)});
document.addEventListener("keydown",e=>{if(!$("ov").classList.contains("show"))return;if(e.key==="ArrowRight")shiftDay(1);if(e.key==="ArrowLeft")shiftDay(-1)});
$("d").onchange=()=>{userPicked=true;show()};
week();
const setNt=()=>{const d=($("d")&&$("d").value)?cur():today,q=pFor(GROUP,d),r=tchFor(GROUP,iso(d));$("nt").textContent=({"১ম শিফট":"1st Shift","২য় শিফট":"2nd Shift"}[SHIFTS[SHIFT].name]||SHIFTS[SHIFT].name)+" · Time: "+rngE(q[0][0],q[6][1])+(r?" · "+(r.r||"সাময়িক সময়সূচি"):"");};setNt();
setInterval(()=>{if($("ov").classList.contains("show")&&!ETAB)show()},60000);
let SITE;__d(()=>{SITE=(((window.__C&&window.__C.S&&window.__C.S.site)||(/^https?:/.test(location.protocol)?location.origin+location.pathname.replace(/index\.html$/,""):""))+"").trim().replace(/^https?:\/\//,"").replace(/\/$/,"")});
let NT;__d(()=>{NT=(window.__C&&window.__C.NOTICES)||[]});const fu=(id,d)=>CR_API+"/api/file/"+encodeURIComponent(String(id))+(d?"?dl=1":""),h2=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lfail=(box,id,k,title,retry)=>{const u=fu(id),card=()=>{box.innerHTML=`<div class="fa" style="margin:10px 0;grid-auto-columns:1fr"><a class="fbt fv" href="${u}" target="_blank" rel="noopener">${ico("file")}নতুন ট্যাবে খুলুন</a></div>`};
 if(k==="img"){box.innerHTML=`<img class="nimg" alt="${h2(title)}">`;const im=box.firstChild;im.onerror=card;im.src=u;return}
 card()};
const dfm=s=>{if(!s)return"";const [y,m,d]=s.split("-").map(Number);return bn(d)+" "+MON[m-1]+" "+bn(y)};
/* ===== পরীক্ষার রুটিন (Exam routine): tab in "View Routine", picture save, full routine PDF ===== */
let EXAMS;__d(()=>{EXAMS=(window.__C&&window.__C.EX)||[]});
let ETAB=false;
const exList=()=>EXAMS.filter(x=>x&&x.d&&(!x.g||gM(x.g,GROUP))).slice().sort((a,b)=>(a.d+(a.s||"")).localeCompare(b.d+(b.s||"")));
/* exam period: exams no more than 7 days apart form one period; during it there are no classes */
function exIn(d){try{const L=exList();if(!L.length)return null;const k=iso(d),D=[...new Set(L.map(x=>x.d))].sort(),G=[];
 for(const x of D){const g=G[G.length-1];if(g&&(exDt(x)-exDt(g.t))/864e5<=7)g.t=x;else G.push({f:x,t:x})}
 const g=G.find(g=>k>=g.f&&k<=g.t);if(!g)return null;return{f:g.f,t:g.t,day:L.filter(x=>x.d===k),next:L.find(x=>x.d>k&&x.d<=g.t)||null,all:L.filter(x=>x.d>=g.f&&x.d<=g.t)}}catch(e){return null}}
const exDt=k=>{const[y,m,d]=String(k).split("-").map(Number);return new Date(y,m-1,d)};
const exWhen=k=>{const n=Math.round((exDt(k)-today)/864e5);return n<0?{t:"শেষ হয়েছে",c:"past"}:n===0?{t:"আজ",c:"now"}:n===1?{t:"আগামীকাল",c:"soon"}:{t:bn(n)+" দিন বাকি",c:n<=3?"soon":""}};
const exTime=x=>{const a=mm(x.s),b=mm(x.e);if(isFinite(a)&&isFinite(b)&&b>a)return rng(a,b);if(isFinite(a)){const f=f12(a);return f.l+" "+f.t+" থেকে"}return""};
const exName=x=>NM[x.c]||x.c||x.ti||"পরীক্ষা";
const exRoom=x=>x.rm?(isNaN(x.rm)?x.rm:bn(x.rm)):"";
const exDay=x=>{const d=exDt(x.d);return DAYS[d.getDay()]+", "+bn(d.getDate())+" "+MON[d.getMonth()]};
const exWk=x=>DAYS[exDt(x.d).getDay()];
const exCard=x=>{const dc=x.c==="25811"?"28511":x.c,c=COL[x.c]||COL[dc]||"#6366f1",c2=COL2[x.c]||COL2[dc]||"",w=exWhen(x.d),t=exTime(x),rm=exRoom(x),nm=NM[x.c]||NM[dc]||x.c||x.ti||"পরীক্ষা",sic=crSic(nm,false);
 const st=`--c:${c};--ct:${ink(c)};--cx:${fit(c)}${c2?`;--c2:${c2};--cx2:${fit(c2)}`:""}`;
 const art=(()=>{const q=((window.__C&&window.__C.ARTN)||{})[nm];return q?`<img class="crwm" alt="" loading="lazy" referrerpolicy="no-referrer" src="https://api.iconify.design/${q.replace(":","/")}.svg?color=${encodeURIComponent(fit(c))}" onload="this.previousElementSibling.style.display='none'" onerror="this.remove()">`:""})();
 return `<div class="item exit${w.c==="past"?" past":""}" style="${st}"><svg class="crwm" aria-hidden="true"><use href="#s-${sic}"/></svg>${art}<span class="exdb"><b>${bn(exDt(x.d).getDate())}</b><small>${MON[exDt(x.d).getMonth()]}</small></span><div class="ihd"><div class="top"><span class="code">${h2(nm)}</span><span class="bdg"><span class="tag exwt ${w.c}"><i class="bd1"></i>${w.t}</span></span></div><div class="time">${ico("cal")} <span class="gt">${exWk(x)}</span>${x.c?`<span class="cd">· কোড ${bn(h2(dc))}</span>`:""}</div></div><div class="meta2">${t?`<span class="du">${ico("clock")} ${t}</span>`:""}${rm?`<span class="rm">${ico("pin")} কক্ষ: ${h2(rm)}</span>`:""}${x.ti&&x.c?`<span class="bd">${ico("cap")} ${h2(x.ti)}</span>`:""}${x.n?`<span class="bd">${ico("edit")} ${h2(x.n)}</span>`:""}</div></div>`};
function exHtml(){const L=exList();
 if(!L.length)return `<div class="empty"><div class="big">${ico("edit")}</div><b>এখনো পরীক্ষার রুটিন নেই</b><p>পরীক্ষার তথ্য যোগ হলে এখানে দেখা যাবে।</p></div>`;
 const up=L.filter(x=>exWhen(x.d).c!=="past"),pa=L.filter(x=>exWhen(x.d).c==="past");
 return `<p class="count">মোট ${bn(L.length)}টি পরীক্ষা`+(up.length?` · বাকি ${bn(up.length)}টি`:" · সব পরীক্ষা শেষ")+`</p>`
  +up.map(exCard).join("")+(pa.length?`<div class="exdh">শেষ হওয়া পরীক্ষা</div>`+pa.map(exCard).join(""):"")}
const exBanner=E=>{const w=exWhen(E[0].d),lab=w.c==="now"?"আজ পরীক্ষা আছে":w.t==="আগামীকাল"?"আগামীকাল পরীক্ষা আছে":"এই দিনে পরীক্ষা আছে";
 return `<button type="button" class="exbn" data-extab="1"><span class="exbi">${ico("edit")}</span><span class="exbt"><b>${lab}</b><small>${E.map(x=>h2(exName(x)+(exTime(x)?" · "+exTime(x):""))).join("<br>")}</small></span><span class="exbg">দেখুন ${ico("chr")}</span></button>`};
function exSync(){
 const L=exList(),has=L.length>0,tb=$("rtabs"),fr=$("fullrow"),sw=document.querySelector("#ov .swh");
 if(!tb)return;
 if(!has)ETAB=false;
 tb.hidden=true;fr.hidden=!ETAB;
 if(sw)sw.style.display=ETAB?"none":"";
 if(ETAB){
  $("t").textContent="পরীক্ষার রুটিন";
  $("s").innerHTML=ico("cal")+" "+GROUP+" · "+fdt(L[0].d)+(L[L.length-1].d!==L[0].d?" – "+fdt(L[L.length-1].d):"");
  $("b").innerHTML=exHtml();$("sv").style.display=$("shd").style.display="";
  return}
 const dt=cur(),P=exIn(dt);
 if(!P)return;
 /* exam period: nothing from the class routine, only exams */
 const E=P.day,w=exWhen(iso(dt)),past=w.c==="past",dd=Math.round((dt-today)/864e5);
 VIEW.items=[];VIEW.msg="পরীক্ষা চলছে — কোনো ক্লাস নেই";
 $("t").textContent=E.length?(dd===0?"আজ পরীক্ষার দিন":dd===1?"আগামীকাল পরীক্ষার দিন":past?"এই দিন পরীক্ষা ছিল":"পরীক্ষার দিন"):"পরীক্ষার সময়";
 const head=E.length
  ?`<div class="exday"><div class="exdi">${ico("edit")}</div><h3>${past?"পরীক্ষা হয়েছিল":"পরীক্ষা আছে"}</h3><p>${past?"পরীক্ষার সময় কোনো ক্লাস ছিল না।":"পরীক্ষার সময় কোনো ক্লাস হবে না। ভালোভাবে প্রস্তুতি নিন!"}</p></div>`
  :`<div class="exday"><div class="exdi">${ico("book")}</div><h3>${dd===0?"আজ":"এই দিন"} পরীক্ষা নেই</h3><p>পরীক্ষা চলছে (${sd(P.f,P.t)}), তাই কোনো ক্লাস ${past?"ছিল না":"হবে না"}।${P.next?" পরের পরীক্ষার প্রস্তুতি নিন!":""}</p></div>`;
 const nx=!E.length&&P.next?`<div class="exdh">পরের পরীক্ষা</div>`+exCard(P.next):"";
 $("b").innerHTML=head+E.map(exCard).join("")+nx+`<button type="button" class="exall" data-extab="1">${ico("cal")} পুরো পরীক্ষার রুটিন দেখুন</button>`;
 $("sv").style.display=$("shd").style.display="none";
}
$("rtabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;const t=b.dataset.t==="e";if(t===ETAB)return;ETAB=t;show();$("b").scrollTop=0};
$("b").addEventListener("click",e=>{if(e.target.closest("[data-extab]")){ETAB=true;show();$("b").scrollTop=0}});
/* exam routine picture (same look as the other saved pictures) */
async function exBuild(){
 try{for(const w of[500,600,700,800]){await document.fonts.load(w+' 20px "ShurjoWeb"','০১২৩৪৫৬৭৮৯');await document.fonts.load(w+' 20px "Redaction"','Aa0')}}catch(e){}
 const A=exList();if(!A.length){toast("এই গ্রুপের পরীক্ষার রুটিন নেই");return null}
 const L=A.filter(e=>exWhen(e.d).c!=="past").concat(A.filter(e=>exWhen(e.d).c==="past"));
 const F='"Redaction","ShurjoWeb",sans-serif',W=952,pad=44,HH=328,GAP=18,FT=133,cx=pad,cw=W-pad*2,DX=122;
 const mx=document.createElement("canvas").getContext("2d");
 const wrap=(t,w,font,max)=>{mx.font=font;const o=[];let l="";for(const ch of String(t).split(" ")){const n=l?l+" "+ch:ch;if(mx.measureText(n).width>w&&l){o.push(l);l=ch}else l=n}o.push(l);if(o.length>max){o.length=max;let t2=o[max-1];while(t2.length>1&&mx.measureText(t2+"…").width>w)t2=t2.slice(0,-1);o[max-1]=t2+"…"}return o};
 const exR=e=>(exTime(e)||e.rm?1:0)+(e.ti&&e.c?1:0);
 L.forEach(e=>{e.nl=e.n?wrap(e.n,cw-28-24-34-DX,"600 21px "+F,2):[];e.h=132+38*exR(e)+(e.nl.length?e.nl.length*28+8:0)});
 const Y0=HH+66,H=Y0+L.reduce((a,x)=>a+x.h+GAP,0)-GAP+44+FT;
 const S=crScale(W,H);
 const cv=document.createElement("canvas");cv.width=Math.round(W*S);cv.height=Math.round(H*S);
 const x=cv.getContext("2d");x.scale(S,S);
 const rr=(a,b,w,h,r,fill,stroke)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(fill){const gl=(fill==="#fff"||fill==="#ffffff")&&w>200&&h>60;x.fillStyle=gl?crGlass(x,a,b,w,h):fill;x.fill();if(gl){x.shadowColor="transparent";crGlow(x,a,b,w,h,r);stroke="rgba(255,255,255,.95)"}}if(stroke){x.strokeStyle=stroke;x.lineWidth=1.5;x.stroke()}};
 const ft=(t,w,wt,sz,mn)=>{t=String(t);let s=sz;x.font=wt+" "+s+"px "+F;while(s>mn&&x.measureText(t).width>w){s--;x.font=wt+" "+s+"px "+F}if(x.measureText(t).width>w){while(t.length>1&&x.measureText(t+"…").width>w)t=t.slice(0,-1);t+="…"}return t};
 x.textBaseline="alphabetic";x.textAlign="left";
 x.fillStyle="#f6f8fd";x.fillRect(0,0,W,H);crWater(x,W,H);
 x.fillStyle="rgba(199,210,254,.30)";x.beginPath();x.arc(10,H-50,175,0,7);x.fill();
 x.fillStyle="rgba(251,207,232,.24)";x.beginPath();x.arc(W+20,H-70,150,0,7);x.fill();
 /* header card */
 const HX=22,HY=18,HW=W-44,HT=HH-HY;
 x.save();x.shadowColor="rgba(15,23,42,.10)";x.shadowBlur=30;x.shadowOffsetY=10;rr(HX,HY,HW,HT,40,"#ffffff");x.restore();
 x.save();x.beginPath();x.roundRect(HX,HY,HW,HT,40);x.clip();
 {const lg=x.createLinearGradient(650,HY,W,210);lg.addColorStop(0,"rgba(214,218,255,.95)");lg.addColorStop(1,"rgba(232,224,255,.75)");x.fillStyle=lg;x.beginPath();x.ellipse(W-100,62,250,150,0,0,7);x.fill();x.fillStyle="rgba(125,211,252,.40)";x.beginPath();x.ellipse(W-60,HH+8,95,50,0,0,7);x.fill()}
 x.restore();
 x.save();x.beginPath();x.roundRect(HX,HY,HW,HT,40);x.strokeStyle="#edf0f8";x.lineWidth=2;x.stroke();x.restore();
 {const Lg=await getLogo(),a=57,b=37,s=80;
  if(Lg){x.save();x.beginPath();x.roundRect(a,b,s,s,16);x.clip();x.fillStyle="#fff";x.fillRect(a,b,s,s);const iw=Lg.i.naturalWidth,ih=Lg.i.naturalHeight,k=Math.min(s/iw,s/ih);x.drawImage(Lg.i,a+(s-iw*k)/2,b+(s-ih*k)/2,iw*k,ih*k);x.restore()}
  else rr(a,b,s,s,16,"#eef0ff","#dfe3ff")}
 {const inst=(_S&&_S.institute)||"",city=(_S&&_S.city)||(/^(govt|government)\b/i.test(inst)?"":inst.split(" ")[0]);
  x.fillStyle="#0f172a";x.fillText(ft(inst,W-164-300,"700",23,14),164,city?70:86);
  if(city){x.fillStyle="#64748b";x.fillText(ft(city,300,"500",20,13),164,97)}}
 {const t1=ft("পরীক্ষার রুটিন",660,"800",45,28);x.fillStyle=HG(x,57,660*GSPAN)||"#0f172a";x.fillText(t1,57,176)}
 {const a=A[0].d,b=A[A.length-1].d;x.font="600 27px "+F;x.fillStyle="#475569";x.fillText(fdt(a)+(b!==a?" – "+fdt(b):""),57,227)}
 {const bx=W-54-166,by=52,bg=x.createLinearGradient(bx,by,bx+166,by+125);bg.addColorStop(0,"#eef0ff");bg.addColorStop(1,"#e2e0ff");
  x.save();x.shadowColor="rgba(99,102,241,.14)";x.shadowBlur=18;x.shadowOffsetY=6;rr(bx,by,166,125,30,bg);x.restore();rr(bx,by,166,125,30,null,"#cdd2fb");
  x.textAlign="center";x.fillStyle="#64748b";x.font="700 23px "+F;x.fillText(GRL,bx+83,by+40);
  x.fillStyle="#3b37c4";x.font="800 "+(String(GROUP).length>2?50:74)+"px "+F;x.fillText(String(GROUP),bx+83,by+108);x.textAlign="left"}
 {let px=52;for(const t of[deptTxt(),(_S&&_S.semester)||"",GSH[GROUP]==="2nd"?"2nd Shift":"1st Shift"].filter(Boolean)){x.font="600 22px "+F;const w=x.measureText(t).width+42;rr(px,251,w,51,25.5,"#eceeff","#dfe3ff");x.fillStyle="#4f46e5";x.fillText(t,px+21,284);px+=w+13}}
 const up=L.filter(e=>exWhen(e.d).c!=="past").length;
 x.fillStyle="#475569";x.font="700 26px "+F;x.fillText("মোট "+bn(L.length)+"টি পরীক্ষা"+(up&&up!==L.length?" · বাকি "+bn(up)+"টি":""),pad,HH+38);
 /* exam cards */
 let y=Y0;
 const IC={},ic=(n,c)=>{const k=n+c;if(IC[k])return IC[k];const el=document.getElementById("i-"+n);return IC[k]=new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+((el&&el.getAttribute("viewBox"))||"0 0 24 24")+'" width="96" height="96" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(el?el.innerHTML.replace(/currentColor/g,c):"")+"</svg>")})};
 const dr=async(n,c,a,b,s)=>{const im=await ic(n,c);if(im)x.drawImage(im,a,b,s,s)};
 const al=(h,a)=>{const c=_rgb(h);return c?"rgba("+c[0]+","+c[1]+","+c[2]+","+a+")":h};
 for(const e of L){
  const dc=e.c==="25811"?"28511":e.c,c=COL[e.c]||COL[dc]||"#6366f1",c2=COL2[e.c]||COL2[dc]||"",nm=NM[e.c]||NM[dc]||exName(e),it={n:nm,c,c2,prac:false},cc=fit(c),mu="#64748b",w=exWhen(e.d),h=e.h,past=w.c==="past",tx=cx+28+DX,iw=cw-28-24-DX;
  x.save();if(past)x.globalAlpha=.6;
  x.save();x.shadowColor="rgba(15,23,42,.09)";x.shadowBlur=22;x.shadowOffsetY=7;rr(cx,y,cw,h,28,"#ffffff");x.restore();rr(cx,y,cw,h,28,null,"#e9edf6");
  x.save();x.beginPath();x.roundRect(cx,y,cw,h,28);x.clip();const ag=x.createLinearGradient(0,y,0,y+h);ag.addColorStop(0,c);ag.addColorStop(1,c2?c2:al(c,.55));x.fillStyle=ag;x.fillRect(cx,y,5,h);x.restore();
  try{await crWm(x,it,cx,y,cw,h,28)}catch(err){}
  x.beginPath();x.arc(cx+52+DX,y+50,25,0,7);x.fillStyle=GLX(x,cx+27+DX,y+25,cx+77+DX,y+75,it,.16);x.fill();await dr(crSic(nm,false),cc,cx+52+DX-14,y+50-14,28);
  {const dd=exDt(e.d),bx0=cx+16,by0=y+16,bw0=DX-4,bh0=h-32,dg=x.createLinearGradient(bx0,by0,bx0+bw0,by0+bh0);dg.addColorStop(0,al(c,.16));dg.addColorStop(1,al(c2||c,.07));
   rr(bx0,by0,bw0,bh0,22,dg,al(c,.38));x.textAlign="center";const mid=bx0+bw0/2,top=by0+(bh0-92)/2;
   x.font="800 62px "+F;x.fillStyle=GF(x,mid-30,60/GSPAN,it,cc);x.fillText(bn(dd.getDate()),mid,top+54);
   const ms=ft(MON[dd.getMonth()],bw0-16,"700",23,13);x.fillStyle=cc;x.fillText(ms,mid,top+90);x.textAlign="left"}
  /* when badge (same shape as the type badge on class cards) */
  const sp=w.c==="now"||w.c==="soon"||w.c==="past",pc=w.c==="now"?"#dc2626":w.c==="soon"?"#b45309":w.c==="past"?"#64748b":c,pd=sp?pc:(c2||c),pt=sp?pc:cc;
  x.font="700 18px "+F;const bt=w.t,tw=x.measureText(bt).width+46,bx=cx+cw-tw-18,by=y+18;
  rr(bx,by,tw,38,19,al(pc,.10),al(pc,.45));x.fillStyle=al(pc,.24);x.beginPath();x.arc(bx+21,by+19,8.5,0,7);x.fill();x.fillStyle=pd;x.beginPath();x.arc(bx+21,by+19,5,0,7);x.fill();
  x.fillStyle=pt;x.fillText(bt,bx+37,by+26);
  /* subject name (gradient when the subject has a second colour) */
  {const t1=ft(nm,bx-14-(cx+88+DX),"800",26,15);x.fillStyle=GF(x,cx+88+DX,x.measureText(t1).width/GSPAN,it,"#0f172a");x.fillText(t1,cx+88+DX,y+46)}
  /* date + code */
  const T0=y+86;
  await dr("cal",cc,tx,T0,26);
  {const dt=ft(exWk(e),iw-36-(e.c?170:0),"700",25,14);x.fillStyle=GF(x,tx+36,x.measureText(dt).width/GSPAN,it,cc);x.fillText(dt,tx+36,T0+22);
   if(e.c){const tw2=x.measureText(dt).width,cs="· কোড "+bn(dc);x.font="600 18px "+F;if(36+tw2+12+x.measureText(cs).width<=iw){x.fillStyle=mu;x.fillText(cs,tx+36+tw2+12,T0+22)}}}
  let ry=y+128;const c2x=tx+Math.floor(iw*.46),tW=c2x-tx-34-8,tW2=tx+iw-c2x-34,tm=exTime(e),rm=exRoom(e);
  if(tm||rm){
   if(tm){await dr("clock",mu,tx,ry,24);x.fillStyle="#334155";x.fillText(ft(tm,rm?tW:iw-34,"600",20,13),tx+34,ry+21)}
   if(rm){const rx=tm?c2x:tx,rw2=tm?tW2:iw-34;await dr("pin",cc,rx,ry,24);x.fillStyle=cc;x.fillText(ft("কক্ষ: "+rm,rw2,"700",20,13),rx+34,ry+21)}
   ry+=38}
  if(e.ti&&e.c){await dr("cap",mu,tx,ry,24);x.fillStyle="#334155";x.fillText(ft(e.ti,iw-34,"500",20,13),tx+34,ry+21);ry+=38}
  if(e.nl.length){x.fillStyle="#64748b";x.font="600 21px "+F;e.nl.forEach((l,i)=>x.fillText(l,tx,ry+14+i*28))}
  x.restore();y+=h+GAP}
 {const SY=H-FT;
  if(SITE){x.font="700 24px "+F;const tw=x.measureText(SITE).width,pw=tw+60,px=(W-pw)/2;rr(px,SY,pw,58,29,"#eceeff");x.fillStyle="#4338ca";x.textAlign="center";x.fillText(SITE,W/2,SY+38)}
  x.fillStyle="#7a869c";x.font="600 18px "+F;x.textAlign="center";x.fillText("Developed by Jamiul Hasan · facebook.com/jamiul2168",W/2,H-42);x.textAlign="left"}
 crBorder(x,W,H,S);
 const blob=await new Promise(r=>cv.toBlob(r,"image/png"));if(!blob){toast("সেভ করা যায়নি");return null}
 return{blob,fn:"exam-routine-"+GROUP+".png"}}
const exDown=async(blob,fn,msg)=>{let dl=null;try{dl=window.claude&&await claude.use("downloads")}catch(e){}
 if(dl){try{await dl.save({filename:fn,data:blob});toast(msg)}catch(e){if(!e||e.code!=="declined")toast("সেভ করা যায়নি")}}
 else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast(msg)}};
async function exSave(mode){const r=await exBuild();if(!r)return;if(mode==="share"){await shareBlob(r.blob,r.fn,"পরীক্ষার রুটিন · গ্রুপ "+GROUP);return}await exDown(r.blob,r.fn,"ছবি সেভ হয়েছে")}
/* full routine = main class routine + exam routine in ONE pdf file */
const exPdf=pg=>{const E=new TextEncoder(),ch=[],off=[];let n=0;
 const w=d=>{const u=typeof d==="string"?E.encode(d):d;ch.push(u);n+=u.length};
 const ob=(i,f)=>{off[i]=n;w(i+" 0 obj\n");f();w("\nendobj\n")};
 const N=pg.length,T=3+N*3;
 w("%PDF-1.4\n");
 ob(1,()=>w("<< /Type /Catalog /Pages 2 0 R >>"));
 ob(2,()=>w("<< /Type /Pages /Count "+N+" /Kids ["+pg.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"] >>"));
 pg.forEach((p,i)=>{const a=3+i*3,pw=595,ph=Math.round(p.h*pw/p.w*100)/100,cs="q "+pw+" 0 0 "+ph+" 0 0 cm /Im0 Do Q";
  ob(a,()=>w("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+pw+" "+ph+"] /Resources << /XObject << /Im0 "+(a+2)+" 0 R >> >> /Contents "+(a+1)+" 0 R >>"));
  ob(a+1,()=>w("<< /Length "+cs.length+" >>\nstream\n"+cs+"\nendstream"));
  ob(a+2,()=>{w("<< /Type /XObject /Subtype /Image /Width "+p.w+" /Height "+p.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+p.d.length+" >>\nstream\n");w(p.d);w("\nendstream")})});
 const xr=n;w("xref\n0 "+T+"\n0000000000 65535 f \n");
 for(let i=1;i<T;i++)w(String(off[i]).padStart(10,"0")+" 00000 n \n");
 w("trailer\n<< /Size "+T+" /Root 1 0 R >>\nstartxref\n"+xr+"\n%%EOF");
 return new Blob(ch,{type:"application/pdf"})};
async function exFull(){
 if(!exList().length){toast("এই গ্রুপের পরীক্ষার রুটিন নেই");return}
 const jp=async b=>{const bm=await createImageBitmap(b),c=document.createElement("canvas");c.width=bm.width;c.height=bm.height;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0);const j=await new Promise(r=>c.toBlob(r,"image/jpeg",.92));return{w:c.width,h:c.height,d:new Uint8Array(await j.arrayBuffer())}};
 const pg=[];let cls=null;const ru=RIMG(GROUP);
 if(ru){try{const r=await fetch(ru);if(r.ok){let b=await r.blob();try{b=await crFrame(b)||b}catch(e){}cls=await jp(b)}}catch(e){}}
 if(!cls){try{const r=await weekBuild(0);if(r&&r.blob)cls=await jp(r.blob)}catch(e){}}
 if(cls)pg.push(cls);
 try{const eb=await exBuild();if(!eb)return;pg.push(await jp(eb.blob))}catch(e){toast("ডাউনলোড করা যায়নি");return}
 await exDown(exPdf(pg),"Full-Routine-"+GROUP+".pdf","পুরো রুটিন ডাউনলোড হয়েছে")}
$("fulb").onclick=e=>crLoad(e.currentTarget,exFull());
{const ec=()=>{const e=$("exc");if(!e)return;const L=exList(),up=L.filter(x=>exWhen(x.d).c!=="past");e.textContent=!L.length?"এখনো দেওয়া হয়নি":up.length?"বাকি "+bn(up.length)+"টি পরীক্ষা · পরের: "+exName(up[0])+" ("+exWhen(up[0].d).t+")":"সব পরীক্ষা শেষ";const h=$("exo");if(h)h.hidden=!L.length};
 __d(()=>{try{ec()}catch(e){}});document.querySelectorAll(".g").forEach(b=>b.addEventListener("click",()=>{try{ec()}catch(e){}}));
 $("exo").onclick=()=>{let n=0;try{n=exList().length}catch(e){}if(!n){toast("এই গ্রুপের পরীক্ষার রুটিন এখনো দেওয়া হয়নি");return}ETAB=true;$("d").value=iso(autoDate());show()}}

{const sk="cr_hit",KV="cr_views",fmtV=n=>n<1e3?String(n):n<1e6?(Math.floor(n/100)/10).toString().replace(/\.0$/,"")+"k":(Math.floor(n/1e5)/10).toString().replace(/\.0$/,"")+"M",showV=t=>{const e=$("vw");if(!e||typeof t!=="number")return;e.innerHTML=ico("eye")+" "+fmtV(t)+(t===1?" view":" views");e.title=t.toLocaleString("en-US")+(t===1?" view":" views");e.style.display=""};
 // প্রতি ডিভাইসে দিনে একবার গোনা হবে (বাংলাদেশ সময়, UTC+6)
 const TD=new Date(Date.now()+216e5).toISOString().slice(0,10);
 let first=true;try{first=localStorage.getItem("cr_seen")!==TD}catch(e){try{first=sessionStorage.getItem(sk)!==TD}catch(e2){}}
 try{const c=+localStorage.getItem(KV);if(c>0)showV(c)}catch(e){} // show the last known count at once, even offline
 const hit=async n=>{try{const r=await fetch(CR_API+"/api/hit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(first?{}:{peek:1}),cache:"no-store"});const j=await r.json();if(typeof j.total!=="number")throw 0;first=false;try{sessionStorage.setItem(sk,TD)}catch(e){}try{localStorage.setItem("cr_seen",TD);localStorage.setItem(KV,j.total)}catch(e){}showV(j.total)}catch(e){if(n<3)setTimeout(()=>hit(n+1),2000*n)}};
 hit(1)}
{const TKM={go:"go",wkd:"wk",cvo:"cv",flo:"fl",mro:"mr",hwo:"hw",glo:"gl",tco:"tc",nto:"nt",sto:"st",fbo:"fb",gcall:"gd"};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,a");if(!b||!TKM[b.id])return;try{fetch(CR_API+"/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({k:TKM[b.id]}),keepalive:true}).catch(()=>{})}catch(x){}},true)}
// মতামত (ফিডব্যাক): রোল স্টুডেন্ট তালিকার সঙ্গে মিললে তবেই পাঠানো যায়
{const nz=s=>String(s).replace(/[০-৯]/g,d=>"০১২৩৪৫৬৭৮৯".indexOf(d)).trim(),fo=$("fbov"),fr=$("fbr"),fm=$("fbm"),fn=$("fbn"),fs=$("fbs");let fg=GROUP;
 const chips=()=>$("fbg").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.g===fg));
 const upd=()=>{const r=nz(fr.value),ok=r?STU.find(x=>x.g===fg&&String(x.roll).trim()===r):null;fn.className="fbn "+(r?(ok?"ok":"no"):"");fn.textContent=r?(ok?"✓ "+ok.name:"এই গ্রুপে এই রোল পাওয়া যায়নি"):"";fs.disabled=!(ok&&fm.value.trim().length>=3);$("fbcnt").textContent=fm.value.length+"/1000";return ok};
 $("fbg").innerHTML=["A1","B1","A2","B2"].map(g=>`<button type="button" data-g="${g}">${g}</button>`).join("");
 $("fbg").onclick=e=>{const b=e.target.closest("button");if(!b)return;fg=b.dataset.g;chips();upd()};
 fr.oninput=fm.oninput=upd;
 let fv="f";const ago2=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?"এইমাত্র":m<60?bn(m)+" মিনিট আগে":m<1440?bn(Math.floor(m/60))+" ঘণ্টা আগে":bn(Math.floor(m/1440))+" দিন আগে"};
 let LL=[];const fdt2=t=>{const d=new Date(t);return bn(d.getDate())+" "+MON[d.getMonth()]+" "+bn(d.getFullYear())+", "+bn(String(d.getHours()).padStart(2,"0"))+":"+bn(String(d.getMinutes()).padStart(2,"0"))};
 const drawL=()=>{$("fbl").innerHTML=LL.length?LL.map((x,i)=>`<div class="fbi" data-i="${i}" role="button" tabindex="0"><div class="fav">${ico("user")}</div><div class="fbc2"><div class="fbh"><b>রোল ${bn(eh(x.roll))}</b><span class="fgp">${eh(x.g)}</span><small>${ago2(x.at)}</small></div><p>${eh(x.msg)}</p></div></div>`).join(""):'<p class="fbe">এখনো কেউ মতামত দেয়নি। প্রথম মতামতটা আপনিই দিন!</p>'};
 const showD=i=>{const x=LL[i];if(!x)return;$("fbl").innerHTML=`<button type="button" class="fbb">${ico("chl")} সব মতামত</button><div class="fbd"><div class="fbh"><b>রোল ${bn(eh(x.roll))}</b><span class="fgp">${eh(x.g)}</span></div><small>${fdt2(x.at)}</small><div class="fmsg">${eh(x.msg)}</div></div>`;$("fbl").closest(".body").scrollTop=0};
 $("fbl").onclick=e=>{if(e.target.closest(".fbb")){drawL();return}const c=e.target.closest(".fbi");if(c)showD(+c.dataset.i)};
 $("fbl").onkeydown=e=>{if(e.key==="Enter"){const c=e.target.closest(".fbi");if(c)showD(+c.dataset.i)}};
 const loadL=async()=>{const bx=$("fbl");bx.innerHTML='<p class="fbe">লোড হচ্ছে…</p>';try{const L=await(await fetch(CR_API+"/api/feedback/list",{cache:"no-store"})).json();if(!Array.isArray(L))throw 0;if(fv!=="l")return;LL=L;drawL()}catch(e){bx.innerHTML='<p class="fbe">লোড করা যায়নি, আবার চেষ্টা করুন।</p>'}};
 const view=t=>{fv=t;fo.querySelector(".fbf").style.display=t==="f"?"":"none";$("fbl").hidden=t!=="l";$("fbty").hidden=t!=="t";fs.style.display=t==="f"?"":"none";$("fbt").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.t===(t==="l"?"l":"f")));if(t==="l")loadL()};
 $("fbt").onclick=e=>{const b=e.target.closest("button");if(b)view(b.dataset.t)};
 const vv=window.visualViewport,fit=()=>{if(!vv||!fo.classList.contains("show"))return;fo.style.height=vv.height+"px";fo.style.top=vv.offsetTop+"px";fo.style.bottom="auto"};
 if(vv){vv.addEventListener("resize",fit);vv.addEventListener("scroll",fit)}
 [fr,fm].forEach(x=>x.addEventListener("focus",()=>setTimeout(()=>{try{const bd=x.closest(".body");if(bd){const a=x.getBoundingClientRect(),b=bd.getBoundingClientRect();bd.scrollBy({top:a.top-b.top-(b.height-a.height)/2,behavior:"smooth"})}}catch(e){}},350)));
 const close=()=>{fo.classList.remove("show");fo.style.height=fo.style.top=fo.style.bottom="";document.body.classList.remove("lock")};
 $("fbo").onclick=()=>{fg=GROUP;chips();view("f");upd();fo.classList.add("show");document.body.classList.add("lock");fit()};
 $("fbx").onclick=$("fbc").onclick=close;fo.onclick=e=>{if(e.target===fo)close()};
 fs.onclick=async()=>{const who=upd();if(!who)return;fs.disabled=true;try{const r=await fetch(CR_API+"/api/feedback",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({g:fg,roll:nz(fr.value),msg:fm.value.trim()})}),j=await r.json();if(!r.ok||!j.ok)throw new Error(j.error||"");fm.value="";fr.value="";$("fbtn").textContent=who.name+" · "+fg+" · রোল "+bn(String(who.roll).trim());view("t");$("fbty").closest(".body").scrollTop=0}catch(e){toast(e.message&&!/fetch|JSON|Unexpected/i.test(e.message)?e.message:"পাঠানো যায়নি, আবার চেষ্টা করুন")}upd()}}
{const nm=NT.filter(n=>!n.code).length;$("ncnt").textContent=nm?nm+(nm>1?" notices":" notice"):"No notices"}
const PDFIN=navigator.pdfViewerEnabled===true&&!/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),BL=new Map(),safe=x=>String(x).replace(/[^\w.\- ]/g,"_"),kind=n=>!n.file?"text":/^image/.test(n.mime||"")?"img":"pdf",KL={text:"নোটিশ",img:"ছবি",pdf:"PDF"};
const AC=x=>x&&(x.acc==="v"||x.acc==="d")?x.acc:"";
const fkindOf=x=>{const m=String(x&&x.mime||"").toLowerCase(),n=String(x&&x.fname||"").toLowerCase();return /^image\/(jpeg|png|webp|gif|svg\+xml|avif|bmp)$/.test(m)?"img":m==="application/pdf"?"pdf":(m==="text/html"||/\.html?$/.test(n))?"html":/^video\//.test(m)?"video":/^audio\//.test(m)?"audio":(m==="text/plain"||m==="application/json")?"text":""};
const dOnly=(x,box)=>{box.innerHTML=`<div style="text-align:center;padding:26px 16px;margin:10px 0;border-radius:12px;background:var(--soft);color:var(--muted)"><div style="color:var(--accent)">${ico("file")}</div><b style="display:block;color:inherit;margin:8px 0 4px;word-break:break-word">${h2(x.fname||x.title||"ফাইল")}</b><small>এই ফাইলটি শুধু ডাউনলোড করা যাবে।</small></div><div class="nb" style="grid-template-columns:1fr"><a class="dl" href="${fu(x.file,1)}" download="${h2(safe(x.fname||x.title||"file"))}">${ico("dl")}ডাউনলোড</a></div>`};
const LOAD=async(n,prog)=>{if(BL.has(n.file))return BL.get(n.file);const id=n.file,inf=await fetch(CR_API+"/api/file/"+id+"?info=1").then(r=>{if(!r.ok)throw 0;return r.json()}),N=inf.parts,P=new Array(N||0);let got=0,nx=0;
 if(inf.r2){const url=CR_API+"/api/file/"+id;let o;
  if(1){const r=await fetch(url);if(!r.ok)throw 0;const tot=+inf.size||+r.headers.get("Content-Length")||0,rd=r.body&&r.body.getReader?r.body.getReader():null,ch=[];
   if(rd){let ld=0;for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);ld+=value.length;prog&&tot&&prog(Math.min(.99,ld/tot))}}else ch.push(new Uint8Array(await r.arrayBuffer()));
   o={u:URL.createObjectURL(new Blob(ch,{type:inf.mime})),name:inf.name||"file"}}
  else o={u:url,d:url+"?dl=1",name:inf.name||"file",size:inf.size};
  BL.set(id,o);prog&&prog(1);return o}
 const one=async()=>{while(nx<N){const k=nx++;for(let t=1;;t++)try{const r=await fetch(CR_API+"/api/file/"+id+"?part="+k);if(!r.ok)throw 0;P[k]=await r.text();break}catch(x){if(t>=3)throw x;await new Promise(z=>setTimeout(z,700*t))}got++;prog&&prog(got/N)}};
 await Promise.all([one(),one(),one()]);const bl=await fetch("data:"+inf.mime+";base64,"+P.join("")).then(r=>r.blob()),o={u:URL.createObjectURL(bl),name:inf.name||"file"};BL.set(id,o);return o};
function zoom(u){const z=document.createElement("div");z.className="lbx";z.innerHTML=`<button aria-label="বন্ধ করুন">${ico("x")}</button><img src="${u}" alt="">`;z.onclick=()=>z.remove();z.querySelector("img").onclick=e=>e.stopPropagation();document.body.appendChild(z)}
function showList(){const b=$("ntbody");delete b.dataset.cur;b.innerHTML=NT.some(n=>!n.code)?`<div class="nl">${NT.map((n,i)=>{if(n.code)return"";const k=kind(n);return `<button class="ni" data-i="${i}"><span class="nk ${k}">${ico(k==="img"?"img":k==="pdf"?"file":"bell")}</span><span class="nt2"><b>${h2(n.title)}</b><small>${dfm(n.date)}${n.date?" · ":""}${KL[k]}</small>${n.text?`<em>${h2(n.text)}</em>`:""}</span>${ico("chr")}</button>`}).join("")}</div>`:`<div class="empty"><div class="big">${ico("bell")}</div><b>এখনো কোনো নোটিশ নেই</b></div>`;b.scrollTop=0}
function showNt(i){const n=NT[i],k=kind(n),b=$("ntbody");b.dataset.cur=i;
 b.innerHTML=`<button class="nbk" id="nbk">${ico("chl")}সব নোটিশ</button><div class="nd"><b>${h2(n.title)}</b><small>${dfm(n.date)}</small>${n.text?`<p>${h2(n.text)}</p>`:""}<div id="nmed">${k==="text"?"":`<div class="nld"><i id="nbar"></i><span id="npc">লোড হচ্ছে… ০%</span></div>`}</div></div>`;b.scrollTop=0;$("nbk").onclick=showList;if(k==="text")return;if(AC(n)==="d"){dOnly(n,$("nmed"));return}
 const live=()=>b.dataset.cur==i;
 LOAD(n,p=>{if(!live())return;const r=Math.round(p*100);$("nbar").style.width=r+"%";$("npc").textContent="লোড হচ্ছে… "+bn(r)+"%"}).then(f=>{if(!live())return;const m=$("nmed");
  m.innerHTML=(k==="img"?`<img class="nimg" src="${h2(f.u)}" alt="${h2(n.title)}">`:(PDFIN?`<iframe src="${h2(f.u)}" title="${h2(n.title)}"></iframe>`:`<div style="text-align:center;padding:26px 16px;margin:10px 0;border-radius:12px;background:var(--soft);color:var(--muted)"><div style="color:var(--accent)">${ico("file")}</div><b style="display:block;color:inherit;margin:8px 0 4px;word-break:break-word">${h2(f.name)}</b><small>PDF ফাইল। এই ডিভাইসে সরাসরি দেখানো যায় না, নিচের বাটনে খুলুন বা ডাউনলোড করুন।</small></div>`))+`<div class="nb"${AC(n)==="v"?' style="grid-template-columns:1fr"':""}>${k==="img"?`<a href="#" id="nzm">${ico("img")}বড় করে দেখুন</a>`:`<a href="${f.u}" target="_blank" rel="noopener">${ico("file")}নতুন ট্যাবে খুলুন</a>`}${AC(n)==="v"?"":`<a class="dl" href="${f.d||f.u}" download="${h2(safe(f.name))}">${ico("dl")}ডাউনলোড</a>`}</div>`;
  if(k==="img"){m.querySelector(".nimg").onclick=$("nzm").onclick=e=>{e.preventDefault();zoom(f.u)}}}).catch(()=>{if(!live())return;lfail($("nmed"),n.file,k,n.title,()=>showNt(i))})}
function openNt(){showList();$("ntov").classList.add("show");document.body.classList.add("lock")}
$("ntbody").onclick=e=>{const x=e.target.closest(".ni");if(x)showNt(+x.dataset.i)};
let closeNt=()=>{$("ntov").classList.remove("show");document.body.classList.remove("lock")};
window.__openNt=i=>{openNt();showNt(i)};
/* ক্লাস কার্ডের নোটিশ ব্যানারে চাপ দিলে পুরো নোটিশ খুলবে */
/* হোমের সাবজেক্ট নোটিশ কার্ডে চাপ দিলে: ওই সাবজেক্টের যে দিনের ক্লাস আছে সেই দিনের ক্লাস রুটিন খোলে (নোটিশের তারিখসীমার ভেতরে, আজ/আগামী ক্লাস থেকে খোঁজে); রুটিনের লাল কার্ডে শুধু নোটিশের লেখা দেখায়, আর কিছু খোলে না। ক্লাসের দিন না পেলে ডিফল্ট দিনের রুটিন খোলে */
const nsDay=i=>{try{const n=NT[i];if(!n||!n.code)return null;const c=String(n.code).trim();
 if(/^\d{4}-\d{2}-\d{2}$/.test(n.hlTo||"")){const[y,m,dd]=n.hlTo.split("-").map(Number);return new Date(y,m-1,dd)} /* "Show until date" = জমা/পরীক্ষার দিন: সরাসরি ওই তারিখের রুটিন খোলে */
 let d=autoDate();if(/^\d{4}-\d{2}-\d{2}$/.test(n.hlFrom||"")){const[y,m,dd]=n.hlFrom.split("-").map(Number),f=new Date(y,m-1,dd);if(f>d)d=f}
 for(let k=0;k<60;k++,d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)){if(n.hlTo&&iso(d)>n.hlTo)break;if(d<START||hol(d))continue;const L=R[d.getDay()];
  if(L&&L.some(it=>{const x=String(it[0]);return x===c||(x==="25811"?"28511":x)===c}))return d}}catch(e){}return null};
document.addEventListener("click",e=>{const b=e.target.closest(".snb[data-ni]");if(!b)return;const i=+b.dataset.ni;if(!NT[i])return;
 if(b.classList.contains("nsl-s")){const d=nsDay(i)||autoDate();e.preventDefault();e.stopPropagation();try{ETAB=false}catch(x){}
  userPicked=true;$("d").value=iso(d);
  try{const t0=new Date(today.getFullYear(),today.getMonth(),today.getDate()),w0=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-t0.getDay()),w1=new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay());wkOff=Math.round((w1-w0)/6048e5);week()}catch(x){}
  show();
  const goCard=()=>{try{const code=String(NT[i].code||"").trim(),nm=String((NM&&(NM[code]||NM[code==="25811"?"28511":code]))||code);const L=[...document.querySelectorAll("#b .item.imp, .item.imp")];const el=L.find(x=>{const c=x.querySelector(".code");return c&&c.textContent.trim()===nm})||L[0];if(!el)return;el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.remove("nsfl");void el.offsetWidth;el.classList.add("nsfl");setTimeout(()=>el.classList.remove("nsfl"),1800)}catch(x){}};
  requestAnimationFrame(()=>setTimeout(goCard,60));return}
 e.preventDefault();e.stopPropagation();showNt(i);const o=$("ntov");o.style.zIndex="40";o.classList.add("show");document.body.classList.add("lock")},true);
{const cn=closeNt;closeNt=()=>{cn();$("ntov").style.zIndex="";if($("ov").classList.contains("show")||$("wv").classList.contains("show"))document.body.classList.add("lock")}}
$("nto").onclick=openNt;$("ntx2").onclick=closeNt;$("ntc2").onclick=closeNt;$("ntov").onclick=e=>{if(e.target.id==="ntov")closeNt()};
/* বিষয়ভিত্তিক নোটিশ: হোম পেজে অটো স্লাইড (প্রতি ৪ সেকেন্ডে), ছুঁলে/হোভার করলে থামে, চাপ দিলে পুরো নোটিশ খোলে */
{const sec=$("nslsec"),tr=$("nslt"),dt=$("nsld");let tm=null,cur=0,n0=0,hold=false,lastKey="";
const stp=()=>tr.children.length>1?(tr.children[1].offsetLeft-tr.children[0].offsetLeft):(tr.clientWidth+10);
const idx=()=>tr.clientWidth?Math.round(tr.scrollLeft/(stp()||1)):0;
const go=i=>{const w=stp();try{tr.scrollTo({left:i*w,behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}catch(e){tr.scrollLeft=i*w}};
const mark=i=>{cur=i;[...dt.children].forEach((d,k)=>d.classList.toggle("on",k===i))};
const stop=()=>{if(tm){clearInterval(tm);tm=null}};
const start=()=>{stop();if(n0<2||document.hidden)return;tm=setInterval(()=>{if(hold||!document.body||document.body.classList.contains("lock"))return;go((cur+1)%n0)},4000)};
const build=()=>{try{
 const k=iso(today),L=(window.__C&&window.__C.NOTICES)||[],o=[];
 L.forEach((n,i)=>{if(!n||!n.code)return;
  const gs=String(n.hg||"").split(",").map(s=>s.trim()).filter(Boolean);if(gs.length&&!gs.some(x=>x===GROUP||(SNG[x]||[]).includes(GROUP)))return;
  if(n.hlFrom&&k<n.hlFrom)return;if(n.hlTo&&k>n.hlTo)return;
  const c=String(n.code).trim(),nm=(NM&&(NM[c]||NM[c==="25811"?"28511":c]))||c;
  o.push({i,nm:String(nm),t:String(n.hlTxt||n.title||"").trim()||"গুরুত্বপূর্ণ নোটিশ",d:n.hlTo?dfm(n.hlTo):(n.date?dfm(n.date):"")})}); /* কার্ডে দেখানো তারিখ = Show until date (শেষ তারিখ), না থাকলে নোটিশের Date */
 const key=JSON.stringify(o.map(x=>[x.i,x.t,x.d]));if(key===lastKey)return;lastKey=key;
 n0=o.length;sec.hidden=!n0;if(!n0){stop();tr.innerHTML="";dt.innerHTML="";return}
 tr.innerHTML=o.map(x=>`<button class="nsl-s snb" type="button" data-ni="${x.i}"><span class="sni">${ico("bell")}</span><span class="snt"><b>${h2(x.nm)}</b><span>${h2(x.t)}</span>${x.d?`<small>${h2(x.d)}</small>`:""}</span><span class="snr">${ico("chr")}</span></button>`).join("");
 dt.innerHTML=o.length>1?o.map((_,j)=>`<i${j?"":' class="on"'}></i>`).join(""):"";
 tr.scrollLeft=0;cur=0;start()}catch(e){}};
tr.addEventListener("scroll",()=>{const i=idx();if(i!==cur&&i>=0&&i<n0)mark(i)},{passive:true});
["touchstart","pointerdown","mouseenter","focusin"].forEach(ev=>tr.addEventListener(ev,()=>{hold=true},{passive:true}));
["touchend","touchcancel","pointerup","mouseleave","focusout"].forEach(ev=>tr.addEventListener(ev,()=>{setTimeout(()=>{hold=false},2500)},{passive:true}));
dt.addEventListener("click",e=>{const i=[...dt.children].indexOf(e.target);if(i>=0)go(i)});
document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
window.addEventListener("resize",()=>go(cur));
document.querySelectorAll(".g").forEach(b=>b.addEventListener("click",()=>setTimeout(build,0)));
__d(build)}
/* urgent notice popup: once a day / every page load (set per notice in admin), with deadline, close button and optional auto-close */
{const D2=/^\d{4}-\d{2}-\d{2}$/,T2=/^\d{2}:\d{2}$/,pad=n=>String(n).padStart(2,"0");
 const at=(d,t,end)=>{if(!D2.test(d||""))return null;const x=new Date(d+"T"+(T2.test(t||"")?t+":00":end?"23:59:59":"00:00:00"));return isNaN(x)?null:x};
 const day=()=>{const n=new Date();return n.getFullYear()+"-"+pad(n.getMonth()+1)+"-"+pad(n.getDate())};
 const hsh=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h.toString(36)};
 const key=n=>"cr_pop:"+hsh([n.title,n.text,n.date,n.pop,n.popFrom,n.popFromT,n.popTo,n.popToT,n.dl,n.dlT].join("|"));
 const lg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},ls=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 const tbn=d=>{let h=d.getHours();const m=d.getMinutes(),p=h<4?"রাত":h<12?"সকাল":h<15?"দুপুর":h<18?"বিকাল":h<20?"সন্ধ্যা":"রাত";h=h%12||12;return p+" "+bn(h)+":"+bn(pad(m))};
 const left=ms=>{const m=Math.ceil(ms/6e4),dy=Math.floor(m/1440),h=Math.floor(m%1440/60),mi=m%60;return dy?bn(dy)+" দিন"+(h?" "+bn(h)+" ঘণ্টা":""):h?bn(h)+" ঘণ্টা"+(mi?" "+bn(mi)+" মিনিট":""):bn(Math.max(1,mi))+" মিনিট"};
 const SVG={bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 004 0"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
 const css=document.createElement("style");css.textContent=`.upv{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,14,40,.5);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:upvf .2s ease;font-family:"Redaction","ShurjoWeb",system-ui,sans-serif}
.upv .upc{position:relative;width:100%;max-width:392px;max-height:90vh;max-height:90dvh;overflow:hidden;display:flex;flex-direction:column;background:var(--card,#fff);color:var(--text,#0f172a);border:1px solid var(--line,#e5e9f2);border-radius:26px;box-shadow:0 30px 80px rgba(10,14,40,.35),0 2px 6px rgba(10,14,40,.08);animation:upvp .3s cubic-bezier(.2,.8,.2,1)}
.upv .upg{height:4px;flex:none;background:transparent}.upv .upg i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ef4444,#f97316);transform-origin:left;animation:upvg linear forwards}
.upv .uph{flex:none;position:relative;display:flex;align-items:center;gap:13px;padding:18px 16px 16px 18px;background:linear-gradient(180deg,transparent 55%,var(--card,#fff) 100%),radial-gradient(circle 170px at 100% 0,rgba(249,115,22,.20),transparent 70%),radial-gradient(circle 150px at 0 100%,rgba(239,68,68,.12),transparent 70%)}
.upv .upi{flex:none;width:50px;height:50px;border-radius:17px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#ef4444,#f97316);box-shadow:0 10px 22px rgba(239,68,68,.35)}
.upv .upi svg{width:25px;height:25px;transform-origin:50% 8%;animation:upvr 1.6s ease-in-out .35s 2}
.upv .uphd{flex:1;min-width:0}
.upv .upk{display:inline-flex;align-items:center;gap:7px;padding:4px 11px;border-radius:99px;background:#fee2e2;color:#b91c1c;font-size:12.5px;font-weight:700;letter-spacing:.02em}
.upv .upk:before{content:"";width:7px;height:7px;border-radius:50%;background:#ef4444;animation:upvd 1.4s ease-in-out infinite}
.upv .upd{margin-top:6px;font-size:12.5px;color:var(--muted,#64748b)}
.upv .upx{flex:none;align-self:flex-start;width:36px;height:36px;border-radius:50%;border:1px solid var(--line,#e5e9f2);background:var(--card,#fff);color:var(--accent,#4f46e5);cursor:pointer;display:grid;place-items:center;box-shadow:0 1px 2px rgba(15,23,42,.06)}
.upv .upx svg{width:17px;height:17px}
.upv .upb{padding:4px 18px 6px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.upv h2{margin:0;font-size:21px;line-height:1.3;font-weight:700;word-break:break-word}
.upv .upt{margin:10px 0 0;font-size:15px;line-height:1.7;color:var(--text,#0f172a);opacity:.88;white-space:pre-wrap;word-break:break-word}
.upv .upl{margin:16px 0 4px;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412}
.upv .upl.hot{background:#fff1f2;border-color:#fecdd3;color:#9f1239}
.upv .upl.late{background:var(--soft,#eef0ff);border-color:var(--line,#e5e9f2);color:var(--muted,#64748b)}
.upv .upli{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:rgba(255,255,255,.75);color:inherit}.upv .upli svg{width:21px;height:21px}
.upv .upl small{display:block;font-size:12px;opacity:.85}.upv .upl b{display:block;font-size:15.5px;line-height:1.35;margin:1px 0 2px}
.upv .upl em{display:inline-block;font-style:normal;font-size:12.5px;font-weight:700;padding:2px 10px;border-radius:99px;background:rgba(255,255,255,.8)}
.upv .upa{flex:none;display:flex;gap:10px;padding:12px 18px calc(16px + env(safe-area-inset-bottom,0px))}
.upv .upa button{flex:1;min-height:48px;padding:11px 10px;border-radius:15px;border:1px solid var(--line,#e5e9f2);background:var(--card,#fff);color:var(--accent,#4f46e5);font:inherit;font-size:15px;font-weight:600;cursor:pointer;box-shadow:0 1px 2px rgba(15,23,42,.06);transition:transform .15s}
.upv .upa button:active,.upv .upx:active{transform:scale(.96)}
.upv .upc:focus{outline:none}.upv button:focus:not(:focus-visible){outline:none}
.upv .upa button.p{border:0;color:#fff;background:linear-gradient(135deg,var(--accent,#4f46e5),var(--accent2,#06b6d4));box-shadow:0 8px 20px rgba(79,70,229,.28)}
.upv .upm{flex:none;padding:0 18px 14px;margin-top:-4px;font-size:12px;color:var(--muted,#64748b);text-align:center}
@keyframes upvf{from{opacity:0}to{opacity:1}}@keyframes upvp{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}@keyframes upvg{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes upvr{0%,100%{transform:rotate(0)}15%{transform:rotate(16deg)}30%{transform:rotate(-14deg)}45%{transform:rotate(10deg)}60%{transform:rotate(-8deg)}75%{transform:rotate(0)}}
@keyframes upvd{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
@media (prefers-reduced-motion:reduce){.upv,.upv .upc,.upv .upi svg,.upv .upk:before{animation:none}}`;
 document.head.appendChild(css);
 let busy=false;const SEEN=new Set();
 const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 const pick=()=>{const now=new Date();for(let i=0;i<NT.length;i++){const n=NT[i];if(!n||n.code||n.pop!=="yes"||!String(n.title||"").trim())continue;
   const st=at(n.popFrom,n.popFromT,0);if(st&&now<st)continue;
   const dl=at(n.dl,n.dlT,1),en=at(n.popTo,n.popToT,1)||dl;if(en&&now>en)continue;
   const f=n.popFreq||"day",k=key(n);if(f==="always"){if(SEEN.has(k))continue}else if(lg(k)===day())continue;return i}return -1};
 const show=i=>{const n=NT[i],now=new Date();busy=true;SEEN.add(key(n));ls(key(n),day());
  let sec=+n.pauto>0?Math.min(600,+n.pauto):0,tm=null,iv=null;
  const ov=E("div","upv"),c=E("div","upc"),hd=E("div","uph"),b=E("div","upb"),ac=E("div","upa");
  ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","জরুরি নোটিশ");
  if(sec){const g=E("div","upg"),bar=E("i");bar.style.animationDuration=sec+"s";g.appendChild(bar);c.appendChild(g)}
  const ib=E("div","upi");ib.innerHTML=SVG.bell;hd.appendChild(ib);
  const hh=E("div","uphd");hh.appendChild(E("span","upk","জরুরি নোটিশ"));if(n.date)hh.appendChild(E("div","upd",dfm(n.date)));hd.appendChild(hh);
  const x=E("button","upx");x.type="button";x.innerHTML=SVG.x;x.setAttribute("aria-label","বন্ধ করুন");hd.appendChild(x);c.appendChild(hd);
  b.appendChild(E("h2","",n.title));if(n.text)b.appendChild(E("p","upt",n.text));
  const dl=at(n.dl,n.dlT,1);
  if(dl){const late=dl<now,hot=!late&&dl-now<864e5,box=E("div","upl"+(late?" late":hot?" hot":"")),ic=E("div","upli"),tx=E("div"),hasT=T2.test(n.dlT||"");
   ic.innerHTML=SVG.cal;box.appendChild(ic);
   tx.appendChild(E("small","","শেষ তারিখ"));tx.appendChild(E("b","",dfm(n.dl)+(hasT?" · "+tbn(dl):"")));
   tx.appendChild(E("em","",late?"সময় শেষ হয়ে গেছে":n.dl===day()?"আজই শেষ দিন! আর "+left(dl-now)+" বাকি":"আর "+left(dl-now)+" বাকি"));
   box.appendChild(tx);b.appendChild(box)}
  c.appendChild(b);
  const close=()=>{clearTimeout(tm);clearInterval(iv);document.removeEventListener("keydown",kd);ov.remove();busy=false;setTimeout(tick,400)};
  const kd=e=>{if(e.key==="Escape")close()};
  if(n.file){const d=E("button","p","বিস্তারিত দেখুন");d.type="button";d.onclick=()=>{close();try{openNt();showNt(i)}catch(e){}};ac.appendChild(d)}
  const cl=E("button","","বন্ধ করুন");cl.type="button";ac.appendChild(cl);c.appendChild(ac);
  if(sec){const m=E("div","upm"),upd=()=>{m.textContent=bn(sec)+" সেকেন্ডে নিজে থেকে বন্ধ হবে"};upd();c.appendChild(m);
   let r=sec;iv=setInterval(()=>{r--;sec=r;upd()},1000);tm=setTimeout(close,sec*1000)}
  x.onclick=cl.onclick=close;ov.onclick=e=>{if(e.target===ov)close()};document.addEventListener("keydown",kd);
  ov.appendChild(c);document.body.appendChild(ov);c.tabIndex=-1;try{c.focus({preventScroll:true})}catch(e){}};
 const tick=()=>{if(busy)return;const i=pick();if(i<0)return;
  if(document.visibilityState!=="visible"||document.querySelector("#mtov,.overlay.show,.lbx")){setTimeout(tick,4000);return}show(i)};
 setTimeout(tick,1200);setInterval(tick,6e4);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")setTimeout(tick,300)});
 window.__crPopTest=i=>show(i);window.__crPop=()=>setTimeout(tick,300);
 // "every time" popups also come back whenever the student taps Sync
 {const sb=document.getElementById("syb");if(sb)sb.addEventListener("click",()=>{SEEN.clear();setTimeout(tick,1200);setTimeout(tick,4000)},true)}}

/* downloads: files grouped by category */
{let FL;__d(()=>{FL=(window.__C&&window.__C.FILES)||[]});const fk=m=>/^image/.test(m||"")?["img","ছবি"]:/pdf/.test(m||"")?["pdf","PDF"]:/zip/.test(m||"")?["zip","ZIP"]:/word/.test(m||"")?["doc","Word"]:/sheet|excel/.test(m||"")?["xls","Excel"]:/presentation|powerpoint/.test(m||"")?["ppt","PowerPoint"]:/html/.test(m||"")?["file","HTML"]:/^video/.test(m||"")?["file","ভিডিও"]:/^audio/.test(m||"")?["file","অডিও"]:/^text|json/.test(m||"")?["file","টেক্সট"]:["file","ফাইল"];
 const canView=x=>fkindOf(x)!=="",pu=v=>/^https:\/\//i.test(String(v||""))?String(v).trim():"",lu=x=>pu(x&&x.url),host=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return u}};
 let CC="Files";const CI={"Tools":["Tools","টুলস দেখুন ও ডাউনলোড করুন"],"Files":["Files","ফাইল দেখুন ও ডাউনলোড করুন"],"Main Routine":["Main Routine","মূল রুটিন দেখুন ও ডাউনলোড করুন"]},cntOf=c=>FL.filter(x=>x.cat===c).length,setC=()=>{[["cvc","Tools"],["flc","Files"]].forEach(([id,c])=>{const n=cntOf(c);$(id).textContent=n?n+(n>1?" files":" file"):"No files"});const m=cntOf("Main Routine");const t=m+(RIMG(GROUP)?1:0);$("mrc").textContent=t?t+(t>1?" files":" file"):"No files"};setC();
 const draw=()=>{const b=$("flbody");delete b.dataset.cur;$("flt").textContent=CI[CC][0];$("fls").textContent=CI[CC][1];
  const bi=CC==="Main Routine"&&RIMG(GROUP)?`<div class="fc"><div class="fh"><span class="nk img">${ico("img")}</span><div class="ft"><b>মূল ক্লাস রুটিন · গ্রুপ ${h2(GROUP)}</b><small>ছবি</small><p>${h2(instLine())}</p></div></div><div class="fa"><button type="button" class="fbt fv" id="mrv">${ico("eye")}View</button><button type="button" class="fbt fd" id="mrd">${ico("dl")}Download</button></div></div>`:"",
  rows=FL.map((x,i)=>[x,i]).filter(([x])=>x.cat===CC).map(([x,i])=>{const lk=lu(x),T=CC==="Tools",tc=T?" tlc":"";if(lk)return `<div class="fc${tc}"><div class="fh"><span class="nk lnk">${ico(T?"tool":"link")}</span><div class="ft"><b>${h2(x.title)}</b><small>${h2(host(lk))}</small>${x.desc?`<p>${h2(x.desc)}</p>`:""}</div></div><div class="fa" style="grid-auto-columns:1fr"><a class="fbt fv" href="${h2(lk)}" target="_blank" rel="noopener noreferrer">${ico("link")}Open link</a></div></div>`;const[k,l]=fk(x.mime),cv=canView(x)&&AC(x)!=="d",dl=!(AC(x)==="v"&&canView(x));
   return `<div class="fc${tc}"><div class="fh"><span class="nk ${k}">${ico(T?"tool":k==="img"?"img":"file")}</span><div class="ft"><b>${h2(x.title)}</b><small>${h2(l)}</small>${x.desc?`<p>${h2(x.desc)}</p>`:""}</div></div><div class="fa"${cv&&dl?"":' style="grid-auto-columns:1fr"'}>${cv?`<button type="button" class="fbt fv" data-i="${i}">${ico("eye")}View</button>`:""}${dl?`<a class="fbt fd" href="${fu(x.file,1)}" download="${h2(safe(x.fname||x.title))}" rel="noopener">${ico("dl")}Download</a>`:""}</div></div>`}).join("");
  b.innerHTML=(bi||rows)?bi+rows:`<div class="empty"><div class="big">${ico(CC==="Tools"?"tool":"dl")}</div><b>এখনো কোনো ফাইল নেই</b></div>`;b.scrollTop=0};
 const view=i=>{const x=FL[i],k=fkindOf(x)||"pdf",b=$("flbody");b.dataset.cur=i;
  if(k!=="img"&&k!=="pdf"){const u=fu(x.file),dlA=AC(x)==="v"?"":`<a class="dl" href="${fu(x.file,1)}" download="${h2(safe(x.fname||x.title))}">${ico("dl")}ডাউনলোড</a>`,
   med=k==="video"?`<video src="${u}" controls playsinline preload="metadata" style="width:100%;max-height:60vh;border-radius:12px;background:#000;margin:10px 0"></video>`:k==="audio"?`<audio src="${u}" controls preload="metadata" style="width:100%;margin:10px 0"></audio>`:`<iframe src="${u}" sandbox="allow-scripts allow-forms allow-popups allow-modals" referrerpolicy="no-referrer" title="${h2(x.title)}"></iframe>`,
   open=k==="video"||k==="audio"?"":`<a href="${u}" target="_blank" rel="noopener">${ico("file")}নতুন ট্যাবে খুলুন</a>`;
   b.innerHTML=`<button class="nbk" id="fbk" type="button">${ico("chl")}সব ফাইল</button><div class="nd"><b>${h2(x.title)}</b><small>${h2(x.cat||"")}</small>${x.desc?`<p>${h2(x.desc)}</p>`:""}<div id="fmed">${med}</div>${open||dlA?`<div class="nb"${open&&dlA?"":' style="grid-template-columns:1fr"'}>${open}${dlA}</div>`:""}</div>`;b.scrollTop=0;$("fbk").onclick=draw;return}
  b.innerHTML=`<button class="nbk" id="fbk" type="button">${ico("chl")}সব ফাইল</button><div class="nd"><b>${h2(x.title)}</b><small>${h2(x.cat||"")}</small>${x.desc?`<p>${h2(x.desc)}</p>`:""}<div id="fmed"><div class="nld"><i id="fbar"></i><span id="fpc">লোড হচ্ছে… ০%</span></div></div></div>`;b.scrollTop=0;$("fbk").onclick=draw;
  const live=()=>b.dataset.cur==i;
  LOAD(x,p=>{if(!live())return;const r=Math.round(p*100);$("fbar").style.width=r+"%";$("fpc").textContent="লোড হচ্ছে… "+bn(r)+"%"}).then(f=>{if(!live())return;const m=$("fmed");
   m.innerHTML=(k==="img"?`<img class="nimg" src="${h2(f.u)}" alt="${h2(x.title)}">`:(PDFIN?`<iframe src="${h2(f.u)}" title="${h2(x.title)}"></iframe>`:`<div style="text-align:center;padding:26px 16px;margin:10px 0;border-radius:12px;background:var(--soft);color:var(--muted)"><div style="color:var(--accent)">${ico("file")}</div><b style="display:block;color:inherit;margin:8px 0 4px;word-break:break-word">${h2(f.name)}</b><small>PDF ফাইল। এই ডিভাইসে সরাসরি দেখানো যায় না, নিচের বাটনে খুলুন বা ডাউনলোড করুন।</small></div>`))+`<div class="nb"${AC(x)==="v"?' style="grid-template-columns:1fr"':""}>${k==="img"?`<a href="#" id="fzm">${ico("img")}বড় করে দেখুন</a>`:`<a href="${f.u}" target="_blank" rel="noopener">${ico("file")}নতুন ট্যাবে খুলুন</a>`}${AC(x)==="v"?"":`<a class="dl" href="${f.d||f.u}" download="${h2(safe(x.fname||f.name))}">${ico("dl")}ডাউনলোড</a>`}</div>`;
   if(k==="img"){m.querySelector(".nimg").onclick=$("fzm").onclick=e=>{e.preventDefault();zoom(f.u)}}}).catch(()=>{if(!live())return;lfail($("fmed"),x.file,k,x.title,()=>view(i))})};
 $("flbody").onclick=e=>{if(e.target.closest("#mrv")){cl();openIv();return}const md=e.target.closest("#mrd");if(md){crLoad(md,dlRoutine());return}const z=e.target.closest("img[data-z]");if(z&&typeof zoom==="function"){zoom(z.dataset.z);return}const v=e.target.closest(".fv");if(v)view(+v.dataset.i)};
 const op=c=>{CC=c;draw();$("flov").classList.add("show");document.body.classList.add("lock")},cl=()=>{$("flov").classList.remove("show");document.body.classList.remove("lock")};
 $("flo").onclick=()=>op("Files");$("cvo").onclick=()=>op("Tools");$("mro").onclick=()=>op("Main Routine");$("flx").onclick=cl;$("flc2").onclick=cl;$("flov").onclick=e=>{if(e.target.id==="flov")cl()};
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("flov").classList.contains("show"))cl()});(window.__crBlk=window.__crBlk||[]).push(()=>{setC();if($("flov").classList.contains("show")&&!$("flbody").dataset.cur)draw()})}
/* homework */
{let HW,NMx,COLx;__d(()=>{HW=(window.__C&&window.__C.HW)||[];NMx=(window.__C&&window.__C.NM)||{};COLx=(window.__C&&window.__C.COL)||{}});
 const day0=()=>{const d=new Date();d.setHours(0,0,0,0);return d},pd=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
 const fd=s=>pd(s).toLocaleDateString("en-GB",{day:"numeric",month:"short"});
 const mine=()=>{const t=day0(),L=HW.map((x,i)=>({x,i})).filter(o=>o.x&&o.x.title&&gM(o.x.g,GROUP)).map(o=>{const x=o.x,dd=x.due?Math.round((pd(x.due)-t)/864e5):null;return {x,dd,i:o.i}});
  const up=L.filter(o=>o.dd!==null&&o.dd>=0).sort((a,b)=>a.dd-b.dd),nd=L.filter(o=>o.dd===null),od=L.filter(o=>o.dd!==null&&o.dd<0).sort((a,b)=>b.dd-a.dd);return {up,nd,od,act:up.length+nd.length}};
 const cnt=()=>{const m=mine();$("hwc").textContent=m.act?m.act+(m.act>1?" pending":" pending"):(HW.length?"All done":"No homework")};
 const due=o=>o.dd===null?["No deadline","nd"]:o.dd<0?["Overdue · "+fd(o.x.due),"od"]:o.dd===0?["Due today","t"]:o.dd===1?["Due tomorrow","t"]:o.dd<=3?["Due in "+o.dd+" days","s"]:["Due "+fd(o.x.due),"n"];
 const isImg=x=>/^image/.test(x.mime||""),att=x=>x.file?`<span class="hwt">${ico(isImg(x)?"img":"file")}${isImg(x)?"ছবি":"PDF"}</span>`:"";
 const item=o=>{const x=o.x,[dl,dc]=due(o),sn=NMx[x.code]||x.code||"",c=COLx[x.code]||"";return `<div role="button" tabindex="0" class="hwi ${dc==="od"?"past":""}" data-i="${o.i}"${c?` style="--c:${h2(c)}"`:""}><span class="nk">${ico("hw")}</span><span class="nt2"><b>${h2(x.title)}</b>${sn||x.file?`<small>${h2(sn)}${att(x)}</small>`:""}${x.text?`<em>${h2(x.text)}</em>`:""}</span><span class="hwr"><span class="due ${dc}">${dl}</span>${x.file&&AC(x)!=="v"?`<button type="button" class="hwd" data-i="${o.i}" aria-label="ডাউনলোড" title="ডাউনলোড">${ico("dl")}</button>`:ico("chr")}</span></div>`};
 function drawHw(){const m=mine(),b=$("hwb");delete b.dataset.cur;$("hws").textContent="GRP: "+GROUP+" · "+(m.act?m.act+" pending":"nothing pending");
  const sec=(t,L)=>L.length?`<div class="tsh">${t}</div>`+L.map(item).join(""):"";
  b.innerHTML=m.up.length+m.nd.length+m.od.length?sec("UPCOMING",m.up)+sec("NO DEADLINE",m.nd)+sec("PAST DEADLINE",m.od):`<div class="empty"><div class="big">${ico("hw")}</div><b>No homework</b><p class="note">Nothing has been added for this group yet.</p></div>`;b.scrollTop=0}

 function showHw(i){const x=HW[i],b=$("hwb"),k=kind(x),[dl,dc]=due({x,dd:x.due?Math.round((pd(x.due)-day0())/864e5):null}),sn=NMx[x.code]||x.code||"";b.dataset.cur=i;
  b.innerHTML=`<button class="nbk" id="hbk">${ico("chl")}সব হোমওয়ার্ক</button><div class="nd"><b>${h2(x.title)}</b><div class="hwm">${sn?`<small>${h2(sn)}</small>`:""}<span class="due ${dc}">${dl}</span>${x.file&&AC(x)!=="v"?`<button type="button" class="hwd hwd-t" data-i="${i}">${ico("dl")}ডাউনলোড</button>`:""}</div>${x.text?`<p>${h2(x.text)}</p>`:""}<div id="hmed">${k==="text"?"":`<div class="nld"><i id="hbar"></i><span id="hpc">লোড হচ্ছে… ০%</span></div>`}</div></div>`;b.scrollTop=0;$("hbk").onclick=drawHw;if(k==="text")return;if(AC(x)==="d"){dOnly(x,$("hmed"));return}
  const live=()=>b.dataset.cur==i;
  LOAD(x,p=>{if(!live())return;const r=Math.round(p*100);$("hbar").style.width=r+"%";$("hpc").textContent="লোড হচ্ছে… "+bn(r)+"%"}).then(f=>{if(!live())return;const m=$("hmed");
   m.innerHTML=(k==="img"?`<img class="nimg" src="${h2(f.u)}" alt="${h2(x.title)}">`:(PDFIN?`<iframe src="${h2(f.u)}" title="${h2(x.title)}"></iframe>`:`<div style="text-align:center;padding:26px 16px;margin:10px 0;border-radius:12px;background:var(--soft);color:var(--muted)"><div style="color:var(--accent)">${ico("file")}</div><b style="display:block;color:inherit;margin:8px 0 4px;word-break:break-word">${h2(f.name)}</b><small>PDF ফাইল। এই ডিভাইসে সরাসরি দেখানো যায় না, নিচের বাটনে খুলুন বা ডাউনলোড করুন।</small></div>`))+`<div class="nb"${AC(x)==="v"?' style="grid-template-columns:1fr"':""}>${k==="img"?`<a href="#" id="hzm">${ico("img")}বড় করে দেখুন</a>`:`<a href="${f.u}" target="_blank" rel="noopener">${ico("file")}নতুন ট্যাবে খুলুন</a>`}${AC(x)==="v"?"":`<a class="dl" href="${f.d||f.u}" download="${h2(safe(f.name))}">${ico("dl")}ডাউনলোড</a>`}</div>`;
   if(k==="img"){m.querySelector(".nimg").onclick=$("hzm").onclick=e=>{e.preventDefault();zoom(f.u)}}}).catch(()=>{if(!live())return;lfail($("hmed"),x.file,k,x.title,()=>showHw(i))})}
 const dlHw=(i,btn)=>{const x=HW[i];if(!x||!x.file)return;crLoad(btn,LOAD(x).then(f=>{const a=document.createElement("a");a.href=f.d||f.u;a.download=safe(f.name||x.fname||x.title||"homework");document.body.appendChild(a);a.click();a.remove();toast("ডাউনলোড শুরু হয়েছে")}).catch(()=>{toast("লোড হয়নি — আবার চেষ্টা করুন")}),600)};
 $("hwb").addEventListener("click",e=>{const d=e.target.closest(".hwd");if(d){e.preventDefault();e.stopPropagation();dlHw(+d.dataset.i,d);return}const x=e.target.closest(".hwi");if(x)showHw(+x.dataset.i)});
 $("hwb").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("hwi")){e.preventDefault();showHw(+e.target.dataset.i)}});
 const openHw=()=>{drawHw();$("hwov").classList.add("show");document.body.classList.add("lock")},closeHw=()=>{$("hwov").classList.remove("show");document.body.classList.remove("lock")};
 window.__openHw=i=>{openHw();showHw(i)};$("hwo").onclick=openHw;$("hwx").onclick=closeHw;$("hwcl").onclick=closeHw;$("hwov").onclick=e=>{if(e.target.id==="hwov")closeHw()};
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("hwov").classList.contains("show"))closeHw()});
 document.querySelectorAll(".g").forEach(b=>b.addEventListener("click",()=>{cnt();if($("hwov").classList.contains("show"))drawHw()}));
 cnt();(window.__crBlk=window.__crBlk||[]).push(()=>{cnt();if($("hwov").classList.contains("show")&&!$("hwb").dataset.cur)drawHw()})}


// ===== এখন চলছে / পরের ক্লাস কার্ড + ছুটি =====
const pd=k=>{const [y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d)};
const dBt=(a,b)=>Math.round((b-a)/864e5);
const dcode=c=>c==="25811"?"28511":c;
const exOn=d=>{try{const k=iso(d);return exList().filter(x=>x.d===k)}catch(e){return[]}};
const isCls=d=>d>=START&&!hol(d)&&!exIn(d)&&!!(R[d.getDay()]&&R[d.getDay()].length);
function offDay(d){return d>=START&&(!!hol(d)||!(R[d.getDay()]&&R[d.getDay()].length))}
function evParts(r){
 const raw=String(r||"").replace(/\s+/g," ").trim();let t=raw,n="";
 const m=raw.match(/^(.*?)\s*["“”]{2,}\s*(.+?)\s*["“”]*$/)||raw.match(/^(.*?)\s*["“](.{25,}?)["”]$/)||raw.match(/^(.*?)\s*\[[^\]]*\d{4}\s*\]\s*(.+)$/);
 if(m){t=m[1];n=m[2]}else if(raw.length>60){t="";n=raw}
 t=t.replace(/\s*[\[(][^\])]*\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}[^\])]*[\])]/g,"").replace(/["“”]{2,}/g,"").replace(/[\s:–—-]+$/,"").trim();
 n=n.replace(/["“”]{2,}/g,"").replace(/।{2,}/g,"।").trim();
 return{t:t||"বিশেষ আয়োজন",n}
}
function holSpan(H){let a=pd(H.f),b=pd(H.t);if(H.ev)return{f:H.f,t:H.t,n:dBt(a,b)+1};const off=d=>offDay(d)&&!(hol(d)||{}).ev;for(let i=0;i<60;i++){const p=new Date(a);p.setDate(p.getDate()-1);if(off(p))a=p;else break}
for(let i=0;i<60;i++){const n=new Date(b);n.setDate(n.getDate()+1);if(off(n))b=n;else break}
const f=iso(a),t=iso(b);return{f,t,n:dBt(a,b)+1}}
const nextCls=from=>{const d=new Date(from);for(let i=0;i<120;i++){d.setDate(d.getDate()+1);if(isCls(d))return new Date(d)}return null};
const crow=(it,dt)=>{const [code,sh,room,a,z,bo]=it,dc=dcode(code),q=pFor(GROUP,dt);return{n:NM[dc]||dc,c:COL[code]||COL[dc]||"#6366f1",c2:COL2[code]||COL2[dc]||"",t:TN[sh]||sh,room:isNaN(room)?room:bn(room),b:bo||BLD[code]||BLD[dc]||"",s:q[a-1][0],e:q[z-1][1],pr:isNaN(room)}};
const rowsOf=d=>R[d.getDay()].map(it=>crow(it,d)).sort((x,y)=>x.s-y.s);
const fmtL=m=>{m=Math.max(1,Math.ceil(m-1e-9));return m>=60?dur(m):bn(m)+" মিনিট"};
const sd=(f,t)=>{if(!t||t===f)return fdt(f);const a=pd(f),b=pd(t);return a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear()?bn(a.getDate())+"–"+bn(b.getDate())+" "+MON[a.getMonth()]+" "+bn(a.getFullYear()):fdt(f)+" – "+fdt(t)};
const cdTo=d=>{const f=rowsOf(d)[0],ms=new Date(d.getFullYear(),d.getMonth(),d.getDate(),0,f.s)-new Date(),m=Math.max(1,Math.ceil(ms/6e4)),dy=Math.floor(m/1440),h=Math.floor(m%1440/60),mi=m%60;return [dy?bn(dy)+" দিন":"",h?bn(h)+" ঘণ্টা":"",(mi||(!dy&&!h))?bn(mi)+" মিনিট":""].filter(Boolean).join(" ")};
const dl=d=>DAYS[d.getDay()]+", "+bn(d.getDate())+" "+MON[d.getMonth()];
const metaOf=r=>`<span>${ico("clock")} ${rng(r.s,r.e)}</span><span>${ico("pin")} রুম: ${eh(r.room)}${r.b?" · ভবন: "+eh(r.b):""}</span><span>${ico("user")} ${eh(r.t)}</span>`;
function nowCard(){
 const el=$("nowc");if(!el)return;
 const n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),k=iso(t0),nm=n.getHours()*60+n.getMinutes()+n.getSeconds()/60;
 let kick="",title="",sub="",meta="",bar="",cls="nx",go=t0,c="",c2="",x=[],pend=false,exo=false;
 const H=hol(t0);
 const long=d=>{let n=0;const x=new Date(t0);while(x<d){if(hol(x))n++;x.setDate(x.getDate()+1)}return n>2};
 const later=d=>{if(!d)return;if(long(d)){x.push(`${ico("cal")} পরের ক্লাস: ${dl(d)}`);return}const f=rowsOf(d)[0];x.push(`${ico("cal")} পরের ক্লাস: ${dl(d)} · ${eh(f.n)} · ${rng(f.s,f.e)}`)};
 if(t0<START){
  const d=isCls(START)?new Date(START):nextCls(START);cls="off";kick=ico("hour")+" ক্লাস এখনো শুরু হয়নি";title="ক্লাস শুরু: "+dl(START)+" "+bn(START.getFullYear());if(d){go=d;sub="ক্লাস শুরু হতে "+cdTo(d)+" বাকি";later(d)}
 }else if(H&&H.ev){
   cls="off";kick=ico("smile")+" আজ ক্লাস হবে না";title=evParts(H.r).t;const d=nextCls(t0);sub="কলেজ খোলা";if(d){go=d;later(d)}
 }else if(H){
  cls="off";kick=ico("smile")+" আজ ছুটি";title=H.r||"কলেজ বন্ধ";const d=nextCls(t0);sub=d?"ক্লাস শুরু হতে "+cdTo(d)+" বাকি":(()=>{const S=holSpan(H);return S.f===S.t?"আজ একদিনের ছুটি":sd(S.f,S.t)+" পর্যন্ত বন্ধ"})();{const S=holSpan(H);if(S.f!==S.t)x.push(`${ico("cal")} ছুটি: ${sd(S.f,S.t)}`)}if(d){go=d;later(d)}
 }else if(exIn(t0)){
  const P=exIn(t0),E=P.day,e0=E[0]||P.next;cls="nx";
  if(e0){c=COL[e0.c]||"#db2777";if(!E.length)go=exDt(e0.d);
   kick=ico("edit")+(E.length?" আজ পরীক্ষা · কোনো ক্লাস নেই":" পরীক্ষা চলছে · কোনো ক্লাস নেই");
   title=(E.length?E:[e0]).map(exName).join(", ");
   sub=E.length?(exTime(e0)||"সময় পরে জানানো হবে"):"পরের পরীক্ষা: "+dl(exDt(e0.d))+(exTime(e0)?" · "+exTime(e0):"");
   if(e0.rm)meta=`<span>${ico("pin")} কক্ষ: ${eh(exRoom(e0))}</span>`}
  else{cls="off";kick=ico("smile")+" পরীক্ষা শেষ";title="আজ আর কোনো পরীক্ষা নেই"}
  x.push(`${ico("cal")} পরীক্ষা চলবে: ${sd(P.f,P.t)}`);
 }else if(!(R[t0.getDay()]&&R[t0.getDay()].length)){
  cls="off";kick=ico("smile")+" আজ ছুটি";title="সাপ্তাহিক ছুটি";const d=nextCls(t0);sub=d?"ক্লাস শুরু হতে "+cdTo(d)+" বাকি":DAYS[t0.getDay()]+", বিশ্রাম নিন!";if(d){go=d;later(d)}
 }else{
  const L=rowsOf(t0),now=L.find(r=>nm>=r.s&&nm<r.e);
  if(now){pend=true;
   cls="live";c=now.c;c2=now.c2||"";kick=`<i class="nw-dot"></i> এখন চলছে · ${now.pr?"ব্যবহারিক":"তত্ত্বীয়"}`;title=now.n;sub="শেষ হতে "+fmtL(now.e-nm)+" বাকি";meta=metaOf(now);
   bar=`<div class="nw-b"><i style="width:${Math.min(100,Math.max(0,(nm-now.s)/(now.e-now.s)*100)).toFixed(1)}%"></i></div>`;
   const nx=L.find(r=>r.s>=now.e);if(nx)x.push(`এরপর: ${eh(nx.n)} · ${rng(nx.s,nx.e)}`);else x.push("এটি আজকের শেষ ক্লাস");
  }else{
   const nx=L.find(r=>r.s>nm);
   if(nx){pend=true;
    c=nx.c;c2=nx.c2||"";kick=ico("timer")+(nx===L[0]?" আজকের প্রথম ক্লাস":" পরের ক্লাস");title=nx.n;sub="শুরু হতে "+fmtL(nx.s-nm)+" বাকি";meta=metaOf(nx);
   }else{
    const d=nextCls(t0);cls="nx";
    if(d&&long(d)){go=d;cls="off";c="";const hh=HOL.find(h=>h.t>k&&h.f<iso(d));kick=ico("smile")+(hh&&hh.ev?" ক্লাস নেই":" কলেজ বন্ধ");title=hh?(hh.ev?evParts(hh.r).t:hh.r||"ছুটি"):"ছুটি";sub="ক্লাস শুরু হতে "+cdTo(d)+" বাকি";later(d)}
    else if(d){go=d;const f=rowsOf(d)[0];c=f.c;c2=f.c2||"";kick=ico("cal")+(dBt(t0,d)===1?" আগামীকালের প্রথম ক্লাস":" পরের ক্লাস · "+dl(d));title=f.n;sub="শুরু হতে "+cdTo(d)+" বাকি";meta=metaOf(f)}
    else{kick=ico("smile")+" আজকের ক্লাস শেষ";title="আজ আর কোনো ক্লাস নেই"}
   }
  }
 }
 /* পরীক্ষার সময়: পরের ক্লাসের আগেই পরীক্ষা থাকলে শুধু পরীক্ষার কার্ড দেখাবে, ক্লাসের কোনো তথ্য নয় */
try{if(!pend&&t0>=START&&!exIn(t0)){const L=exList(),up=L.find(e=>e.d>k);if(up&&(exDt(up.d)-t0)/864e5<=21){const nd=nextCls(t0);if(!nd||up.d<iso(nd)){const S=L.filter(e=>e.d===up.d),w=exWhen(up.d),tm=S.length===1?exTime(up):"";
 exo=true;cls="nx";go=exDt(up.d);c=COL[up.c]||"#db2777";c2="";x=[];bar="";
 kick=ico("edit")+(w.t==="আগামীকাল"?" আগামীকাল পরীক্ষা":" পরের পরীক্ষা");title=S.map(exName).join(", ");
 sub=dl(exDt(up.d))+(tm?" · "+tm:"")+" ("+w.t+")";
 meta=S.length===1&&up.rm?`<span>${ico("pin")} কক্ষ: ${eh(exRoom(up))}</span>`:""}}}}catch(e){}
const nh=HOL.filter(h=>h.f>k).sort((a,b)=>a.f<b.f?-1:a.f>b.f?1:0)[0];
 if(nh&&dBt(t0,pd(nh.f))===1){x.push(`${ico("smile")} আগামীকাল ${nh.ev?"ক্লাস হবে না":"ছুটি"}: ${eh(nh.ev?evParts(nh.r).t:nh.r||"কলেজ বন্ধ")} · ${sd(nh.f,nh.t)}`)}
 /* পরীক্ষার তথ্য: আজ পরীক্ষার সময় না হলেও কার্ডে আসন্ন পরীক্ষা (২১ দিনের মধ্যে) দেখাবে */
 try{if(!exIn(t0)&&!exo){const L=exList(),up=L.find(e=>e.d>k);if(up&&(exDt(up.d)-t0)/864e5<=21){const S=L.filter(e=>e.d===up.d),w=exWhen(up.d),tom=w.t==="আগামীকাল",tm=S.length===1?exTime(up):"",rm=S.length===1&&up.rm?" · কক্ষ: "+eh(exRoom(up)):"";
  x.unshift(`${ico("edit")} <b>${tom?"আগামীকাল পরীক্ষা":"পরের পরীক্ষা"}:</b> ${S.map(e=>eh(exName(e))).join(", ")} · ${dl(exDt(up.d))}${tm?" · "+tm:""}${rm} (${w.t})`)}}}catch(e){}
 el.innerHTML=`<div class="nw ${cls}" role="button" tabindex="0" data-d="${iso(go)}"${c?` style="--c:${fit(c)}${c2?`;--c2:${fit(c2)}`:""}"`:""}><div class="nw-k">${kick}</div><div class="nw-t">${eh(title)}</div>${sub?`<div class="nw-s">${sub}</div>`:""}${meta?`<div class="nw-m">${meta}</div>`:""}${bar}${x.length?`<div class="nw-x">${x.map(v=>`<div>${v}</div>`).join("")}</div>`:""}</div>`;
}
const openFromCard=e=>{const b=e.target.closest(".nw");if(!b)return;userPicked=true;$("d").value=b.dataset.d;show()};
$("nowc").onclick=openFromCard;
$("nowc").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openFromCard(e)}};
document.querySelectorAll(".g").forEach(b=>b.addEventListener("click",nowCard));
try{nowCard()}catch(e){}
setInterval(nowCard,15000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")nowCard()});

// ===== সার্চ: বিষয়, শিক্ষক, ছাত্র, নোটিশ =====
const nz=s=>String(s==null?"":s).toLowerCase().replace(/[০-৯]/g,d=>"০১২৩৪৫৬৭৮৯".indexOf(d)).trim();
const has=(q,...f)=>f.some(v=>nz(v).includes(q));
const gq=$("gq"),gr=$("gsr");
function gsearch(raw){
 const q=nz(raw);
 if(!q){gr.hidden=true;gr.innerHTML="";return}
 let h="";const sec=(t,rows)=>{if(rows.length)h+=`<div class="tsh">${t}</div>`+rows.join("")};
 // বিষয় (বর্তমান গ্রুপের রুটিনসহ)
 const subs=[];
 Object.keys(NM).forEach(code=>{
  if(code==="25811")return;
  if(!has(q,NM[code],code))return;
  const lines=[],tch=new Set();
  Object.keys(R).sort((a,b)=>a-b).forEach(d=>(R[d]||[]).forEach(it=>{if(dcode(it[0])!==code)return;const r=crow(it);tch.add(r.t);lines.push(`${DAYS[d]} · ${rng(r.s,r.e)} · রুম ${eh(r.room)}`)}));
  const c=COL[code]||"#6366f1";
  subs.push(`<div class="tcr"><div class="tca" style="--c:${c};--ct:${ink(c)}">${eh(NM[code][0])}</div><div class="tci"><b>${eh(NM[code])}</b><small>কোড ${bn(code)}${tch.size?" · "+[...tch].map(eh).join(", "):""}${lines.length?"<br>"+lines.join("<br>"):""}</small></div></div>`);
 });
 sec("বিষয় · গ্রুপ "+GROUP,subs);
 // শিক্ষক
 const seen=new Set(),tl=[];
 const addT=x=>{const key=x.n+"|"+(x.p||"");if(!x.n||seen.has(key))return;seen.add(key);if(has(q,x.n,x.s,x.c,x.p,x.t))tl.push(x)};
 TEACH.forEach(addT);
 Object.values(R).forEach(rows=>rows.forEach(it=>{const nmx=TN[it[1]]||it[1];if(!TEACH.some(y=>y.n===nmx))addT({n:nmx,s:NM[dcode(it[0])]||"",c:dcode(it[0])})}));
 sec("শিক্ষক",tl.slice(0,12).map(x=>{const cc=COL[x.c]||"#6366f1";return `<div class="tcr"><div class="tca" style="--c:${cc};--ct:${ink(cc)}${COL2[x.c]?`;--c2:${COL2[x.c]}`:""}">${eh(x.n[0])}</div><div class="tci"><b>${eh(x.n)}${x.t?" ("+eh(x.t)+")":""}</b><small>${eh(x.s||"")}${x.c?" · "+bn(x.c):""}</small></div>${x.p?phAct(x.p,x.n):""}</div>`}));
 // ছাত্র
 const sl=STU.filter(x=>has(q,x.name,x.roll));
 sec("ছাত্র"+(sl.length>15?" ("+bn(sl.length)+" জন পাওয়া গেছে)":""),sl.slice(0,15).map(x=>`<div class="tcr"><div class="tci"><b>${eh(x.name)}</b><small>গ্রুপ ${eh(x.g)}</small></div><span class="rl">${eh(x.roll)}</span></div>`));
 // নোটিশ
 sec("নোটিশ",NT.map((n,i)=>({n,i})).filter(o=>!o.n.code&&has(q,o.n.title,o.n.text)).slice(0,8).map(o=>{const k=kind(o.n);return `<button class="ni" data-n="${o.i}"><span class="nk ${k}">${ico(k==="img"?"img":k==="pdf"?"file":"bell")}</span><span class="nt2"><b>${eh(o.n.title)}</b><small>${dfm(o.n.date)}${o.n.date?" · ":""}${KL[k]}</small></span>${ico("chr")}</button>`}));
 gr.innerHTML=h||`<p class="note" style="text-align:center;margin:10px 0">কিছু পাওয়া যায়নি</p>`;gr.hidden=false;
}
gq.addEventListener("input",()=>gsearch(gq.value));
gq.addEventListener("search",()=>gsearch(gq.value));
gq.addEventListener("keydown",e=>{if(e.key==="Escape"){gq.value="";gsearch("")}});
gr.addEventListener("click",e=>{const b=e.target.closest("[data-n]");if(b){openNt();showNt(+b.dataset.n)}});
document.querySelectorAll(".g").forEach(b=>b.addEventListener("click",()=>{if(gq.value)gsearch(gq.value)}));

// ===== লেখার সাইজ =====
const lsG=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
{const m=document.querySelector('meta[name="theme-color"]');if(m)m.content="#4f46e5"}
/* live data refresh (used by the Sync button, no page reload) */
window.__crApply=()=>{
 try{__rf.forEach(f=>f());__hdr(1);
  setShift();R=RT[GROUP];
  $("dpt").textContent=crDeptLbl(window.__C&&window.__C.S&&window.__C.S.deptLabel)+" "+deptTxt();
  setNt();$("gch").textContent=GRL+" "+GROUP;setGuide();week();
  {const nm=NT.filter(n=>!n.code).length;$("ncnt").textContent=nm?nm+(nm>1?" notices":" notice"):"No notices"}
  (window.__crBlk||[]).forEach(f=>{try{f()}catch(e){}});
  if($("ntov").classList.contains("show")&&!$("ntbody").dataset.cur)showList();
  nowCard();if($("ov").classList.contains("show"))show();
  try{window.__crPop&&window.__crPop()}catch(e){}
  return true}catch(e){try{console.error(e)}catch(_){}return false}};
})();
;
(()=>{
 const tz=m=>{const e=document.getElementById("tz");if(!e)return;e.textContent=m;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2800)};
 if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
 const $=id=>document.getElementById(id);
 const card=$("app"),btn=$("pwa"),ap=$("ap");let dp=null;
 const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
 const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua),inapp=/FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\//i.test(ua);
 const K="cr_ap",ls={get:()=>{try{return localStorage.getItem(K)}catch(e){return null}},set:v=>{try{localStorage.setItem(K,v)}catch(e){}}};
 const bip="onbeforeinstallprompt" in window,later=d=>{};
 if(card){
  if(standalone)ls.set("done");
  else{
   const steps=ios?"<b>iPhone / iPad-এ:</b><br>১. Safari-তে নিচের <b>Share</b> বাটন (বক্স থেকে তীর ওপরে) চাপুন<br>২. <b>Add to Home Screen</b> বেছে নিন<br>৩. ওপরে ডানে <b>Add</b> চাপুন":inapp?"<b>এই ব্রাউজারে ইনস্টল হয় না।</b><br>ওপরের <b>⋮</b> মেনু থেকে <b>Open in Chrome</b> (বা ব্রাউজারে খুলুন) চাপুন, তারপর আবার <b>ডাউনলোড</b> চাপুন।":"<b>ইনস্টল করতে:</b><br>১. ব্রাউজারের মেনু <b>⋮</b> চাপুন<br>২. <b>Install app</b> বা <b>Add to Home screen</b> চাপুন<br>৩. <b>Install</b> নিশ্চিত করুন";
   const show=()=>{const s=$("aps");if(dp){s.style.display="none";$("apgt").textContent="Install Now!"}else{s.innerHTML=steps;s.style.display="";$("apgt").textContent="ঠিক আছে"}ap.classList.add("show");document.body.classList.add("lock")};
   const hide=()=>{ap.classList.remove("show");document.body.classList.remove("lock")};
   const b2=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
   const pg=$("ipg"),pf=$("ipf"),pp=$("ipp"),p1=$("ipt1"),p2=$("ipt2");let pv=0,instDone=null;
   const setP=(n,msg)=>{pv=Math.max(pv,Math.min(100,n));pf.style.width=pv+"%";pp.textContent=b2(Math.round(pv))+"%";if(msg)p2.textContent=msg};
   // real progress: the service worker downloads the app files and reports how many are saved
   const precache=cb=>new Promise(res=>{
    const extra=CR_API.includes("YOUR-WORKER")?[]:[CR_API+"/api/public"],c=navigator.serviceWorker&&navigator.serviceWorker.controller;
    if(!c){const L=["manifest.webmanifest","icon-192.png","icon-512.png","logo.png",location.pathname].concat(extra);let n=0;return Promise.all(L.map(u=>fetch(u,{cache:"reload"}).catch(()=>{}).then(()=>cb(++n,L.length)))).then(res)}
    const ch=new MessageChannel();ch.port1.onmessage=e=>{const d=e.data||{};if(d.total)cb(d.done,d.total);if(d.end)res()};
    c.postMessage({precache:extra},[ch.port2]);setTimeout(res,20000)});
   let installed=false,crawl=0,t0=0;
   const startBar=()=>{pg.classList.remove("ok");p1.textContent="অ্যাপ ইনস্টল হচ্ছে…";pv=0;setP(2,"ব্রাউজারের অনুমতির অপেক্ষা…");pg.classList.add("show");clearInterval(crawl);
    crawl=setInterval(()=>{if(pv>=65&&!installed){setP(Math.min(92,pv+(92-pv)*.02));if(t0)p2.textContent="ব্রাউজার আপনার ফোনে ইনস্টল করছে… "+b2(Math.round((Date.now()-t0)/1e3))+" সেকেন্ড"}},500)}; // no live install progress from the browser, so the last stretch is an estimate that keeps moving until the app really is installed
   const stopBar=()=>{clearInterval(crawl);pg.classList.remove("show")};
   const finishBar=()=>{clearInterval(crawl);t0=0;setP(100);pg.classList.add("ok");p1.textContent="ইনস্টল সম্পন্ন ✓";p2.textContent="হোম স্ক্রিনে অ্যাপটি পাবেন";ls.set("done");card.style.display="none";btn.classList.remove("ld");setTimeout(()=>pg.classList.remove("show"),3500)};
   const trackInstall=async()=>{
    setP(3,"ফাইল ডাউনলোড হচ্ছে…");
    await precache((d,t)=>setP(3+d/t*62,"অফলাইন ফাইল সংরক্ষণ: "+b2(d)+"/"+b2(t)));
    t0=Date.now();p1.textContent="অ্যাপ ইনস্টল হচ্ছে…";setP(65,"ব্রাউজার আপনার ফোনে ইনস্টল করছে…");
    // keep the bar until the browser says the app is installed (long safety limit only)
    let ok=installed;if(!installed)ok=await Promise.race([new Promise(r=>{instDone=r}),new Promise(r=>setTimeout(()=>r(false),180000))]);
    instDone=null;t0=0;if(ok)finishBar();else{clearInterval(crawl);p1.textContent="ইনস্টল চলছে…";p2.textContent="হোম স্ক্রিনে অ্যাপটি এলে ব্যবহার করুন";btn.classList.remove("ld");setTimeout(()=>pg.classList.remove("show"),6000)}};
   const install=async()=>{if(!dp){later(14);hide();return}
    startBar();btn.classList.add("ld");hide();dp.prompt();
    const c=await dp.userChoice.catch(()=>({}));dp=null;
    if(c&&c.outcome==="accepted"){ls.set("done");await trackInstall()}
    else{stopBar();btn.classList.remove("ld");later(3)}};
   const offer=()=>{card.style.display=""};
   btn.onclick=e=>{if(dp)crLoad(e.currentTarget,install(),0);else show()};
   $("apg").onclick=e=>crLoad(e.currentTarget,install(),0);$("apn").onclick=$("apx").onclick=()=>{later(3);hide()};
   ap.onclick=e=>{if(e.target.id==="ap")hide()};
   addEventListener("appinstalled",()=>{installed=true;ls.set("done");hide();if(instDone)instDone(true);else if(!pg.classList.contains("show"))card.style.display="none"});
   // Chrome/Edge/Samsung fire this only when the app is NOT installed yet: no event = already installed, so show nothing
   // new visitors must notice the app: show the card even when the browser sends no install event (manual steps open instead),
   // and pop the install sheet once on first visits (again only after the "later" snooze ends)
   const snoozed=()=>false; // popup shows on EVERY visit/refresh (only hidden when the app is already opened as an installed app)
   const autoPop=()=>{return;if(snoozed()||ap.classList.contains("show"))return;if(document.body.classList.contains("lock")){setTimeout(autoPop,1200);return}show()};
   let popT=0;const schedPop=()=>{clearTimeout(popT);popT=setTimeout(autoPop,400)};
   if(bip){const got=e=>{e.preventDefault();dp=e;offer();schedPop()};if(window.__bip)got(window.__bip);addEventListener("beforeinstallprompt",got)}
   setTimeout(()=>{if(ls.get()!=="done"&&card.style.display==="none"){offer();schedPop()}},bip?1200:300);
   if(!bip&&ls.get()!=="done")schedPop();
  }
 }
// ---- auto update: whenever the user is online, fetch the newest data and reload if it changed
 const KC="cr_cfg";let busy=0;
 const warm=async c=>{ // save recent notice files for offline use
  const cn=navigator.connection;if(!navigator.onLine||(cn&&(cn.saveData||/2g/.test(cn.effectiveType||""))))return;
  const ids=[...new Set(((c&&c.notices)||[]).map(n=>n.file).filter(Boolean))].slice(0,5);
  for(const id of ids){try{const i=await fetch(CR_API+"/api/file/"+id+"?info=1").then(r=>r.ok?r.json():null);if(!i)continue;for(let k=0;k<i.parts;k++)await fetch(CR_API+"/api/file/"+id+"?part="+k)}catch(e){return}}};
 // silent update: no message, reloads at once when new data or a new version is found
 // no automatic reload while online; the only auto reload is once when the device comes back online after being offline
 let wasOff=!navigator.onLine;const apply=()=>{try{window.__crNew&&window.__crNew()}catch(e){}};
 addEventListener("offline",()=>{wasOff=true});
 addEventListener("online",()=>{wasOff=false;try{window.__crOnline&&window.__crOnline()}catch(e){}});
 const sw=navigator.serviceWorker;
  
 const refresh=async()=>{
  if(busy||!navigator.onLine)return 0;
  if(CR_API.includes("YOUR-WORKER"))return 1;busy=1;
  try{
   const r=await fetch(CR_API+"/api/public",{cache:"no-store",signal:AbortSignal.timeout(8000)});if(r.status===403){const j=await r.json().catch(()=>null);if(!j||!j.blocked)window.__crBlock();return 0}if(!r.ok||r.headers.get("X-CR-Cache"))return 0;
   const c=await r.json(),n=JSON.stringify(c);let old=null;try{old=localStorage.getItem(KC)}catch(e){}
   if(n!==old){try{localStorage.setItem(KC,n);localStorage.setItem("cr_sync",String(Date.now()))}catch(e){}try{window.__buildCfg(c)&&window.__crApply&&window.__crApply()}catch(e){}warm(c);return 1}
   window.__wc=(window.__wc||0)+1;if(window.__wc%40===1)warm(c);return 1
  }catch(e){return 0}finally{busy=0}};
 addEventListener("online",()=>{let n=0;const t=()=>refresh().then(ok=>{if(!ok&&++n<4)setTimeout(t,1500*n)});t()});
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")refresh()});
 setInterval(()=>{if(document.visibilityState==="visible")refresh()},15e3);
 setTimeout(refresh,3000);
 // more triggers so a new version is picked up without any manual refresh
 addEventListener("pageshow",e=>{if(e.persisted)refresh()});
 
 addEventListener("offline",()=>tz("অফলাইন: সংরক্ষিত রুটিন দেখানো হচ্ছে"));
 if(!navigator.onLine)setTimeout(()=>tz("অফলাইন: সংরক্ষিত রুটিন দেখানো হচ্ছে"),700);
})();
;
(function(){
 var ov=document.getElementById("dv"),o=document.getElementById("dvo");if(!ov||!o)return;
 var last=null;
 function open(){last=document.activeElement;ov.classList.add("show");document.body.classList.add("lock");var b=ov.querySelector(".body");if(b)b.scrollTop=0}
 function close(){ov.classList.remove("show");document.body.classList.remove("lock");if(last&&last.focus)try{last.focus()}catch(e){}}
 o.addEventListener("click",open);
 document.getElementById("dvx").addEventListener("click",close);
 document.getElementById("dvc").addEventListener("click",close);
 ov.addEventListener("click",function(e){if(e.target===ov)close()});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("show"))close()});
})();
;
(function(){
 var root=document.documentElement,b=document.getElementById("syb");
 // ---- shimmer off once the first real content is drawn
 (function(){
  var w=document.getElementById("wk"),n=document.getElementById("nowc");
  function off(){root.classList.remove("crl")}
  function chk(){if((w&&w.children.length)||(n&&n.children.length)){off();return true}return false}
  if(chk())return;
  try{var mo=new MutationObserver(function(){if(chk())mo.disconnect()});if(w)mo.observe(w,{childList:true});if(n)mo.observe(n,{childList:true})}catch(e){}
  setTimeout(off,6000)})();
 if(!b)return;
 var API=typeof CR_API==="string"?CR_API:"",live=API&&API.indexOf("YOUR-WORKER")===-1,
     busy=false,hinted=false,lb=b.querySelector("span"),dot=b.querySelector(".sydot"),
     MON=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
 var HINT="A new update is available. Tap the \u201CSync\u201D button";
 function say(m){var e=document.getElementById("tz");if(!e)return;e.textContent=m;e.classList.add("show");clearTimeout(say.k);say.k=setTimeout(function(){e.classList.remove("show")},3200)}
 function shim(on){root.classList.toggle("crs",!!on)}
 function bn(n){return String(n).replace(/\d/g,function(d){return"০১২৩৪৫৬৭৮৯"[d]})}
 function fmt(t){var d=new Date(t),h=d.getHours(),m=d.getMinutes(),ap=h>=12?"PM":"AM";h=h%12||12;
  return d.getDate()+" "+["January","February","March","April","May","June","July","August","September","October","November","December"][d.getMonth()]+" "+d.getFullYear()+", "+("0"+h).slice(-2)+":"+("0"+m).slice(-2)+" "+ap}
 function fmtS(t){var d=new Date(t),h=d.getHours(),m=d.getMinutes(),ap=h>=12?"PM":"AM";h=h%12||12;return d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+(d.getFullYear()===new Date().getFullYear()?"":" "+d.getFullYear())+", "+h+":"+("0"+m).slice(-2)+" "+ap}
 function show(){
  var t=0;try{t=+localStorage.getItem("cr_sync")||0}catch(e){}
  var i=document.getElementById("syt"),w=document.getElementById("syi");
  if(i)i.innerHTML="<small>Last sync</small><b>"+(t?fmtS(t):"not yet")+"</b>";
  if(w)w.classList.toggle("old",!t||Date.now()-t>864e5*3);
  b.title=t?"Manual sync · Last: "+fmt(t):"Manual sync"}
 show();window.__crShow=show;
 function stamp(){try{localStorage.setItem("cr_sync",String(Date.now()))}catch(e){}show()}
 // fetch the newest data and save it
 function getCfg(){
  return fetch(API+"/api/public",{cache:"no-store",signal:AbortSignal.timeout(12000)}).then(function(r){
   if(r.status===403){return r.json().catch(function(){return null}).then(function(j:any){if(!j||!j.blocked)window.__crBlock();throw 0})}if(!r.ok||r.headers.get("X-CR-Cache"))throw 0;return r.json()}).then(function(c){
   try{localStorage.setItem("cr_cfg",JSON.stringify(c))}catch(e){}})}
 // refresh the offline copy of the app files
 function swSync(){
  var sw=navigator.serviceWorker;if(!sw)return Promise.resolve();
  var up=sw.getRegistration().then(function(r){return r?r.update():0}).catch(function(){});
  var pre=new Promise(function(res){
   var c=sw.controller;if(!c){res();return}
   var ch=new MessageChannel();ch.port1.onmessage=function(e){if(e.data&&e.data.end)res()};
   try{c.postMessage({precache:[]},[ch.port2])}catch(e){res()}
   setTimeout(res,12000)});
  return Promise.race([Promise.all([up,pre]),new Promise(function(r){setTimeout(r,14000)})]).catch(function(){})}
 // save the admin-set routine images for offline use (only if not saved yet)
 function warmImgs(){
  try{
   if(!navigator.onLine||!window.caches)return Promise.resolve();
   var cn=navigator.connection;if(cn&&(cn.saveData||/2g/.test(cn.effectiveType||"")))return Promise.resolve();
   var c=JSON.parse(localStorage.getItem("cr_cfg")||"null"),S=(c&&c.settings&&c.settings[0])||{};
   var u=["A1","B1","A2","B2"].map(function(g){return String(S["img"+g]||"").trim()}).filter(function(x){
    try{var q=new URL(x);return q.protocol==="https:"&&(q.hostname==="res.cloudinary.com"||q.pathname.indexOf("/api/file/")===0)}catch(e){return false}});
   return Promise.race([Promise.all(u.map(function(x){return caches.match(x).then(function(h){if(h)return;return fetch(x).catch(function(){return fetch(x,{mode:"no-cors"})}).catch(function(){})})})),new Promise(function(r){setTimeout(r,15000)})])
  }catch(e){return Promise.resolve()}}
 setTimeout(warmImgs,5000);
 // nothing is applied on its own: the background check only points at the sync button
 window.__crNew=function(){if(dot)dot.hidden=false;if(!hinted){hinted=true;say(HINT)}};
 window.__crOnline=function(){say("Back online. Tap the \u201CSync\u201D button to get new data")};
 function reset(){busy=false;b.disabled=false;b.classList.remove("spin");lb.textContent="Sync";shim(false)}
 b.addEventListener("click",function(){
  if(busy)return;
  if(!navigator.onLine){say("ইন্টারনেট নেই। অনলাইনে এসে আবার চেষ্টা করুন");return}
  busy=true;b.disabled=true;b.classList.add("spin");lb.textContent="Syncing…";shim(true);
  say("Syncing… please wait");
  (live?getCfg():Promise.resolve()).then(function(){
   return swSync().then(warmImgs).then(function(){
    stamp();
    var ok=false;try{var cc=JSON.parse(localStorage.getItem("cr_cfg")||"null");ok=!!(cc&&window.__buildCfg&&window.__crApply&&window.__buildCfg(cc)&&window.__crApply())}catch(e){}
    lb.textContent="Done ✓";
    if(ok){if(dot)dot.hidden=true;say("Sync complete ✓ Showing the latest data");setTimeout(reset,900);return}
    say("Sync complete. Loading new data…");
    try{sessionStorage.setItem("cr_synced","1")}catch(e){}
    setTimeout(function(){location.reload()},700)})
  }).catch(function(){
   reset();say(navigator.onLine?"সার্ভারে পৌঁছানো যায়নি। একটু পরে আবার চেষ্টা করুন":"ইন্টারনেট নেই। অনলাইনে এসে আবার চেষ্টা করুন")})});
 // after the reload that follows a sync
 try{if(sessionStorage.getItem("cr_synced")){sessionStorage.removeItem("cr_synced");setTimeout(function(){say("Sync complete ✓ Showing the latest data")},700)}}catch(e){}
})();
;
(function(){
 var w=document.getElementById("wb");
 var K="cr_last",K2="cr_show",now=Date.now(),last=0,show=0;
 try{last=+localStorage.getItem(K)||0;show=+localStorage.getItem(K2)||0;
  if(!sessionStorage.getItem("cr_sess")){sessionStorage.setItem("cr_sess","1");if(last){show=last;localStorage.setItem(K2,String(show))}}
  localStorage.setItem(K,String(now))}catch(e){}
 var seen=function(){try{localStorage.setItem(K,String(Date.now()))}catch(e){}};
 document.addEventListener("visibilitychange",seen);addEventListener("pagehide",seen);
 setInterval(function(){if(document.visibilityState==="visible")seen()},6e4);
 var D=new Date(),h=D.getHours();
 var g=h<4?"Good night":h<12?"Good morning":h<17?"Good afternoon":h<20?"Good evening":"Good night";
 var bn=function(n){return String(n).replace(/\d/g,function(d){return"০১২৩৪৫৬৭৮৯"[d]})};
 var ds="";try{ds=D.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"short"})}catch(e){}
 var s=g+(ds?" · "+ds:"");
 var k=h<4?"n":h<10?"m":h<16?"d":h<20?"e":"n";
 var P={m:["#fde68a","#fb7185","#fbbf24",40,36,"#7c3aed"],d:["#7dd3fc","#e0f2fe","#fde047",46,20,"#4f46e5"],e:["#fb923c","#a21caf","#fde68a",38,38,"#5b21b6"],n:["#1e1b4b","#6d28d9","#f1f5f9",44,22,"#1e1b4b"]}[k];
 var win=k==="d"?"rgba(255,255,255,.6)":"rgba(254,240,138,.9)",o='';
 o+='<defs><linearGradient id="wbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+P[0]+'"/><stop offset="1" stop-color="'+P[1]+'"/></linearGradient></defs><rect width="64" height="64" fill="url(#wbg)"/>';
 if(k==="n"){o+='<circle cx="12" cy="12" r="1.2" fill="#fff"/><circle cx="26" cy="8" r="1" fill="#fff"/><circle cx="56" cy="30" r="1.1" fill="#fff"/><circle cx="20" cy="26" r=".9" fill="#fff"/>';o+='<circle cx="'+P[3]+'" cy="'+P[4]+'" r="9" fill="'+P[2]+'"/><circle cx="'+(P[3]+5)+'" cy="'+(P[4]-4)+'" r="8" fill="#2a2470"/>'}
 else o+='<circle cx="'+P[3]+'" cy="'+P[4]+'" r="'+(k==="d"?8:10)+'" fill="'+P[2]+'" fill-opacity=".95"/>';
 o+='<g fill="'+P[5]+'"><rect x="3" y="40" width="13" height="24"/><rect x="16" y="32" width="11" height="32"/><rect x="27" y="45" width="9" height="19"/><rect x="36" y="27" width="12" height="37"/><path d="M38 27a4 4 0 0 1 8 0z"/><rect x="48" y="38" width="14" height="26"/></g>';
 o+='<g fill="'+win+'"><rect x="6" y="45" width="2.5" height="3"/><rect x="11" y="45" width="2.5" height="3"/><rect x="6" y="52" width="2.5" height="3"/><rect x="19" y="37" width="2.5" height="3"/><rect x="23" y="44" width="2.5" height="3"/><rect x="19" y="51" width="2.5" height="3"/><rect x="39" y="35" width="2.5" height="3"/><rect x="43" y="42" width="2.5" height="3"/><rect x="39" y="50" width="2.5" height="3"/><rect x="51" y="43" width="2.5" height="3"/><rect x="56" y="50" width="2.5" height="3"/></g>';
 if(w){
  document.getElementById("wbh").textContent=last?"Welcome back!":"Welcome!";
  document.getElementById("wbs").textContent=s;
  if(show){var L=new Date(show),wl=document.getElementById("wbl");
   wl.textContent="Last visit: "+L.toLocaleDateString("en-GB",{day:"numeric",month:"short"})+", "+L.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});wl.hidden=false}
  document.getElementById("wbi").innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true">'+o+'</svg>';
  w.hidden=false;
 }
 /* highlight the part of the title before the first comma */
 var T=document.getElementById("ttl");
 if(T){
  var esc=function(x){return x.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var hl=function(){if(T.querySelector(".ha"))return;var x=T.textContent,i=x.search(/[,，]/);if(i<1)return;T.innerHTML='<span class="ha">'+esc(x.slice(0,i))+'</span>'+esc(x.slice(i))};
  hl();new MutationObserver(hl).observe(T,{childList:true});
 }
})();
;
/* institute logo watermark for exported images */
const CR_WM=new Image();CR_WM.src="data:image/png;base64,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";
function crWm(x,W,H){try{if(!CR_WM.complete||!CR_WM.naturalWidth)return;const z=Math.min(W,H)*.55,h=z*CR_WM.naturalHeight/CR_WM.naturalWidth;x.save();x.globalAlpha=.055;x.drawImage(CR_WM,(W-z)/2,(H-h)/2,z,h);x.restore()}catch(e){}}
/* gradient border drawn on exported canvas images */
/* Home er moto glass: halka neel abha ar adha-shoccho card */
function crBlob(x,cx,cy,r,c){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,"rgba("+c+")");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)}
function crWater(x,W,H){for(let y=260,i=0;y<H;y+=420,i++){crBlob(x,i%2?W:0,y,380,"125,211,252,.42");crBlob(x,i%2?0:W,y+210,340,"165,180,252,.34")}}
function crGlass(x,a,b,w,h){const g=x.createLinearGradient(a,b,a+w,b+h);g.addColorStop(0,"rgba(255,255,255,.82)");g.addColorStop(1,"rgba(255,255,255,.52)");return g}
function crGlow(x,a,b,w,h,r){x.save();x.beginPath();x.roundRect(a,b,w,h,r);x.clip();crBlob(x,a+w,b+h,Math.min(w,260)*.7,"103,232,249,.34");x.restore();x.beginPath();x.roundRect(a,b,w,h,r)}
function crBorder(x,W,H,S){try{x.setTransform(S,0,0,S,0,0);crWm(x,W,H);const b=5,g=x.createLinearGradient(0,0,W,H);
 ["#6366f1","#06b6d4","#22c55e","#facc15","#f43f5e","#a855f7"].forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));
 x.save();x.lineWidth=b;x.strokeStyle=g;x.strokeRect(b/2,b/2,W-b,H-b);x.restore()}catch(e){}}
/* gradient frame around the downloaded class-routine picture */
async function crFrame(blob){const bm=await createImageBitmap(blob),w=bm.width,h=bm.height,p=Math.max(6,Math.round(Math.min(w,h)*.006));
 const c=document.createElement("canvas");c.width=w+p*2;c.height=h+p*2;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,c.width,c.height);
 ["#6366f1","#06b6d4","#22c55e","#facc15","#f43f5e","#a855f7"].forEach((k,i,a)=>g.addColorStop(i/(a.length-1),k));
 x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
 x.drawImage(bm,p,p);crWm(x,c.width,c.height);
 return await new Promise(res=>c.toBlob(res,"image/jpeg",.95))}
;
(function(){
 try{
  var D=new Date(),h=D.getHours();
  var g=h<4?["Good night","🌙"]:h<12?["Good morning","🌅"]:h<15?["Good afternoon","☀️"]:h<17?["Good afternoon","🌤️"]:h<19?["Good evening","🌇"]:["Good night","🌙"];
  var el=document.createElement("div");el.id="wdrop";el.setAttribute("role","status");el.setAttribute("aria-live","polite");
  var sv=document.getElementById("wbi"),ic=sv&&sv.innerHTML.trim()?sv.innerHTML:g[1];
  el.innerHTML='<div class="wd-card"><div class="wd-ic" aria-hidden="true">'+ic+'</div><div class="wd-t"><div class="wd-h">Welcome back! <span class="wd-e">👋</span></div><div class="wd-s">'+g[0]+'! Your class routine is ready. Have a great day!</div></div><div class="wd-bar"><i></i></div></div>';
  var C=["#6366f1","#06b6d4","#22c55e","#facc15","#f43f5e","#a855f7"],n=window.innerWidth<600?34:56,frag="";
  for(var i=0;i<n;i++){
   var x=Math.random()*100,dx=(Math.random()*120-60),du=3.2+Math.random()*3.2,dl=0.1+Math.random()*2.8,r=40+Math.random()*140,sp=0.8+Math.random()*1.2,c=C[i%C.length],k=i%4,sz=6+Math.random()*8;
   frag+='<div class="wd-p" style="left:'+x.toFixed(1)+'%;--dx:'+dx.toFixed(0)+'px;animation-duration:'+du.toFixed(2)+'s;animation-delay:'+dl.toFixed(2)+'s"><span class="wd-k'+k+'" style="--r:'+r.toFixed(0)+'deg;--c:'+c+';width:'+sz.toFixed(0)+'px;height:'+(k==0?sz*1.8:sz).toFixed(0)+'px;animation-duration:'+sp.toFixed(2)+'s"></span></div>';
  }
  el.insertAdjacentHTML("afterbegin",frag);
  var closed=false,t1,t2;
  function close(){if(closed)return;closed=true;clearTimeout(t1);el.classList.add("out");t2=setTimeout(function(){el.remove()},900)}
  el.querySelector(".wd-card").addEventListener("click",close);
  document.body.appendChild(el);
  t1=setTimeout(close,6000);
  setTimeout(function(){var ps=el.querySelectorAll(".wd-p");for(var k=0;k<ps.length;k++)ps[k].remove()},7500);
 }catch(e){}
})();
;
