export default `<!doctype html>
<html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>MovieDen Admin</title>
<style>
:root{color-scheme:dark;--bg:#07080c;--card:#12151c;--field:rgba(255,255,255,.07);--fg:#eef2f6;--mut:#9aa4b2;--line:rgba(255,255,255,.1);--acc:#00f2ff;--acc2:#00b8d9;--acc-s:rgba(0,242,255,.14);--ok:#3dd598;--ok-s:rgba(61,213,152,.14);--bad:#ff4d86;--bad-s:rgba(255,45,120,.16);--warn:#f2b35a;--warn-s:rgba(242,179,90,.14);--vio:#a78bfa;--vio-s:rgba(167,139,250,.16);--sh:none}
:root[data-theme=light]{--bg:#f2f3f7;--card:#fff;--field:#f1f2f6;--fg:#111317;--mut:#7a7f8c;--line:#e8eaf0;--acc:#3e91ff;--acc2:#2f6fe0;--acc-s:#e4efff;--ok:#12a36b;--ok-s:#dcf5ea;--bad:#e5484d;--bad-s:#fde8e8;--warn:#d98200;--warn-s:#fff0d6;--vio:#7a5cff;--vio-s:#ece7ff;--sh:0 1px 2px #0000000a}
:root[data-theme=light]{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
.i{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
.page{max-width:920px;margin:0 auto;padding:0 16px 56px}
.top{display:flex;align-items:center;gap:12px;padding:26px 2px 18px}
.logo{flex:none;width:48px;height:48px;border-radius:16px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,var(--acc),var(--acc2))}
.logo .i{width:26px;height:26px}
.top .t{flex:1;min-width:0}
.top h1{font-size:24px;line-height:1.15;margin:0;font-weight:800;letter-spacing:-.4px}
.top h1 span{color:var(--acc)}
.top p{margin:2px 0 0;color:var(--mut);font-size:13px}
.ib{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border-radius:50%;background:var(--card);color:var(--fg);box-shadow:var(--sh)}
.ib:hover{filter:none;background:var(--field)}
.ib.bad{background:var(--bad-s);color:var(--bad)}.ib.ok{background:var(--ok-s);color:var(--ok)}.ib.gray{background:var(--field);color:var(--mut)}
td .ib,.dev .ib{width:38px;height:38px}
.dev .ib .i{width:18px;height:18px}
h2{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;color:var(--fg);margin:26px 0 10px 8px}
h2 .i{color:var(--acc)}
h2 .mut{font-weight:500;font-size:13px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}
@media (max-width:560px){.grid{grid-template-columns:repeat(2,1fr)}.stat b{font-size:22px}}
.stat{background:var(--card);border-radius:26px;padding:16px 18px 18px;box-shadow:var(--sh)}
.stat .tile{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;margin-bottom:14px}
.stat b{display:block;font-size:26px;font-weight:800;line-height:1.1;letter-spacing:-.5px}
.stat .lbl{color:var(--mut);font-size:13px;font-weight:500}
.c1 .tile{background:var(--acc-s);color:var(--acc)}.c2 .tile{background:var(--ok-s);color:var(--ok)}.c3 .tile{background:var(--warn-s);color:var(--warn)}
.c4 .tile{background:var(--vio-s);color:var(--vio)}.c5 .tile{background:var(--acc-s);color:var(--acc)}.c6 .tile{background:var(--bad-s);color:var(--bad)}
.group{background:var(--card);border-radius:30px;padding:22px;box-shadow:var(--sh)}
.group>p:first-child{margin-top:0}.group>p:last-child{margin-bottom:0}
button{font:inherit;font-weight:700;font-size:14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--acc);color:#fff;border:0;border-radius:100px;padding:12px 24px;cursor:pointer;transition:filter .15s,transform .05s}
button:hover{filter:brightness(1.07)}button:active{transform:scale(.96)}
button:disabled{opacity:.6;cursor:wait}
input,textarea,select{font:inherit;padding:13px 16px;border:2px solid transparent;border-radius:18px;background:var(--field);color:var(--fg);outline:0;transition:border-color .15s,background .15s}
input:focus,textarea:focus,select:focus{border-color:var(--acc);background:var(--card)}
input::placeholder,textarea::placeholder{color:var(--mut)}
select{padding-right:34px}
.full{width:100%}
textarea{resize:vertical}
label.f{display:block;font-weight:700;font-size:13px;margin:0 0 6px 4px}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.inline{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
@media (max-width:560px){.row2{grid-template-columns:1fr}.top p{display:none}.group{padding:18px}.tabs{gap:2px;padding:5px}.tabs button{padding:10px 11px;font-size:12.5px;gap:5px}.tabs .i{width:17px;height:17px}}
input.err,textarea.err{border-color:var(--bad)}
input[type=checkbox]{appearance:none;-webkit-appearance:none;width:52px;height:30px;padding:0;border-radius:100px;background:var(--line);position:relative;cursor:pointer;vertical-align:middle;margin:0 12px 0 0;border:0;transition:background .2s;flex:none}
input[type=checkbox]::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0004;transition:transform .2s}
input[type=checkbox]:checked{background:var(--acc)}
input[type=checkbox]:checked::after{transform:translateX(22px)}
.sw{display:flex;align-items:center;padding:6px 0;cursor:pointer}
input[type=datetime-local]{color-scheme:light dark}
.pill{display:inline-block;padding:3px 12px;border-radius:100px;font-size:12px;font-weight:700}
.pill.ok{background:var(--ok-s);color:var(--ok)}.pill.bad{background:var(--bad-s);color:var(--bad)}
.pill.acc{background:var(--acc-s);color:var(--acc)}.pill.gray{background:var(--field);color:var(--mut)}
.ok-t{color:var(--ok)}.bad-t{color:var(--bad)}.mut{color:var(--mut)}
.hint{background:var(--acc-s);color:var(--fg);border-radius:18px;padding:12px 16px;font-size:13px;margin:0 0 14px}
.tabs{display:flex;gap:6px;overflow-x:auto;margin:0;padding:6px;background:var(--card);border-radius:100px;box-shadow:var(--sh);scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tabs button{flex:1 0 auto;background:transparent;color:var(--mut);padding:11px 18px;white-space:nowrap}
.tabs button:hover{filter:none;color:var(--fg)}
.tabs button.on{background:var(--acc);color:#fff}
.tab{display:none}.tab.on{display:block}
.subtabs{display:flex;gap:6px;overflow-x:auto;margin:12px 0 0;padding:0 2px 2px;scrollbar-width:none}
.subtabs::-webkit-scrollbar{display:none}
.subtabs button{flex:0 0 auto;background:var(--card);color:var(--mut);padding:9px 15px;font-size:13px;white-space:nowrap;border-radius:100px;box-shadow:var(--sh)}
.subtabs button:hover{filter:none;color:var(--fg)}
.subtabs button.on{background:var(--acc);color:#fff}
.sub{display:none}.sub.on{display:block}
.note{color:var(--mut);font-size:12.5px;margin:12px 4px 0}
.search{position:relative;margin-bottom:6px}
.search .i{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--mut);width:18px;height:18px}
.search input{width:100%;padding-left:44px;border-radius:100px}
.list{display:flex;flex-direction:column}
.dev{display:flex;align-items:center;gap:12px;padding:14px 2px;border-bottom:1px solid var(--line)}
.dev:last-child{border-bottom:0}
.av{flex:none;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--acc-s);color:var(--acc);overflow:hidden;font-weight:700;font-size:18px}
.dev.dl .av{background:var(--ok-s);color:var(--ok)}.dev.bn .av{background:var(--bad-s);color:var(--bad)}
.dev .info{flex:1;min-width:0}
.dev .nm{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;font-weight:700;font-size:15px}
.dev .meta{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:3px;color:var(--mut);font-size:12.5px}
.dev .meta span{display:inline-flex;align-items:center;gap:4px}
.dev .meta .i{width:14px;height:14px}
.dev .acts{display:flex;gap:8px;flex:none}
.empty{padding:26px 0;text-align:center;color:var(--mut)}
.toasts{position:fixed;z-index:60;top:16px;right:16px;display:flex;flex-direction:column;gap:10px;width:min(360px,calc(100vw - 32px));pointer-events:none}
.toast{pointer-events:auto;display:flex;align-items:flex-start;gap:10px;background:var(--card);color:var(--fg);border-left:5px solid var(--acc);border-radius:16px;padding:13px 14px;box-shadow:0 10px 30px #0004;font-size:14px;animation:tin .22s ease-out}
.toast.ok{border-left-color:var(--ok)}.toast.bad{border-left-color:var(--bad)}
.toast b{display:block;font-size:13px}.toast.ok b{color:var(--ok)}.toast.bad b{color:var(--bad)}
.toast div{flex:1;min-width:0;overflow-wrap:anywhere}
.toast button{background:transparent;color:var(--mut);padding:0 4px;font-size:18px;line-height:1}
@keyframes tin{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}
.ov{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:18px;background:#0008}
.dlg{background:var(--card);color:var(--fg);border-radius:28px;padding:22px;width:min(420px,100%);box-shadow:0 20px 60px #0006}
.dlg h3{margin:0 0 8px;font-size:18px}
.dlg p{margin:0 0 16px;color:var(--mut);font-size:14px}
.dlg input{width:100%;margin-bottom:16px}
.dlg .row{display:flex;justify-content:flex-end;gap:10px}
.dlg button.no{background:var(--field);color:var(--fg)}
.dlg button.danger{background:var(--bad)}
button.danger{background:var(--bad-s);color:var(--bad)}.dlg button.danger{background:var(--bad);color:#fff}
.bkov{position:fixed;inset:0;z-index:40;display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;background:#0008;overflow-y:auto;overscroll-behavior:contain;animation:bkfade .12s ease-out}
.bkm{background:var(--card);color:var(--fg);border-radius:24px;padding:22px;width:min(760px,100%);box-shadow:0 8px 24px #0005;margin:auto;contain:layout paint;animation:bkpop .14s ease-out}
@keyframes bkfade{from{opacity:0}to{opacity:1}}
@keyframes bkpop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.bkm .dev,.bkrow{content-visibility:auto;contain-intrinsic-size:auto 72px}
.dev[hidden]{display:none}
.bkld{padding:34px 0;text-align:center;color:var(--mut)}
.bkmore{display:block;margin:12px auto 0}
.bkhead{display:flex;align-items:center;gap:16px;margin-bottom:14px}
.bkpic{flex:none;width:84px;height:84px;border-radius:50%;background:var(--acc-s);color:var(--acc);display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:700;overflow:hidden}
.bkpic img,.av img{width:100%;height:100%;object-fit:cover;display:block}
.bkpic .i{width:38px;height:38px}
.bkrow:hover{background:var(--field)}
.dur{display:inline-flex;align-items:center;gap:6px}
.dur input{width:84px}
/* ===== Neon glass look (design C) ===== */
body{background:radial-gradient(circle at 12% -5%,rgba(0,242,255,.16),transparent 42%),radial-gradient(circle at 100% 100%,rgba(255,45,120,.14),transparent 45%),#07080c;background-attachment:fixed}
:root[data-theme=light] body{background:var(--bg)}
button{color:#04161a}
.logo{background:linear-gradient(135deg,#00f2ff,#ff2d78);color:#04161a}
.group,.stat{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.ib{background:rgba(255,255,255,.07)}
.tabs{background:transparent;border-radius:0;box-shadow:none;border-bottom:1px solid var(--line);padding:0;gap:22px}
.tabs button{flex:0 0 auto;background:transparent;border-radius:0;border-bottom:2px solid transparent;padding:12px 2px;color:var(--mut)}
.tabs button.on{background:transparent;color:var(--acc);border-bottom-color:var(--acc)}
.subtabs button{background:rgba(255,255,255,.06);border:1px solid var(--line);box-shadow:none}
.subtabs button.on{background:var(--acc);color:#04161a;border-color:var(--acc)}
input:focus,textarea:focus,select:focus{background:rgba(255,255,255,.1)}
.hint{border:1px solid rgba(0,242,255,.25)}
.dlg,.bkm{border:1px solid rgba(255,255,255,.14)}
.ov,.bkov{background:#000a}
.dlg button.danger{color:#fff}
:root[data-theme=light] .group,:root[data-theme=light] .stat{background:var(--card);border:0;-webkit-backdrop-filter:none;backdrop-filter:none}
:root[data-theme=light] .tabs button.on{color:#2f6fe0}
@media (max-width:560px){.tabs{gap:14px;padding:0}.tabs button{padding:12px 2px;font-size:12.5px}}
.fs{position:relative;margin:0 0 12px}
.fs .i{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--mut);width:18px;height:18px;pointer-events:none}
.fs input{width:100%;padding-left:44px;border-radius:100px}
.fsres{display:none;position:absolute;z-index:30;left:0;right:0;top:calc(100% + 6px);max-height:min(420px,60vh);overflow-y:auto;background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:0 14px 40px #0006;padding:6px}
.fsres.on{display:block}
.fsres button{display:block;width:100%;text-align:left;background:transparent;color:var(--fg);padding:10px 12px;border-radius:12px;font-weight:600;white-space:normal}
.fsres button:hover,.fsres button.hl{background:var(--acc-s);filter:none}
.fsres small{display:block;color:var(--mut);font-weight:400;font-size:12px;margin-top:2px}
.fsres .none{padding:14px;color:var(--mut);text-align:center;font-size:13.5px}
.tabhint{margin:10px 4px 0;color:var(--mut);font-size:12.5px}
.qh{margin:16px 4px 0;font-size:13px;color:var(--mut);font-weight:700}
.qa{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0 6px}
.qa button{display:flex;align-items:center;gap:10px;text-align:left;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid var(--line);color:var(--fg);font-weight:600;font-size:13.5px;white-space:normal}
:root[data-theme=light] .qa button{background:var(--card)}
.qa button .i{color:var(--acc);flex:none}
.qa button:hover{filter:none;border-color:var(--acc)}
@keyframes flashb{0%,100%{box-shadow:0 0 0 0 transparent}30%{box-shadow:0 0 0 3px var(--acc)}}
.flash{animation:flashb 1.6s ease 1;border-radius:14px}
</style></head><body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></symbol><symbol id="i-activity" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></symbol><symbol id="i-download" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></symbol><symbol id="i-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></symbol><symbol id="i-database" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></symbol><symbol id="i-ban" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></symbol><symbol id="i-logout" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></symbol><symbol id="i-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/></symbol><symbol id="i-update" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="16 12 12 8 8 12"/><line x1="12" y1="16" x2="12" y2="8"/></symbol><symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></symbol><symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></symbol><symbol id="i-phone" viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/></symbol><symbol id="i-trash" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14 9 11"/></symbol><symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></symbol><symbol id="i-moon" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></symbol><symbol id="i-auto" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor"/></symbol><symbol id="i-save" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></symbol><symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></symbol><symbol id="i-plus" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></symbol><symbol id="i-key" viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M10.85 12.15 19 4"/><path d="m18 5 3 3"/><path d="m15 8 3 3"/></symbol><symbol id="i-gift" viewBox="0 0 24 24"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></symbol><symbol id="i-eye" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></symbol><symbol id="i-edit" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4z"/></symbol></defs></svg>
<div class="page">
<header class="top">
<span class="logo"><svg class="i"><use href="#i-download"/></svg></span>
<div class="t"><h1>MovieDen <span>Downloader</span></h1><p>Admin dashboard</p></div>
<button class="ib" id="lang" title="Language" style="font-weight:700;font-size:13px">বাং</button>
<button class="ib" id="theme" title="Theme"></button>
<button class="ib" id="logout" title="Logout"><svg class="i"><use href="#i-logout"/></svg></button>
</header>
<div class="fs"><svg class="i"><use href="#i-search"/></svg><input id="fs_q" type="search" autocomplete="off" placeholder="Find a setting (ads, points, ban, backup...)" aria-label="Find a setting"><div class="fsres" id="fs_res"></div></div>
<nav class="tabs" id="tabs">
<button data-tab="main"><svg class="i"><use href="#i-grid"/></svg>Overview</button>
<button data-tab="upd"><svg class="i"><use href="#i-update"/></svg>App update</button>
<button data-tab="pop"><svg class="i"><use href="#i-bell"/></svg>Popup</button>
<button data-tab="push"><svg class="i"><use href="#i-bell"/></svg>Push</button>
<button data-tab="ads"><svg class="i"><use href="#i-activity"/></svg>Ads</button>
<button data-tab="rew"><svg class="i"><use href="#i-check"/></svg>Rewards</button>
<button data-tab="offers"><svg class="i"><use href="#i-gift"/></svg>Offers</button>
<button data-tab="bk"><svg class="i"><use href="#i-database"/></svg>Backup</button>
<button data-tab="rev"><svg class="i"><use href="#i-check"/></svg>Reviews</button>
<button data-tab="fb"><svg class="i"><use href="#i-download"/></svg>Facebook</button>
<button data-tab="crash"><svg class="i"><use href="#i-activity"/></svg>Crashes</button>
</nav>
<p class="tabhint" id="tabhint"></p>
<div class="tab" id="tab-main">
<p class="qh">What do you want to do?</p>
<div class="qa">
<button type="button" data-go="ads||#fr_start"><svg class="i"><use href="#i-clock"/></svg>Start ad-free time</button>
<button type="button" data-go="rew|find|#sub-find h2"><svg class="i"><use href="#i-check"/></svg>Give or take points</button>
<button type="button" data-go="push||#pm_send"><svg class="i"><use href="#i-bell"/></svg>Send push notification</button>
<button type="button" data-go="upd||#a_save"><svg class="i"><use href="#i-update"/></svg>Publish app update</button>
<button type="button" data-go="main||#q"><svg class="i"><use href="#i-ban"/></svg>Ban or delete a user</button>
<button type="button" data-go="rew|promo|#sub-promo h2"><svg class="i"><use href="#i-gift"/></svg>Add promo code</button>
<button type="button" data-go="ads||#ad_preview"><svg class="i"><use href="#i-eye"/></svg>Watch button and video preview</button>
<button type="button" data-go="offers||#of_title"><svg class="i"><use href="#i-gift"/></svg>Add an offer</button>
<button type="button" data-go="bk||"><svg class="i"><use href="#i-database"/></svg>Backup and devices</button>
</div>
<div class="grid" id="totals"></div>
<div id="keysbox" style="display:none">
<h2><svg class="i"><use href="#i-key"/></svg>Telegram API keys <span class="mut">(set once, the app needs one to start)</span></h2>
<div class="group">
<p class="hint">Add as many keys as you like. If Telegram rejects a key on a phone, that phone automatically gets another active key.</p>
<div class="list" id="keys"></div>
<div class="inline" style="margin-top:14px">
<input id="nid" placeholder="api_id" style="flex:1 1 120px;min-width:0">
<input id="nhash" placeholder="api_hash" style="flex:2 1 200px;min-width:0">
<button id="addkey"><svg class="i"><use href="#i-plus"/></svg>Add key</button>
</div>
</div>
</div>
</div>
<div class="tab" id="tab-ads">
<h2><svg class="i"><use href="#i-clock"/></svg>Ad-free time <span class="mut">(countdown shown in the app)</span></h2>
<div class="group">
<p class="hint">Switch ALL ads off for a while. Users see a countdown on the home page and the download page, and the ads come back by themselves when it reaches zero. Press Start and it works at once (phones pick it up within about 2 minutes).</p>
<p id="fr_state" style="font-weight:700"></p>
<p><label class="f" for="fr_text">Message shown with the countdown <span class="mut">(optional, max 60 letters)</span></label>
<input class="full" id="fr_text" maxlength="60" placeholder="Ad-free time"></p>
<p style="margin-bottom:6px"><label class="f">Ads stay OFF for</label></p>
<div class="inline">
<label class="dur"><input id="fr_d" type="number" min="0" placeholder="0"><span class="mut">days</span></label>
<label class="dur"><input id="fr_h" type="number" min="0" placeholder="0"><span class="mut">hours</span></label>
<label class="dur"><input id="fr_m" type="number" min="0" placeholder="0"><span class="mut">min</span></label>
</div>
<p style="margin-top:14px"><label class="f" for="fr_until">Or stay OFF until this date and time</label>
<input class="full" id="fr_until" type="datetime-local"></p>
<p class="note" id="fr_sum" style="margin-bottom:12px"></p>
<p class="note" style="margin-bottom:12px">Press <b>Start ad-free time</b>, or fill the boxes and press the main <b>Save</b> in the Ads box below: both start it.</p>
<div class="inline"><button class="fr_chip" data-m="15">15 min</button> <button class="fr_chip" data-m="30">30 min</button> <button class="fr_chip" data-m="60">1 hour</button> <button class="fr_chip" data-m="180">3 hours</button> <button class="fr_chip" data-m="1440">1 day</button></div>
<div class="inline" style="margin-top:14px"><button id="fr_start"><svg class="i"><use href="#i-clock"/></svg>Start ad-free time</button> <button id="fr_stop">Stop now</button> <span id="fr_msg" class="mut"></span></div>
</div>
<h2><svg class="i"><use href="#i-activity"/></svg>Ads <span class="mut">(switches and links)</span></h2>
<div class="group">
<p class="hint">Turn each kind of ad on or off, and change its link. The boxes are already filled with the ad links the app uses today. Press Save: button ads change within about 2 minutes. Pop-under ads change the next time the page is opened. A pop-under link left empty means no pop-under on that page.</p>
<label class="sw"><input type="checkbox" id="sw_site_button"><span>Home page: button ads <span class="mut">(ad buttons, unlock steps)</span></span></label>
<label class="sw"><input type="checkbox" id="sw_site_pop"><span>Home page: pop-under ads</span></label>
<label class="sw"><input type="checkbox" id="sw_dld_button"><span>Download page: button ads <span class="mut">(unlock step 1 and 2)</span></span></label>
<label class="sw"><input type="checkbox" id="sw_dld_pop"><span>Download page: pop-under ads</span></label>
<p style="margin-top:16px"><label class="f" for="ad_direct">Home page: button ad link</label>
<input class="full" id="ad_direct" placeholder="https://..."></p>
<p><label class="f" for="ad_pop">Home page: pop-under script <span class="mut">(.js link)</span></label>
<input class="full" id="ad_pop" placeholder="https://....js"></p>
<p><label class="f" for="ad_unlock">Download page: button ad link <span class="mut">(unlock step 1 and 2)</span></label>
<input class="full" id="ad_unlock" placeholder="https://..."></p>
<p><label class="f" for="ad_dpop">Download page: pop-under script <span class="mut">(.js link, empty = none)</span></label>
<input class="full" id="ad_dpop" placeholder="https://....js"></p>
<p><label class="f" for="ad_preview">Free video preview, in seconds <span class="mut">(0 = no Preview button, -1 = unlimited: the button says Watch Full Movie / Watch Full Series)</span></label>
<input class="full" id="ad_preview" type="number" min="-1" max="3600" placeholder="120"></p>
<p><label class="f" for="ad_preview_ads">Ad on the Preview button <span class="mut">(how many taps: each tap opens the ad, the tap after the last one plays the preview. 0 = no ad, Preview plays at once; 4 = 4 taps with an ad, the 5th plays; max 20; no taps needed while ad-free time runs; the ad is the Home page button ad link)</span></label>
<input class="full" id="ad_preview_ads" type="number" min="0" max="20" placeholder="4"></p>
<div class="inline" style="margin-top:18px"><button id="ad_save"><svg class="i"><use href="#i-save"/></svg>Save</button> <button id="ad_reset">Reset everything to built-in</button> <span id="ad_msg" class="mut"></span></div>
<p class="note" id="ad_state"></p>
<p class="note">Only https:// links work. Reset puts back the built-in links, turns every switch on and stops the ad-free time. The ad-blocker check in the app still tests the original pop-under address, so keep using the same ad network, or tell me to update that check.</p>
</div>
</div>
<div class="tab" id="tab-rew">
<h2><svg class="i"><use href="#i-check"/></svg>Rewards <span class="mut">(watch ads, earn points, get an ad-free coupon)</span></h2>
<nav class="subtabs" id="subtabs">
<button type="button" data-sub="earn">Earn &amp; coupons</button>
<button type="button" data-sub="loan">Loan</button>
<button type="button" data-sub="daily">Daily &amp; check-in</button>
<button type="button" data-sub="share">Invite &amp; sharing</button>
<button type="button" data-sub="promo">Promo &amp; sell</button>
<button type="button" data-sub="find">Find user</button>
<button type="button" data-sub="uses">Coupon uses</button>
<button type="button" data-sub="hist">Points history</button>
<button type="button" data-sub="xfer">Share requests</button>
<button type="button" data-sub="vault">Vault reset</button>
</nav>
<div class="sub" id="sub-earn">
<div class="group">
<p class="hint">People watch an ad in the app and get points. When they have enough points they get a coupon, and the coupon gives them ad-free time on their phone. Everything is counted here on the server. Press Save and phones pick it up within about 30 seconds.</p>
<label class="sw"><input type="checkbox" id="rw_on"><span>Rewards are ON <span class="mut">(shows the "Free ad-free time" button in the app)</span></span></label>
<p style="margin-top:16px"><label class="f" for="rw_points">Points for one watched ad</label>
<input class="full" id="rw_points" type="number" min="1" value="10"></p>
<p><label class="f" for="rw_watch">Seconds the person must wait after the ad opens <span class="mut">(points come after this, 5 - 120)</span></label>
<input class="full" id="rw_watch" type="number" min="1" value="15"></p>
<p><label class="f" for="rw_cool">Pause between two ads (seconds)</label>
<input class="full" id="rw_cool" type="number" min="0" value="60"></p>
<p><label class="f" for="rw_cap">Most ads per phone per day <span class="mut">(0 = no limit)</span></label>
<input class="full" id="rw_cap" type="number" min="0" value="20"></p>
<p style="margin-bottom:6px"><label class="f">Packages <span class="mut">(the user picks one: points needed = ad-free time you give, in days, hours and minutes)</span></label></p>
<div id="rw_packs"></div>
<p><button type="button" id="rw_addpack" style="background:var(--field);color:var(--fg)">+ Add package</button></p>
<p class="note">Discount: type a percent (1 to 99) and an end time. The user pays fewer points, sees the normal points crossed out and a countdown timer. When the time is over the normal points come back by itself. Empty end time = no timer. 0 = no discount.</p>
<p><label class="f" for="rw_days">An unused coupon stays valid for (days) <span class="mut">(0 = never expires)</span></label>
<input class="full" id="rw_days" type="number" min="0" value="7"></p>
<p><label class="f" for="rw_url">Reward ad link <span class="mut">(optional, empty = the home page button ad link from the Ads tab)</span></label>
<input class="full" id="rw_url" placeholder="https://..."></p>
<p class="note">Points and coupons belong to one phone and cannot be shared. A coupon used while ad-free time is already running adds its minutes on top. A new rule (for example a different coupon price) applies to the next coupon; coupons that are already made keep their minutes.</p>
</div>
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-check"/></svg>Stop a running ad-free time <span class="mut">(the person ends it before it is over)</span></h2>
<label class="sw"><input type="checkbox" id="rw_stop_on" checked><span>The person can stop it <span class="mut">(shows a "Stop ad-free time" button while an ad-free time runs. OFF = no button)</span></span></label>
<p style="margin-top:14px"><label class="f" for="rw_stop_fee">Charge in points <span class="mut">(taken when he stops. 0 = free. If he has fewer points, he cannot stop)</span></label>
<input class="full" id="rw_stop_fee" type="number" min="0" value="0"></p>
<label class="sw"><input type="checkbox" id="rw_stop_refund"><span>Give back the part he did not use as points <span class="mut">(same as when you cancel a coupon: only the used time is charged, the rest of the coupon price comes back. OFF = the time that is left is lost)</span></span></label>
</div>
</div>
<div class="sub" id="sub-loan">
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-check"/></svg>Points loan <span class="mut">(borrow now, pay back from the next points earned)</span></h2>
<label class="sw"><input type="checkbox" id="rw_loan_on"><span>Loans are ON <span class="mut">(shows a "Borrow points" button in the app)</span></span></label>
<p style="margin-top:14px"><label class="f" for="rw_loan_amt">Most points one person can borrow <span class="mut">(the "Borrow" button gives this much. When a pack costs more than the person has, the app lends only the missing points, never more than this)</span></label>
<input class="full" id="rw_loan_amt" type="number" min="1" value="50"></p>
<p><label class="f" for="rw_loan_fee">Charge in percent <span class="mut">(20 = borrow 100, pay back 120; taken automatically from the points the person earns next, one loan at a time)</span></label>
<input class="full" id="rw_loan_fee" type="number" min="0" value="20"></p>
<p class="note" id="rw_loan_sum"></p>
</div>
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-check"/></svg>Help the person pay back faster <span class="mut">(all optional)</span></h2>
<p><label class="f" for="rw_loan_cut">Share of EVERY earning that goes to the loan first, in percent <span class="mut">(100 = all of it until the loan is paid. Used for ads, daily claim, check-in, app update reward and promo codes. 0 = nothing is taken automatically)</span></label>
<input class="full" id="rw_loan_cut" type="number" min="0" max="100" value="100"></p>
<p><label class="f" for="rw_loan_days">Days to pay back <span class="mut">(0 = no due date. The app shows the date and the days left)</span></label>
<input class="full" id="rw_loan_days" type="number" min="0" value="0"></p>
<p><label class="f" for="rw_loan_late">Late charge in percent <span class="mut">(added once to what is still owed when the due date passes. 0 = none. Needs a due date)</span></label>
<input class="full" id="rw_loan_late" type="number" min="0" value="0"></p>
<label class="sw"><input type="checkbox" id="rw_loan_auto"><span>After the due date, take the saved points for the loan <span class="mut">(also the points earned later, until it is paid back)</span></span></label>
<p class="note">These rules apply to loans taken after you save. A loan that is already running keeps no due date.</p>
</div>
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-check"/></svg>Pay in installments (EMI) <span class="mut">(optional, up to 4 plans)</span></h2>
<p class="note" style="margin-top:0">The person picks a plan when he borrows (or pays everything at once). Each row: how many installments, days between them, and an <b>extra charge in percent</b> added on top of the loan charge. Leave Installments empty to switch a plan off.</p>
<div class="mut" style="display:flex;gap:8px;margin-bottom:4px;font-size:12px"><span style="flex:1">Installments</span><span style="flex:1">Days between</span><span style="flex:1">Extra charge %</span></div>
<div style="display:flex;gap:8px;margin-bottom:8px">
<input class="full" id="rw_emi_n1" type="number" min="0" max="36" placeholder="Installments" aria-label="Plan 1 installments">
<input class="full" id="rw_emi_d1" type="number" min="1" max="365" placeholder="Days between" aria-label="Plan 1 days between installments">
<input class="full" id="rw_emi_f1" type="number" min="0" placeholder="Extra charge %" aria-label="Plan 1 extra charge percent">
</div>
<div style="display:flex;gap:8px;margin-bottom:8px">
<input class="full" id="rw_emi_n2" type="number" min="0" max="36" placeholder="Installments" aria-label="Plan 2 installments">
<input class="full" id="rw_emi_d2" type="number" min="1" max="365" placeholder="Days between" aria-label="Plan 2 days between installments">
<input class="full" id="rw_emi_f2" type="number" min="0" placeholder="Extra charge %" aria-label="Plan 2 extra charge percent">
</div>
<div style="display:flex;gap:8px;margin-bottom:8px">
<input class="full" id="rw_emi_n3" type="number" min="0" max="36" placeholder="Installments" aria-label="Plan 3 installments">
<input class="full" id="rw_emi_d3" type="number" min="1" max="365" placeholder="Days between" aria-label="Plan 3 days between installments">
<input class="full" id="rw_emi_f3" type="number" min="0" placeholder="Extra charge %" aria-label="Plan 3 extra charge percent">
</div>
<div style="display:flex;gap:8px;margin-bottom:8px">
<input class="full" id="rw_emi_n4" type="number" min="0" max="36" placeholder="Installments" aria-label="Plan 4 installments">
<input class="full" id="rw_emi_d4" type="number" min="1" max="365" placeholder="Days between" aria-label="Plan 4 days between installments">
<input class="full" id="rw_emi_f4" type="number" min="0" placeholder="Extra charge %" aria-label="Plan 4 extra charge percent">
</div>
<p class="note" id="rw_emi_sum"></p>
<p class="note">With a plan, points earned are <b>not</b> taken automatically; the person pays each installment (or everything at once any time). "Late charge" is added for every installment not paid in time, and "take the saved points" takes only the installment that is overdue.</p>
</div>
</div>
<div class="sub" id="sub-daily">
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-check"/></svg>Daily point Claim <span class="mut">(download movies, claim free points)</span></h2>
<p class="hint">Make steps, for example: 1 movie = 5 points, 5 movies = 10 points, 10 movies = 25 points. The user presses Claim for each step he reaches, once a day per step. A movie is counted only when its download is completely finished and saved, and the same movie is counted once a day. The day changes at midnight Bangladesh time. No steps = the feature is off. It works only while "Rewards are ON" above is ON and you pressed Save.</p>
<div id="rw_tiers"></div>
<p><button type="button" id="rw_addtier" style="background:var(--field);color:var(--fg)">+ Add step</button></p>
<h2 style="font-size:15px;margin-top:24px"><svg class="i"><use href="#i-clock"/></svg>Daily check-in streak <span class="mut">(open the app on days in a row, the bonus grows)</span></h2>
<label class="sw"><input type="checkbox" id="rw_ci_on"><span>Check-in is ON <span class="mut">(a popup gives the points the first time the app is opened each day. Rewards must be ON too)</span></span></label>
<p class="hint" style="margin-top:12px">Day 1 gives the first number. Every next day in a row gives more. If the user misses a day, the streak starts again from day 1. The day changes at midnight Bangladesh time.</p>
<p><label class="f" for="rw_ci_base">Points on day 1</label>
<input class="full" id="rw_ci_base" type="number" min="1" value="5"></p>
<p><label class="f" for="rw_ci_step">More points for each next day in a row</label>
<input class="full" id="rw_ci_step" type="number" min="0" value="2"></p>
<p><label class="f" for="rw_ci_max">Most points for one day <span class="mut">(0 = no limit)</span></label>
<input class="full" id="rw_ci_max" type="number" min="0" value="0"></p>
<p class="note" id="rw_ci_sum"></p>
</div>
</div>
<div class="sub" id="sub-share">
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-users"/></svg>Point sharing: service charge <span class="mut">(taken from the sender when he shares points)</span></h2>
<p class="hint">The sender pays the charge on top, so the friend always gets exactly the points the sender typed. Example: charge 5% and sender sends 100 = 105 points leave the sender, the friend gets 100. If you reject a request or the sender undoes it, the charge goes back too. The user sees the charge before he confirms. Both 0 = no charge.</p>
<p><label class="f" for="rw_fee_pct">Service charge in percent <span class="mut">(0 - 100, whole number)</span></label>
<input class="full" id="rw_fee_pct" type="number" min="0" max="100" value="0"></p>
<p><label class="f" for="rw_fee_min">Smallest service charge in points <span class="mut">(for small amounts, 0 = none)</span></label>
<input class="full" id="rw_fee_min" type="number" min="0" value="0"></p>
<p><label class="f" for="rw_fee_free">Free up to (points) <span class="mut">(sending this many points or less has no charge; 0 = every amount is charged)</span></label>
<input class="full" id="rw_fee_free" type="number" min="0" value="0"></p>
<p class="note" id="rw_fee_sum"></p>
<h2 style="font-size:15px;margin-top:24px"><svg class="i"><use href="#i-plus"/></svg>Invite a friend <span class="mut">(both get points)</span></h2>
<label class="sw"><input type="checkbox" id="rw_ref_on"><span>Invites are ON <span class="mut">(shows an "Invite friends" button in the app. Rewards must be ON too)</span></span></label>
<p class="hint" style="margin-top:12px">A user shows his own 4-digit code to a friend. The friend types it in the app once. Then both get points. One phone can type a friend's code only once, and not its own code.</p>
<p><label class="f" for="rw_ref_inv">Points for the user who invited</label>
<input class="full" id="rw_ref_inv" type="number" min="0" value="0"></p>
<p><label class="f" for="rw_ref_fr">Points for the friend who typed the code</label>
<input class="full" id="rw_ref_fr" type="number" min="0" value="0"></p>
<p><label class="f" for="rw_ref_max">Most friends one user can invite <span class="mut">(0 = no limit)</span></label>
<input class="full" id="rw_ref_max" type="number" min="0" value="0"></p>
<p><label class="f" for="rw_ref_link">Download link for the invite message <span class="mut">(added to the Telegram / share message. Empty = no link)</span></label>
<input class="full" id="rw_ref_link" type="url" placeholder="https://..." maxlength="300"></p>
</div>
</div>
<div class="sub" id="sub-promo">
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-plus"/></svg>Promo codes <span class="mut">(free points: the user types the code in the app)</span></h2>
<div class="inline">
<input id="pm_code" style="width:140px" maxlength="20" placeholder="CODE (e.g. EID50)">
<input id="pm_pts" style="width:100px" type="number" min="1" placeholder="Points">
<input id="pm_max" style="width:110px" type="number" min="0" placeholder="Max users" title="0 = no limit">
<input id="pm_days" style="width:110px" type="number" min="0" placeholder="Valid days" title="0 = never ends">
<button type="button" id="pm_add"><svg class="i"><use href="#i-plus"/></svg>Add code</button> <span id="pm_msg" class="mut"></span></div>
<p class="note">Max users 0 = anyone can use it. Valid days 0 = the code never ends. One phone can use one code only once.</p>
<div id="pm_list"></div>
<h2 style="font-size:15px;margin-top:24px"><svg class="i"><use href="#i-plus"/></svg>Sell points <span class="mut">(the user sends a request, you talk to him and approve or reject)</span></h2>
<label class="sw"><input type="checkbox" id="sl_on"><span>Selling is ON <span class="mut">(shows a "Buy points" button in the Rewards window. Rewards must be ON too)</span></span></label>
<div id="sl_packs"></div>
<p><button type="button" id="sl_add" style="background:var(--field);color:var(--fg)">+ Add points package</button></p>
<p class="note">Discount: type a percent (1 to 99) and an end time. The app shows the new price, the old price crossed out and a countdown timer. When the time is over the normal price comes back by itself. Empty end time = no timer. 0 = no discount.</p>
<p><label class="f" for="sl_ofname">Offer name <span class="mut">(shown at the top of the Buy points window in the app while a discount or limited offer of these packages is running, for example: Eid Offer. Empty = no label)</span></label>
<input class="full" id="sl_ofname" maxlength="30" placeholder="Eid Offer"></p>
<p style="margin:14px 0 6px"><label class="f">Limited offers <span class="mut">(extra packages that exist only for a short time, for example MORE points for the same or LOWER price. They show on top with a timer and disappear by themselves)</span></label></p>
<div id="sl_ltd"></div>
<p><button type="button" id="sl_addltd" style="background:var(--field);color:var(--fg)">+ Add limited offer</button></p>
<p><label class="f" for="sl_info">Message for the user <span class="mut">(optional, shown in the Buy points window, for example: Send your request, then message me on Telegram with the request number)</span></label>
<input class="full" id="sl_info" maxlength="300" placeholder="What the user should do after sending the request"></p>
<p><label class="f" for="sl_link">Contact link <span class="mut">(shows a "Contact admin" button: a Telegram or WhatsApp link)</span></label>
<input class="full" id="sl_link" placeholder="https://t.me/..."></p>
<div class="inline" style="margin-top:12px"><button id="sl_save"><svg class="i"><use href="#i-save"/></svg>Save selling</button> <span id="sl_msg" class="mut"></span></div>
<p class="note" id="sl_stats"></p>
<h2 style="font-size:15px;margin-top:18px"><svg class="i"><use href="#i-check"/></svg>Point orders <span class="mut" id="sl_count"></span></h2>
<p class="note">The user sends a request and contacts you himself (use the contact link above). The request number (#) is shown to him in the app. After you agree on the payment, press the green button to add the points, or the grey button to reject the request.</p>
<div id="sl_orders"></div>
<p><button type="button" id="sl_clear" class="danger"><svg class="i"><use href="#i-trash"/></svg>Clear finished requests</button> <span class="mut">(approved and rejected ones; waiting requests stay)</span></p>
</div>
</div>
<div class="sub" id="sub-find">
<div class="group">
<h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-search"/></svg>Find a user: give or take points <span class="mut">(works at once, no Save needed)</span></h2>
<p class="hint">Type the user's 4-digit code (he sees it in the app: Point history &amp; share point &gt; Share points) or the start of his user id (6 letters or more, as shown in the other tabs). Then type the points and press Give or Take. Every change is written to the Points history.</p>
<div class="inline"><input id="uf_q" name="user_find" type="search" autocomplete="off" spellcheck="false" maxlength="40" placeholder="4-digit code or user id" style="flex:1;min-width:160px"><button type="button" id="uf_go"><svg class="i"><use href="#i-search"/></svg>Find</button></div>
<div id="uf_res" style="margin-top:10px"></div>
</div>
</div>
<div class="sub" id="sub-uses">
<h2 style="margin-top:14px"><svg class="i"><use href="#i-check"/></svg>Coupon uses <span class="mut" id="rw_ucount"></span></h2>
<div class="group">
<p class="hint">Every time a user uses a coupon to start ad-free time, one line is added here (newest first, last 50). Removed coupons are not listed.</p>
<div class="inline" style="margin-bottom:12px"><button type="button" id="cu_refresh"><svg class="i"><use href="#i-clock"/></svg>Refresh</button>
<button type="button" id="cu_clear" class="danger"><svg class="i"><use href="#i-trash"/></svg>Clear all</button></div>
<h3 style="margin:6px 0 8px">Running now <span class="mut" id="rw_rcount"></span></h3>
<p class="hint">Users whose ad-free time is running. <b>Cancel</b> stops it now: the time already used is charged, the unused time is given back to the user as points (rounded down). If the user stacked more than one coupon, all running ones are cancelled together.</p>
<div id="rw_running" style="margin-bottom:16px"></div>
<h3 style="margin:6px 0 8px">Used coupons</h3>
<div id="rw_uses"></div>
</div>
</div>
<div class="sub" id="sub-hist">
<h2 style="margin-top:14px"><svg class="i"><use href="#i-clock"/></svg>Points history <span class="mut">(every point earned or spent, all users)</span></h2>
<div class="group">
<p class="hint">Each time a user earns points from an ad, buys a package with points or borrows points, one line is added here. Lines start from the day this feature went live.</p>
<div class="inline" style="margin-bottom:12px">
<select id="hs_kind"><option value="">All</option><option value="earn">Earned</option><option value="redeem">Redeemed (bought)</option><option value="refund">Coupon removed (refund)</option><option value="stop">Ad-free time stopped</option><option value="bonus">Daily point Claim</option><option value="loan">Loan</option><option value="repay">Loan paid back</option><option value="buy">Bought with money</option><option value="promo">Promo code</option><option value="send">Points sent</option><option value="send_back">Send returned</option><option value="receive">Points received</option><option value="checkin">Daily check-in</option><option value="update">App update reward</option><option value="referral">Invite a friend</option><option value="admin">Admin gave / took</option></select>
<input id="hs_q" name="history_search" type="search" autocomplete="off" spellcheck="false" placeholder="Search by user id (start of id)" style="flex:1;min-width:140px">
<button id="hs_go"><svg class="i"><use href="#i-search"/></svg>Search</button>
<button type="button" id="hs_clear" class="danger"><svg class="i"><use href="#i-trash"/></svg>Clear all</button>
</div>
<p class="note" id="hs_sum"></p>
<div id="hs_list"></div>
<p><button type="button" id="hs_more" style="display:none;background:var(--field);color:var(--fg)">Load more</button></p>
</div>
</div>
<div class="sub" id="sub-xfer">
<h2 style="margin-top:14px"><svg class="i"><use href="#i-users"/></svg>Point sharing <span class="mut" id="xf_count"></span></h2>
<div class="group">
<p class="hint">A user sends points to another user with that user's 4-digit code. The sender's points are held at once. Approve = the points go to the receiver. Reject = the points go back to the sender. The sender can also undo a waiting request himself until you approve it. Name and picture are shown only when the user set them in the app.</p>
<p class="note" id="xf_stats"></p>
<div id="xf_list"></div>
<p><button type="button" id="xf_clear" class="danger"><svg class="i"><use href="#i-trash"/></svg>Clear finished</button> <span class="mut">(approved, rejected and undone ones; waiting requests stay)</span></p>
</div>
</div>
<div class="sub" id="sub-vault">
<h2 style="margin-top:14px"><svg class="i"><use href="#i-eye"/></svg>Private: screenshots</h2>
<div class="group">
<p class="hint">Screenshots and screen recording are blocked inside MovieDen Private (and when a locked file is open). Turn the switch ON to allow them for everyone. For one phone only, use the screen button on that user in the Users list: it cycles Follow switch, Allowed, Blocked. A phone's own setting wins over this switch. The app picks the new setting up the next time Private is opened.</p>
<label class="sw"><input type="checkbox" id="vs_on"><span>Allow screenshots in Private <span class="mut">(OFF = blocked)</span></span></label>
<div class="inline" style="margin-top:12px"><button type="button" id="vs_save"><svg class="i"><use href="#i-save"/></svg>Save</button></div>
</div>
<h2 style="margin-top:14px"><svg class="i"><use href="#i-eye"/></svg>App: screenshots</h2>
<div class="group">
<p class="hint">Turn the switch ON to block screenshots and screen recording in the WHOLE app (every screen). OFF = allowed. For one phone only, use the grid button on that user in the Users list: it cycles Follow switch, Blocked, Allowed. A phone's own setting wins over this switch. MovieDen Private has its own switch above. The app picks the new setting up when it is opened or comes to the front.</p>
<label class="sw"><input type="checkbox" id="as_on"><span>Block screenshots in the app <span class="mut">(OFF = allowed)</span></span></label>
<div class="inline" style="margin-top:12px"><button type="button" id="as_save"><svg class="i"><use href="#i-save"/></svg>Save</button></div>
</div>
<h2 style="margin-top:14px"><svg class="i"><use href="#i-key"/></svg>Locked files: PIN reset <span class="mut" id="vr_count"></span></h2>
<div class="group">
<p class="hint">A user who set a PIN for his Locked files and forgot it cannot reset it himself. He taps "Forgot PIN" in the app and his request shows here (or he contacts you directly). First make sure it is really the owner of the phone (ask something only he knows). Then press the green button: a 6-digit code is made. Tell him the code; he types it in the app and the PIN is removed (his locked files stay). The code works once and for 24 hours.</p>
<div class="inline"><input id="vr_q" name="vault_user" type="search" autocomplete="off" spellcheck="false" maxlength="40" placeholder="4-digit code or user id (for a user who called you)" style="flex:1;min-width:160px"><button type="button" id="vr_go"><svg class="i"><use href="#i-key"/></svg>Make a code</button></div>
<div id="vr_list" style="margin-top:12px"></div>
</div>
</div>
<div class="group" id="rw_savebar" style="margin-top:14px">
<div class="inline" style="margin-top:18px"><button id="rw_save"><svg class="i"><use href="#i-save"/></svg>Save</button> <span id="rw_msg" class="mut"></span></div>
<p class="note" id="rw_stats"></p>
</div>
</div>
<div class="tab" id="tab-offers">
<h2><svg class="i"><use href="#i-gift"/></svg>Offers <span class="mut">(shown to every user in the app: Settings &gt; My offer)</span></h2>
<div class="group" style="display:none">
<h2 style="font-size:15px;margin-top:0" id="of_head"><svg class="i"><use href="#i-plus"/></svg>Add an offer</h2>
<input type="hidden" id="of_id" value="">
<div class="row2">
<div><label class="f" for="of_title">Title</label>
<input class="full" id="of_title" maxlength="80" placeholder="e.g. Eid special: double points"></div>
<div><label class="f" for="of_badge">Small label <span class="mut">(optional)</span></label>
<input class="full" id="of_badge" maxlength="20" placeholder="e.g. 50% OFF"></div>
</div>
<p><label class="f" for="of_details">Details <span class="mut">(shown under the title)</span></label>
<textarea class="full" id="of_details" rows="4" maxlength="1000" placeholder="Write what the user gets and how to get it"></textarea></p>
<div class="row2">
<div><label class="f" for="of_code">Code <span class="mut">(optional, the user can copy it. Make it in Rewards &gt; Promo &amp; sell if it gives points)</span></label>
<input class="full" id="of_code" maxlength="40" placeholder="e.g. EID50"></div>
<div><label class="f" for="of_sort">Order <span class="mut">(smaller number = higher in the list)</span></label>
<input class="full" id="of_sort" type="number" placeholder="0"></div>
</div>
<div class="row2">
<div><label class="f" for="of_url">Link <span class="mut">(optional, https://...)</span></label>
<input class="full" id="of_url" placeholder="https://t.me/yourchannel"></div>
<div><label class="f" for="of_btn">Link button text <span class="mut">(optional)</span></label>
<input class="full" id="of_btn" maxlength="30" placeholder="Open link"></div>
</div>
<div class="row2">
<div><label class="f" for="of_start">Start <span class="mut">(empty = right now)</span></label>
<input class="full" type="datetime-local" id="of_start"></div>
<div><label class="f" for="of_end">End <span class="mut">(empty = never ends)</span></label>
<input class="full" type="datetime-local" id="of_end"></div>
</div>
<div class="inline" style="margin-top:14px"><button type="button" id="of_save"><svg class="i"><use href="#i-save"/></svg>Save offer</button> <button type="button" id="of_cancel" style="background:var(--field);color:var(--fg);display:none">Cancel edit</button> <span id="of_msg" class="mut"></span></div>
<p class="note">A new offer is ON at once. Users see it the next time they open Settings (the app asks the server again every time). Turn an offer off with the grey button, or it ends by itself at the End time.</p>
</div>
<div class="group"><h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-gift"/></svg>Free time packages <span class="mut">(shown in the app in Settings &gt; My offer, with an Activate button)</span></h2>
<p class="note">Add them like normal packages: name, points, and the ad-free time in days, hours and minutes. Set an end time to make it a timed offer (it hides by itself), or leave it empty to keep it until you remove it. At least one normal package must be saved in Rewards first.</p>
<div id="rw_ltd"></div>
<p><button type="button" id="rw_addltd" style="background:var(--field);color:var(--fg)">+ Add package</button></p>
<div class="inline" style="margin-top:10px"><button type="button" id="mo_save"><svg class="i"><use href="#i-save"/></svg>Save packages</button> <span id="mo_msg" class="mut"></span></div>
</div>
<div class="group" style="display:none"><h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-gift"/></svg>All offers <span class="mut" id="of_count"></span></h2>
<div id="of_list"></div></div>
</div>
<div class="tab" id="tab-bk">
<h2><svg class="i"><use href="#i-database"/></svg>Profile &amp; auto backup <span class="mut">(every user sets a name, photo and phone number / email once, then the backup runs by itself)</span></h2>
<div class="group">
<label class="sw"><input type="checkbox" id="bk_en"><span>Backup ON <span class="mut">(turn off to hide it in the app)</span></span></label>
<label class="sw"><input type="checkbox" id="bk_force"><span>Profile setup is required <span class="mut">(the app asks for name, photo and phone number / email when it is opened and cannot be used until it is done. OFF = the user can press Skip and is asked again after 12 hours)</span></span></label>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="bk_lim">Phones per account <span class="mut">(0 = no limit)</span></label>
<input class="full" id="bk_lim" type="number" min="0" max="50" placeholder="2"></div>
<div><label class="f" for="bk_act">When the limit is full</label>
<select class="full" id="bk_act"><option value="block">Refuse the new phone (remove an old one here)</option><option value="replace">Log out the oldest phone automatically</option></select></div>
</div>
<div class="inline" style="margin-top:16px"><button type="button" id="bk_save"><svg class="i"><use href="#i-save"/></svg>Save</button> <span id="bk_msg" class="mut"></span></div>
<p class="note">Backup is automatic, nobody has to press anything: the app saves by itself when something changes and when it is closed. Saved for every account: points, coupons, invites, check-in streak (kept on this server), plus the app history, watch progress, profile name and picture, language and theme. On a new phone the user types the same phone number / email in the profile setup and everything comes back. The downloaded files themselves stay on the old phone. Click an account below to see all its details.</p>
</div>
<div class="bkov" id="bk_modal" style="display:none"><div class="bkm" id="bk_detail" role="dialog" aria-modal="true"></div></div>
<h2><svg class="i"><use href="#i-users"/></svg>Backup accounts <span class="mut" id="bk_count"></span></h2>
<div class="group">
<div class="search"><svg class="i"><use href="#i-search"/></svg><input id="bk_q" name="backup_search" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Search name / phone number / email"></div>
<div class="list" id="bk_list"></div>
</div>
</div>
<div class="tab" id="tab-rev">
<h2><svg class="i"><use href="#i-check"/></svg>Movie ratings &amp; reactions <span class="mut" id="rv_tot"></span></h2>
<div class="group">
<p class="hint">Stars (1-5) and one reaction per user: Good, Bad or Love. The most voted movies are on top.</p>
<div class="list" id="rv_movies"></div>
</div>
<h2><svg class="i"><use href="#i-users"/></svg>Latest comments <span class="mut">(hide, delete, or block the writer)</span></h2>
<div class="group">
<p class="hint">Blocking a writer hides all of that phone's comments and stops new ones. The phone can still use the app and download.</p>
<div class="list" id="rv_list"></div>
</div>
</div>
<div class="tab" id="tab-fb">
<h2><svg class="i"><use href="#i-download"/></svg>Facebook downloader <span class="mut">(update all phones at once)</span></h2>
<div class="group">
<p class="hint">The Facebook and TikTok downloader (yt-dlp, the same engine for both) must be updated when Facebook or TikTok changes something and downloads start to fail. Press <b>Update all phones now</b>: every phone updates the downloader by itself the next time the app is open, with no new APK. Users can download from a Facebook or TikTok share link (Share > MovieDen) or by pasting the link in the app at any time.</p>
<div class="list" id="fb_stats"></div>
<p style="margin-top:12px"><label class="f" for="fb_ch">Update channel <span class="mut">(Stable is the safe choice. Use Nightly only if Stable does not fix the problem)</span></label>
<select class="full" id="fb_ch"><option value="stable">Stable (recommended)</option><option value="nightly">Nightly (newest fixes)</option><option value="master">Master (latest code)</option></select></p>
<label class="sw"><input type="checkbox" id="fb_wifi"><span>Wi-Fi only <span class="mut">(OFF = phones also update on mobile data. The update is only a few MB)</span></span></label>
<div class="inline" style="margin-top:14px"><button type="button" id="fb_push"><svg class="i"><use href="#i-update"/></svg>Update all phones now</button> <button type="button" id="fb_save"><svg class="i"><use href="#i-save"/></svg>Save settings only</button> <span id="fb_msg" class="mut"></span></div>
<p class="note">Update all phones now = every phone installs the downloader once. Phones that are offline update when they open the app next time. The numbers above show how many phones have finished.</p>
</div>
</div>
<div class="tab" id="tab-crash">
<h2><svg class="i"><use href="#i-activity"/></svg>App crashes <span class="mut" id="cr_tot"></span></h2>
<div class="group">
<p class="hint">Every crash is sent by the phone the next time the app opens. The same crash is grouped into one line with a counter. Class names are shortened in release builds: open the build's mapping.txt (GitHub Actions run, Artifacts) and retrace to read them.</p>
<div class="inline" style="margin-bottom:10px"><button type="button" id="cr_refresh">Refresh</button> <button type="button" id="cr_clear">Clear all</button></div>
<div class="list" id="cr_list"></div>
</div>
</div>
<div class="tab" id="tab-push">
<h2><svg class="i"><use href="#i-bell"/></svg>Push notification <span class="mut">(shows in the phone's notification bar, even when the app is closed)</span></h2>
<div class="group">
<div class="row2">
<div><label class="f" for="pm_title">Title</label>
<input class="full" id="pm_title" maxlength="80" placeholder="e.g. New movie added!"></div>
<div><label class="f" for="pm_movie">Movie id <span class="mut">(optional: tapping opens this movie)</span></label>
<input class="full" id="pm_movie" maxlength="80" placeholder="e.g. ABC123"></div>
</div>
<p><label class="f" for="pm_body">Message</label>
<textarea class="full" id="pm_body" rows="3" maxlength="300" placeholder="e.g. Movie name (2026) is now available to download"></textarea></p>
<div class="row2">
<div><label class="f" for="pm_url">Link <span class="mut">(optional, used when there is no movie id)</span></label>
<input class="full" id="pm_url" placeholder="https://..."></div>
<div><label class="f" for="pm_aud">Send to</label>
<select class="full" id="pm_aud">
<option value="all">Everybody</option>
<option value="new">New users (joined in the last N days)</option>
<option value="old">Older users (joined more than N days ago)</option>
<option value="adfree">Users with ad-free time running now</option>
<option value="noadfree">Users without ad-free time</option>
</select></div>
</div>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="pm_audd">Days <span class="mut">(only for New / Older users)</span></label>
<input class="full" id="pm_audd" type="number" min="1" max="3650" placeholder="7"></div>
<div></div>
</div>
<div class="inline" style="margin-top:18px"><button type="button" id="pm_send"><svg class="i"><use href="#i-save"/></svg>Send notification</button> <span id="push_status" class="mut"></span></div>
<p class="note">With Firebase set up (FCM_PROJECT_ID, FCM_CLIENT_EMAIL, FCM_PRIVATE_KEY secrets) phones with Google Play Services get the message in a few seconds. Every phone also checks when the app is opened, and in the background about every 30 minutes (Android decides the exact time to save battery). A phone that is switched off gets it later, but messages older than 3 days are dropped. The same message sent twice within 10 minutes is sent once. In the list below, <b>Received</b> = the notification was shown on that phone, <b>Opened</b> = the person tapped it (use the users icon to see who). A phone that never shows it (notification off, phone switched off, app killed by the phone) is not counted.</p>
</div>
<div class="group"><h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-update"/></svg>Automatic notifications</h2>
<p><label><input type="checkbox" id="pa_upd"> New app update</label></p>
<p><label><input type="checkbox" id="pa_pack"> New package</label></p>
<p><label><input type="checkbox" id="pa_offer"> My Offer</label></p>
<p><label><input type="checkbox" id="pa_checkin"> Daily check-in reminder</label></p>
<p><label><input type="checkbox" id="pa_claim"> Daily point Claim reminder</label></p>
<p><label><input type="checkbox" id="pa_ending"> Offer ending soon reminder</label></p>
<p><label><input type="checkbox" id="pa_adfree"> Ad-free time ending reminder</label></p>
<p><label><input type="checkbox" id="pa_welcome"> Welcome message <span class="mut">(once, for a new phone; tells about App lock and Private)</span></label></p>
<p><label><input type="checkbox" id="pa_comeback"> Come back reminder <span class="mut">(the app was not opened for some days; once per absence)</span></label></p>
<p><label><input type="checkbox" id="pa_streak"> Check-in streak about to break <span class="mut">(streak of 3+ days, not checked in today)</span></label></p>
<div class="row2">
<div><label class="f" for="pa_checkin_hour">Check-in reminder hour (0 to 22)</label>
<input class="full" id="pa_checkin_hour" type="number" min="0" max="22"></div>
<div><label class="f" for="pa_claim_hour">Claim reminder hour (0 to 22)</label>
<input class="full" id="pa_claim_hour" type="number" min="0" max="22"></div>
</div>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="pa_offer_before">Offer reminder: hours before the end (1 to 72)</label>
<input class="full" id="pa_offer_before" type="number" min="1" max="72"></div>
<div><label class="f" for="pa_adfree_before">Ad-free reminder: minutes before the end (10 to 1440)</label>
<input class="full" id="pa_adfree_before" type="number" min="10" max="1440"></div>
</div>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="pa_comeback_days">Come back reminder: days away (1 to 30)</label>
<input class="full" id="pa_comeback_days" type="number" min="1" max="30"></div>
<div><label class="f" for="pa_streak_hour">Streak reminder hour (0 to 22)</label>
<input class="full" id="pa_streak_hour" type="number" min="0" max="22"></div>
</div>
<p class="note">Welcome and Come back messages are only sent between 8 am and 10 pm (Bangladesh time). All times here are Bangladesh time. The phone shows them when it checks (app open, or in the background about every 30 minutes).</p>
<div class="inline" style="margin-top:12px"><button type="button" id="pa_save" disabled><svg class="i"><use href="#i-save"/></svg>Save</button></div>
</div>
<div class="group"><h2 style="font-size:15px;margin-top:0"><svg class="i"><use href="#i-bell"/></svg>Last messages <span class="mut" id="pm_count"></span></h2>
<div class="inline" style="margin-bottom:12px"><button type="button" id="pm_clear" class="danger" disabled><svg class="i"><use href="#i-trash"/></svg>Clear all</button></div>
<div id="push_list"></div></div>
</div>
<div class="tab" id="tab-pop">
<h2><svg class="i"><use href="#i-bell"/></svg>Popup message</h2>
<div class="group">
<label class="sw"><input type="checkbox" id="u_en"><span>Popup ON <span class="mut">(the users you choose below see it inside the app)</span></span></label>
<p style="margin-top:12px"><label class="f" for="u_title">Title</label>
<input class="full" id="u_title" maxlength="80" placeholder="e.g. New movies added!"></p>
<p><label class="f" for="u_notes">Information <span class="mut">(shown inside the popup)</span></label>
<textarea class="full" id="u_notes" rows="5" placeholder="Write the information for your users"></textarea></p>
<div class="row2">
<div><label class="f" for="u_url">Link <span class="mut">(optional, https://...)</span></label>
<input class="full" id="u_url" placeholder="https://t.me/yourchannel"></div>
<div><label class="f" for="u_btn">Link button text <span class="mut">(optional)</span></label>
<input class="full" id="u_btn" maxlength="30" placeholder="Open link"></div>
</div>
<label class="sw" style="margin-top:8px"><input type="checkbox" id="u_close"><span>User can close the popup <span class="mut">(turn off to keep it on screen)</span></span></label>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="u_int">Show the popup</label>
<select class="full" id="u_int">
<option value="0">Every time the app is opened</option>
<option value="6">At most once every 6 hours</option>
<option value="24">At most once a day</option>
<option value="168">At most once a week</option>
<option value="-1">Only once (until you edit it)</option>
</select></div>
<div><label class="f" for="u_at">Start showing at <span class="mut">(empty = right now)</span></label>
<input class="full" type="datetime-local" id="u_at"></div>
</div>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="u_aud">Who sees it</label>
<select class="full" id="u_aud">
<option value="all">Everybody</option>
<option value="new">New users (joined in the last N days)</option>
<option value="old">Older users (joined more than N days ago)</option>
<option value="adfree">Users with ad-free time running now</option>
<option value="noadfree">Users without ad-free time</option>
</select></div>
<div><label class="f" for="u_audd">Days <span class="mut">(only for New / Older users)</span></label>
<input class="full" id="u_audd" type="number" min="1" max="3650" placeholder="7"></div>
</div>
<div class="inline" style="margin-top:18px"><button id="u_save"><svg class="i"><use href="#i-save"/></svg>Save</button> <span id="u_msg" class="mut"></span></div>
<p class="note">Saving counts as a new popup, so everyone sees it again once. Users who have the app open see it within about 30 seconds; others see it the next time they open the app.</p>
</div>

</div>
<div class="tab" id="tab-upd">
<h2><svg class="i"><use href="#i-update"/></svg>App update <span class="mut">(new version, installs inside the app)</span></h2>
<div class="group">
<label class="sw"><input type="checkbox" id="a_en"><span>Popup ON <span class="mut">(users on an older version will see it)</span></span></label>
<p class="note">Keep this OFF to block everybody. Phones marked <b>Test phone</b> (check button in the Users list) still get the update, so you can try a new build on a few phones first.</p>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="a_code">Version code <span class="mut">(whole number, e.g. 5)</span></label>
<input class="full" id="a_code" name="app_version_code" autocomplete="off" inputmode="numeric" placeholder="5 = GitHub Actions run number"></div>
<div><label class="f" for="a_name">Version name <span class="mut">(shown to users, e.g. V 0.00005)</span></label>
<input class="full" id="a_name" name="app_version_name" autocomplete="off" placeholder="V 1.5"></div>
</div>
<p><label class="f" for="a_url">APK link <span class="mut">(leave EMPTY to use the APK uploaded by the GitHub build)</span></label>
<input class="full" id="a_url" placeholder="empty = automatic"></p>
<p><label class="f" for="a_notes">What is new <span class="mut">(shown inside the popup)</span></label>
<textarea class="full" id="a_notes" rows="4" placeholder="What is new"></textarea></p>
<label class="sw"><input type="checkbox" id="a_force"><span>Mandatory update <span class="mut">(user cannot close the popup)</span></span></label>
<p style="margin-top:12px"><label class="f" for="a_pts">Reward points for updating <span class="mut">(each phone that installs this version gets these points once. 0 = no reward)</span></label>
<input class="full" id="a_pts" type="number" min="0" max="100000" inputmode="numeric" placeholder="0"></p>
<p class="note">The popup shows "Update and get +N points". Only phones that already had the app before you saved this version count (a new install gets nothing). Rewards must be ON (Rewards tab) for the points to be given. The Popup switch does not matter: test phones still get the points. A phone that jumps over versions gets the points of the newest version it reached.</p>
<div class="row2" style="margin-top:12px">
<div><label class="f" for="a_int">Show the popup</label>
<select class="full" id="a_int">
<option value="0">Every time the app is opened</option>
<option value="6">At most once every 6 hours</option>
<option value="24">At most once a day</option>
<option value="168">At most once a week</option>
<option value="-1">Only once per version</option>
</select></div>
<div><label class="f" for="a_at">Start showing at <span class="mut">(empty = right now)</span></label>
<input class="full" type="datetime-local" id="a_at"></div>
</div>
<div class="inline" style="margin-top:18px"><button id="a_save"><svg class="i"><use href="#i-save"/></svg>Save</button> <span id="a_msg" class="mut"></span></div>
<p class="note">Version code must be higher than the code of the APK users already have. GitHub Actions prints the code and APK link of every new build in the run summary.</p>
<div style="margin-top:26px;padding-top:18px;border-top:1px solid var(--line,#ffffff22)">
<p><b>Notification reset</b></p>
<p><label class="f" for="n_from">No reset from version code <span class="mut">(a phone whose app version code is this number or higher is never asked for the reset. 0 = reset after every update)</span></label>
<input class="full" id="n_from" type="number" min="0" inputmode="numeric" placeholder="0"></p>
<div class="inline" style="margin-top:12px"><button id="n_save"><svg class="i"><use href="#i-save"/></svg>Save</button> <span id="n_msg" class="mut"></span></div>
<p class="note">Before that version code the app asks to reset the notification permission after an update, then closes. A phone whose app version code is that number or higher is never asked (the server checks the phone's own version code). This saves by itself: it does not send the update popup again.</p>
<p style="margin-top:18px"><label class="f" for="nd_id">Device ID <span class="mut">(one phone only: copy the ID from the Users list. This phone's own setting wins over the version rule above)</span></label>
<input class="full" id="nd_id" type="text" autocomplete="off" placeholder="device id"></p>
<p><label class="f" for="nd_mode">Setting for this phone</label>
<select class="full" id="nd_mode"><option value="0">Follow the version rule (default)</option><option value="1">Never ask for the reset</option><option value="2">Always ask after an update (for testing)</option></select></p>
<div class="inline" style="margin-top:12px"><button id="nd_save"><svg class="i"><use href="#i-save"/></svg>Save</button> <span id="nd_msg" class="mut"></span></div>
</div>
</div>

</div>
<div class="tab" id="tab-main2">
<h2><svg class="i"><use href="#i-users"/></svg>Users / devices <span class="mut" id="dcount"></span></h2>
<div class="group">
<div class="search"><svg class="i"><use href="#i-search"/></svg><input id="q" name="device_search" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Search model / device"></div>
<div style="margin:8px 0"><select id="nf" class="full"><option value="">All phones</option><option value="1">Notifications ON</option><option value="0">Notifications OFF</option><option value="2">Not ready for notifications</option><option value="-1">Notifications unknown (old app)</option></select></div>
<div class="list" id="devs"></div>
</div>
<p class="note" id="foot"></p>
</div>

<script>
if(location.hash==="#keys"){var kb=document.getElementById("keysbox");if(kb)kb.style.display="block";}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function toast(type, text){
  var box=el("toasts");
  if(!box){ box=document.createElement("div"); box.id="toasts"; box.className="toasts"; box.setAttribute("aria-live","polite"); document.body.appendChild(box); }
  // the same message already on screen (for example from the 15 s refresh) is not stacked again
  for(var i=0;i<box.children.length;i++) if(box.children[i].getAttribute("data-m")===type+text) return;
  var t=document.createElement("div"); t.className="toast "+type; t.setAttribute("data-m",type+text); t.setAttribute("role",type==="bad"?"alert":"status");
  t.innerHTML='<div><b>'+(type==="bad"?"Error":"Success")+'</b>'+esc(text)+'</div><button type="button" aria-label="Close">&times;</button>';
  function close(){ if(t.parentNode) t.parentNode.removeChild(t); }
  t.querySelector("button").onclick=close;
  box.appendChild(t);
  while(box.children.length>4) box.removeChild(box.firstChild);
  setTimeout(close, type==="bad"?7000:3500);
}
// result of a form: progress stays beside the button, success and errors pop up on the side
function say(m, cls, text){
  if(cls==="mut"){ m.className="mut"; m.textContent=text; return; }
  m.textContent="";
  toast(cls==="bad-t"?"bad":"ok", text.replace(/^Error: /,""));
}
// popup question. Resolves null when cancelled, else true (or the typed text when o.input is set)
function ask(o){
  return new Promise(function(done){
    if(document.querySelector(".ov")){ done(null); return; }
    var v=document.createElement("div"); v.className="ov";
    v.innerHTML='<div class="dlg" role="dialog" aria-modal="true"><h3>'+esc(o.title)+'</h3><p>'+esc(o.text||"")+'</p>'+
      (o.input?'<input maxlength="100">':'')+'<div class="row"><button type="button" class="no">Cancel</button><button type="button" class="yes'+(o.danger?' danger':'')+'">'+esc(o.ok||"OK")+'</button></div></div>';
    var inp=v.querySelector("input"), no=v.querySelector(".no"), yes=v.querySelector(".yes");
    function end(x){ document.removeEventListener("keydown",key,true); document.body.removeChild(v); done(x); }
    function key(e){
      if(e.key==="Escape") end(null);
      else if(e.key==="Enter" && inp && e.target===inp){ e.preventDefault(); end(inp.value); }
    }
    no.onclick=function(){ end(null); };
    yes.onclick=function(){ end(inp?inp.value:true); };
    v.onclick=function(e){ if(e.target===v) end(null); };
    document.addEventListener("keydown",key,true);
    document.body.appendChild(v);
    (inp||(o.danger?no:yes)).focus();
  });
}
// one-click actions: always show how it ended
function act(p, okText){
  return p.then(function(r){
    if(r.error) toast("bad",r.error); else toast("ok",okText);
    return r;
  }).catch(function(){ toast("bad","Network error"); return {error:"Network error"}; });
}
function api(path, body){
  return fetch(path,{method:body?"POST":"GET",headers:{"X-Admin":"1","content-type":"application/json"},body:body?JSON.stringify(body):undefined}).then(function(r){
    if(r.status===401){ location.href="/admin"; return {error:"Session ended. Please log in again."}; }
    return r.text().then(function(t){
      var j; try{ j=JSON.parse(t); }catch(e){ j={error:"Server answered "+r.status+" (not JSON). Reload the page and log in again."}; }
      if(!r.ok && !j.error) j.error="Server error "+r.status;
      if(!body && j.error) toast("bad",j.error);
      return j;
    });
  }).catch(function(e){ if(!body) toast("bad","Network error"); throw e; });
}
function ago(ts, now){
  if(!ts) return "-";
  var d = now - ts;
  if(d < 60) return "just now";
  if(d < 3600) return Math.floor(d/60) + " min ago";
  if(d < 86400) return Math.floor(d/3600) + " h ago";
  return Math.floor(d/86400) + " d ago";
}
function size(b){
  var u=["B","KB","MB","GB","TB"], i=0, v=Number(b)||0;
  while(v>=1024 && i<4){v/=1024;i++;}
  return v.toFixed(i?1:0)+" "+u[i];
}
function ic(n){return '<svg class="i"><use href="#i-'+n+'"/></svg>';}
function card(n, l, i, c){return '<div class="stat '+c+'"><span class="tile">'+ic(i)+'</span><b>'+esc(n)+'</b><span class="lbl">'+esc(l)+'</span></div>';}

function render(s){
  var t=s.totals;
  document.getElementById("totals").innerHTML =
    card(t.total,"Total users","users","c1") + card(t.day,"Active (24h)","activity","c2") + card(t.banned,"Banned users","ban","c6");

  var k="";
  s.keys.forEach(function(x){
    k+='<div class="dev"><span class="av">'+ic("key")+'</span><div class="info"><div class="nm">#'+x.id+' <span class="mut">api_id '+x.api_id+'</span> <span class="pill '+(x.active?'ok':'bad')+'">'+(x.active?'Active':'Blocked')+'</span></div>'+
    '<div class="meta"><span>hash '+esc(x.hash)+'</span><span>'+ic("users")+x.devices+' users</span><span>'+ic("activity")+x.active24+' active 24h</span><span class="'+(x.fails?'bad-t':'')+'">'+ic("ban")+x.fails+' failed'+(x.fails&&x.last_fail?' ('+ago(x.last_fail,s.now)+')':'')+'</span></div></div>'+
    '<div class="acts"><button class="ib '+(x.active?'bad':'ok')+'" data-act="toggle" data-id="'+x.id+'" data-v="'+(x.active?0:1)+'" title="'+(x.active?'Block':'Unblock')+'">'+ic(x.active?'ban':'check')+'</button>'+
    '<button class="ib gray" data-act="delete" data-id="'+x.id+'" title="Delete">'+ic("trash")+'</button></div></div>';
  });
  if(!s.keys.length) k='<div class="empty">No keys yet. Add your api_id / api_hash below.</div>';
  document.getElementById("keys").innerHTML=k;

  var q=(el("q").value||"").trim().toLowerCase();
  var list=s.devices.filter(function(x){
    return !q || (x.device+" "+(x.model||"")).toLowerCase().indexOf(q)>=0;
  });
  var nOn=0, nOff=0;
  s.devices.forEach(function(x){ if(x.notif_on===1) nOn++; else if(x.notif_on===0) nOff++; });
  var nfv=el("nf").value;
  if(nfv==="2") list=list.filter(function(x){ return x.notif_ready===0; });
  else if(nfv!=="") list=list.filter(function(x){ return String(x.notif_on==null?-1:x.notif_on)===nfv; });
  el("dcount").textContent="("+list.length+((q||nfv!=="")?" of "+s.devices.length:"")+") Notifications ON: "+nOn+" / OFF: "+nOff;
  var d="";
  list.forEach(function(x){
    var st = x.banned ? '<span class="pill bad">Banned</span>' : (s.now-x.last_seen<86400 ? '<span class="pill acc">Active</span>' : '<span class="pill gray">Offline</span>');
    if(x.no_update) st+=' <span class="pill gray">No updates</span>';
    if(x.test_update) st+=' <span class="pill acc">Test phone</span>';
    if(x.notif_on===1) st+=' <span class="pill acc">Notifications ON</span>';
    else if(x.notif_on===0) st+=' <span class="pill bad">Notifications OFF</span>';
    if(x.notif_ready===1) st+=' <span class="pill acc">Ready for notifications</span>';
    else if(x.notif_ready===0){
      var wm={perm:"permission missing",off:"switched off in phone settings",channel:"news channel blocked",bg:"background use restricted"};
      var wt=String(x.notif_why||"").split("+").filter(Boolean).map(function(k){return wm[k]||k;}).join(", ");
      st+=' <span class="pill bad">Not ready: '+esc(wt||"unknown")+'</span>';
    }
    if(x.vault_shot===1) st+=' <span class="pill acc">Screenshots allowed</span>';
    if(x.vault_shot===0) st+=' <span class="pill gray">Screenshots blocked</span>';
    if(x.app_shot===1) st+=' <span class="pill acc">App screenshots allowed</span>';
    if(x.app_shot===0) st+=' <span class="pill gray">App screenshots blocked</span>';
    d+='<div class="dev'+(x.banned?' bn':'')+'"><span class="av">'+ic("phone")+'</span>'+
    '<div class="info"><div class="nm">'+esc(x.model||"Unknown device")+' <span class="mut">v'+esc(x.app_ver)+'</span> '+st+'</div>'+
    '<div class="meta"><span>ID '+esc(x.device.slice(0,8))+'</span><span>'+ic("clock")+ago(x.last_seen,s.now)+'</span><span>'+ic("users")+'joined '+ago(x.first_seen,s.now)+'</span></div></div>'+
    '<div class="acts"><button class="ib '+(x.test_update?'ok':'gray')+'" data-act="testupd" data-dev="'+esc(x.device)+'" data-v="'+(x.test_update?0:1)+'" title="'+(x.test_update?'Remove from test phones':'Test phone: gets the update even when the Popup is OFF')+'">'+ic("check")+'</button>'+
    '<button class="ib '+(x.vault_shot===1?'ok':(x.vault_shot===0?'bad':'gray'))+'" data-act="vshot" data-dev="'+esc(x.device)+'" data-v="'+(x.vault_shot===-1||x.vault_shot==null?1:(x.vault_shot===1?0:-1))+'" title="'+(x.vault_shot===1?'Private screenshots: ALLOWED for this phone. Tap to block':(x.vault_shot===0?'Private screenshots: BLOCKED for this phone. Tap to follow the global switch':'Private screenshots: follows the global switch. Tap to allow for this phone'))+'">'+ic("eye")+'</button>'+
    '<button class="ib '+(x.app_shot===1?'ok':(x.app_shot===0?'bad':'gray'))+'" data-act="ashot" data-dev="'+esc(x.device)+'" data-v="'+(x.app_shot===-1||x.app_shot==null?0:(x.app_shot===0?1:-1))+'" title="'+(x.app_shot===1?'App screenshots: ALLOWED for this phone. Tap to follow the global switch':(x.app_shot===0?'App screenshots: BLOCKED for this phone. Tap to allow for this phone':'App screenshots: follows the global switch. Tap to block for this phone'))+'">'+ic("grid")+'</button>'+
    '<button class="ib '+(x.no_update?'ok':'gray')+'" data-act="noupd" data-dev="'+esc(x.device)+'" data-v="'+(x.no_update?0:1)+'" title="'+(x.no_update?'Allow updates again':'Block updates for this phone')+'">'+ic("update")+'</button>'+
    '<button class="ib '+(x.banned?'ok':'bad')+'" data-act="ban" data-dev="'+esc(x.device)+'" data-v="'+(x.banned?0:1)+'" title="'+(x.banned?'Unban':'Ban')+'">'+ic(x.banned?'check':'ban')+'</button>'+
    '<button class="ib gray" data-act="deldev" data-dev="'+esc(x.device)+'" title="Delete">'+ic("trash")+'</button></div></div>';
  });
  if(!s.devices.length) d='<div class="empty">No users yet.</div>';
  else if(!list.length) d='<div class="empty">No match.</div>';
  document.getElementById("devs").innerHTML=d;
  document.getElementById("foot").textContent="Updated "+new Date().toLocaleTimeString()+" - refreshes every 15 s";
}

var last=null;
function load(){api("/admin/api/stats").then(function(s){ if(s&&!s.error){ last=s; render(s); } }).catch(function(){});}
document.addEventListener("input",function(e){ if(e.target.id==="q"&&last) render(last); });
document.addEventListener("change",function(e){ if(e.target.id==="nf"&&last) render(last); });

document.addEventListener("click",function(e){
  var b=e.target.closest("button"); if(!b) return;
  var a=b.dataset.act, id=Number(b.dataset.id), dev=b.dataset.dev, on=b.dataset.v==="1";
  function run(path, body, okText){ act(api(path,body), okText).then(load); }
  function sure(q, path, body, okText){ ask(q).then(function(y){ if(y) run(path,body,okText); }); }
  if(a==="toggle"){
    var k={action:"toggle",id:id,active:on};
    if(on) run("/admin/api/key",k,"Key unblocked.");
    else sure({title:"Block this key?",text:"Phones will not get this key while it is blocked.",ok:"Block",danger:true},"/admin/api/key",k,"Key blocked.");
  }
  else if(a==="delete") sure({title:"Delete this key?",ok:"Delete",danger:true},"/admin/api/key",{action:"delete",id:id},"Key deleted.");
  else if(a==="deldev") sure({title:"Delete this user?",text:"If the phone opens the app again it will appear as a new user.",ok:"Delete",danger:true},"/admin/api/device",{action:"delete",device:dev},"User deleted.");
  else if(a==="testupd") run("/admin/api/device",{action:"testupd",device:dev,test_update:on},on?"Added to test phones.":"Removed from test phones.");
  else if(a==="vshot"){
    var vv=Number(b.dataset.v);
    run("/admin/api/device",{action:"vaultshot",device:dev,value:vv},vv===1?"Screenshots allowed for this phone.":(vv===0?"Screenshots blocked for this phone.":"This phone follows the global switch."));
  }
  else if(a==="ashot"){
    var av=Number(b.dataset.v);
    run("/admin/api/device",{action:"appshot",device:dev,value:av},av===1?"App screenshots allowed for this phone.":(av===0?"App screenshots blocked for this phone.":"This phone follows the global switch."));
  }
  else if(a==="noupd") run("/admin/api/device",{action:"noupd",device:dev,no_update:on},on?"Updates blocked for this phone.":"Updates allowed again.");
  else if(a==="ban"){
    var body={device:dev,banned:on};
    if(on) sure({title:"Ban this user?",text:"The app will stop working on this phone until you unban it.",ok:"Ban",danger:true},"/admin/api/device",body,"User banned.");
    else run("/admin/api/device",body,"User unbanned.");
  }
  else if(b.id==="addkey") act(api("/admin/api/key",{action:"add",api_id:el("nid").value,api_hash:el("nhash").value}),"Key added.").then(function(r){
    if(!r.error){ el("nid").value=""; el("nhash").value=""; }
    load();
  });
});
function toLocal(ts){
  var d=new Date(ts*1000), p=function(n){return (n<10?"0":"")+n;};
  return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+"T"+p(d.getHours())+":"+p(d.getMinutes());
}
function el(id){return document.getElementById(id);}
function loadUpd(){
  api("/admin/api/notice").then(function(r){
    el("u_en").checked=!!r.enabled;
    el("u_title").value=r.title||"";
    el("u_notes").value=r.message||"";
    el("u_url").value=r.link_url||"";
    el("u_btn").value=r.button_text||"";
    el("u_close").checked=r.closable==null?true:!!r.closable;
    el("u_int").value=String(r.interval_hours==null?24:r.interval_hours);
    el("u_at").value=r.show_after?toLocal(r.show_after):"";
    el("u_aud").value=r.audience||"all";
    el("u_audd").value=r.aud_days||7;
  }).catch(function(){});
}
el("u_save").onclick=function(){
  var at=el("u_at").value, m=el("u_msg"), btn=el("u_save");
  ["u_title","u_notes","u_url"].forEach(function(i){el(i).classList.remove("err");});
  var title=el("u_title").value.trim(), url=el("u_url").value.trim();
  function bad(id,msg){ el(id).classList.add("err"); el(id).focus(); say(m,"bad-t","Error: "+msg); }
  if(url && !/^https?:\\/\\/\\S+$/.test(url)) return bad("u_url","Link must start with https:// and have no spaces.");
  if(el("u_en").checked && !title && !el("u_notes").value.trim()) return bad("u_title","Write a title or some information.");
  btn.disabled=true; say(m,"mut","Saving...");
  api("/admin/api/notice",{
    enabled:el("u_en").checked, title:title, message:el("u_notes").value,
    link_url:url, button_text:el("u_btn").value.trim(), closable:el("u_close").checked,
    interval_hours:Number(el("u_int").value), show_after:at?Math.floor(new Date(at).getTime()/1000):0,
    audience:el("u_aud").value, aud_days:Number(el("u_audd").value||7)
  }).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()));
  }).catch(function(){btn.disabled=false;say(m,"bad-t","Network error");});
};
function loadApp(){
  api("/admin/api/update").then(function(r){
    el("a_en").checked=!!r.enabled;
    el("a_code").value=r.version_code||"";
    el("a_name").value=r.version_name||"";
    el("a_url").value=r.apk_url||"";
    el("a_notes").value=r.notes||"";
    el("a_force").checked=!!r.mandatory;
    el("a_pts").value=r.reward_points||0;
    el("n_from").value=r.notif_reset_from||0;
    el("a_int").value=String(r.interval_hours==null?24:r.interval_hours);
    el("a_at").value=r.show_after?toLocal(r.show_after):"";
  }).catch(function(){});
}
// ---- Facebook downloader: update every phone at once ----
function loadFb(){
  return api("/admin/api/fb").then(function(r){
    if(!r || r.error) return;
    el("fb_ch").value=r.channel||"stable";
    el("fb_wifi").checked=!!r.wifi;
    var pct=r.total?Math.round(r.done*100/r.total):0;
    var last=r.at?ago(r.at,r.now):"never";
    el("fb_stats").innerHTML=
      card(r.ver?("#"+r.ver):"-","Last update number","update","c1")+
      card(r.done+" / "+r.total,"Phones updated ("+pct+"%)","users","c2")+
      card(last,"Last update sent","activity","c6");
  }).catch(function(){});
}
function fbSend(action){
  var m=el("fb_msg");
  m.className="mut"; m.textContent="Saving...";
  return api("/admin/api/fb",{action:action,channel:el("fb_ch").value,wifi:el("fb_wifi").checked}).then(function(r){
    m.textContent="";
    if(r.error){ toast("bad",r.error); return; }
    toast("ok",action==="push"?"Update sent. Phones will update the Facebook downloader by themselves.":"Settings saved.");
    loadFb();
  }).catch(function(){ m.textContent=""; toast("bad","Network error"); });
}
el("fb_save").onclick=function(){ fbSend("save"); };
el("fb_push").onclick=function(){
  ask({title:"Update all phones?",text:"Every phone will update the Facebook downloader the next time the app is open.",ok:"Update now"}).then(function(x){ if(x) fbSend("push"); });
};
el("a_save").onclick=function(){
  var at=el("a_at").value, m=el("a_msg"), btn=el("a_save");
  ["a_code","a_name","a_url","a_notes"].forEach(function(i){el(i).classList.remove("err");});
  var code=el("a_code").value.trim(), name=el("a_name").value.trim(), url=el("a_url").value.trim();
  function bad(id,msg){ el(id).classList.add("err"); el(id).focus(); say(m,"bad-t","Error: "+msg); }
  // "V 0.00005" typed into the code box is a version NAME: move it to the name box instead of failing.
  if(code && !/^v?\\s*\\d+$/i.test(code)){
    if(!name) el("a_name").value=code;
    el("a_code").value="";
    return bad("a_code",'"'+code+'" is a version NAME (moved to the name box). Version code must be a whole number like 5 (GitHub Actions run number).');
  }
  if(el("a_en").checked && !code) return bad("a_code","Enter the version code - a whole number, e.g. 5.");
  if(url && !/^https:\\/\\/\\S+$/.test(url)) return bad("a_url","APK link must start with https:// and have no spaces.");
  btn.disabled=true; say(m,"mut","Saving...");
  api("/admin/api/update",{
    enabled:el("a_en").checked, version_code:code, version_name:name,
    apk_url:url, notes:el("a_notes").value, mandatory:el("a_force").checked,
    reward_points:Number(el("a_pts").value)||0,
    interval_hours:Number(el("a_int").value), show_after:at?Math.floor(new Date(at).getTime()/1000):0
  }).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()));
  }).catch(function(){btn.disabled=false;say(m,"bad-t","Network error");});
};
el("n_save").onclick=function(){
  var m=el("n_msg"), btn=el("n_save"), v=el("n_from").value.trim(), n=Number(v||0);
  if(!(n>=0) || Math.floor(n)!==n) return say(m,"bad-t","Error: type a whole number (0 = reset after every update).");
  btn.disabled=true; say(m,"mut","Saving...");
  api("/admin/api/notif-reset",{from:n}).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()));
  }).catch(function(){btn.disabled=false;say(m,"bad-t","Network error");});
};
el("nd_save").onclick=function(){
  var m=el("nd_msg"), btn=el("nd_save"), id=el("nd_id").value.trim();
  if(!id) return say(m,"bad-t","Error: type a device id.");
  btn.disabled=true; say(m,"mut","Saving...");
  api("/admin/api/device",{action:"notifreset",device:id,mode:Number(el("nd_mode").value)}).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()));
  }).catch(function(){btn.disabled=false;say(m,"bad-t","Network error");});
};
function adOk(v){ return !v || (v.indexOf("https://")===0 && v.length<=500 && v.indexOf(" ")<0 && v.indexOf('"')<0 && v.indexOf("'")<0 && v.indexOf("<")<0 && v.indexOf(">")<0); }
var frEnd=0;
function frTick(){
  var st=el("fr_state"); if(!st) return;
  var left=Math.ceil((frEnd-Date.now())/1000);
  if(left>0){ var h=Math.floor(left/3600), m=Math.floor((left%3600)/60), x=left%60; st.className="ok-t"; st.textContent="Ad-free time is ON: "+(h>0?h+" h ":"")+m+" min "+x+" s left"; }
  else { st.className="mut"; st.textContent="Ads are running normally (no ad-free time)."; }
}
setInterval(frTick,1000);
setTimeout(function(){ frSum(); },0);
function loadAds(fill){
  api("/admin/api/ads").then(function(r){
    if(!r || r.error) return;
    frEnd = r.free_until>0 ? Date.now()+(r.free_until-r.now)*1000 : 0;
    frTick();
    if(!fill) return;
    el("ad_direct").value=r.direct_url||"";
    el("ad_pop").value=r.popunder_src||"";
    el("ad_unlock").value=r.unlock_url||"";
    el("ad_dpop").value=r.dld_popunder_src||"";
    el("ad_preview").value=r.preview_secs;
    el("ad_preview_ads").value=(r.preview_ads==null?4:r.preview_ads);
    el("sw_site_button").checked=!!r.site_button_on;
    el("sw_site_pop").checked=!!r.site_pop_on;
    el("sw_dld_button").checked=!!r.dld_button_on;
    el("sw_dld_pop").checked=!!r.dld_pop_on;
    el("fr_text").value=r.free_text||"";
    el("ad_state").textContent=r.saved ? "Showing what you saved." : "Showing the settings built into the app (nothing saved yet).";
  }).catch(function(){});
}
setInterval(function(){ loadAds(false); },15000);
function frMsg(cls,txt){ say(el("fr_msg"),cls,txt); }
// days + hours + minutes boxes -> total minutes (empty box = 0, NaN when a box is not a whole number of 0 or more)
function toMin(d,h,m){
  var t=0, v=[d,h,m], x=[1440,60,1];
  for(var i=0;i<3;i++){ var n=Number(v[i]||0); if(!isFinite(n)||n<0||Math.floor(n)!==n) return NaN; t+=n*x[i]; }
  return t;
}
function setDur(d,h,m){ el("fr_d").value=d||""; el("fr_h").value=h||""; el("fr_m").value=m||""; }
// minutes picked on the Ads tab: the end date wins when it is filled
function frMins(){
  var u=el("fr_until").value;
  if(u) return Math.ceil((new Date(u).getTime()-Date.now())/60000);
  return toMin(el("fr_d").value,el("fr_h").value,el("fr_m").value);
}
function frSum(){
  var n=frMins(), o=el("fr_sum");
  if(!(n>=1 && n<=1000000000)){ o.textContent=el("fr_until").value?"Pick a date and time later than now.":""; return; }
  var end=el("fr_until").value?new Date(el("fr_until").value):new Date(Date.now()+n*60000);
  o.textContent="Ads will be OFF for "+durText(n)+", until "+end.toLocaleString()+".";
}
["fr_d","fr_h","fr_m"].forEach(function(i){ el(i).addEventListener("input",function(){ el("fr_until").value=""; frSum(); }); });
el("fr_until").addEventListener("input",function(){ if(el("fr_until").value) setDur(0,0,0); frSum(); });
Array.prototype.forEach.call(document.querySelectorAll(".fr_chip"),function(b){ b.onclick=function(){
  var n=Number(b.getAttribute("data-m")); el("fr_until").value=""; setDur(Math.floor(n/1440),Math.floor(n%1440/60),n%60); frSum();
}; });
el("fr_start").onclick=function(){
  var mins=frMins();
  if(!(mins>=1 && mins<=1000000000)){ frMsg("bad-t",el("fr_until").value?"Error: pick a date and time later than now.":"Error: write how many days, hours or minutes."); return; }
  frMsg("mut","Starting...");
  api("/admin/api/ads",{action:"free_start",minutes:mins,free_text:el("fr_text").value.trim()}).then(function(r){
    if(r.error){ frMsg("bad-t","Error: "+r.error); return; }
    frMsg("ok-t","Started for "+durText(mins)+"."); setDur(0,0,0); el("fr_until").value=""; frSum(); loadAds(false);
  }).catch(function(){ frMsg("bad-t","Network error"); });
};
el("fr_stop").onclick=function(){
  frMsg("mut","Stopping...");
  api("/admin/api/ads",{action:"free_stop"}).then(function(r){
    if(r.error){ frMsg("bad-t","Error: "+r.error); return; }
    frMsg("ok-t","Stopped. Ads are back."); loadAds(false);
  }).catch(function(){ frMsg("bad-t","Network error"); });
};
el("ad_save").onclick=function(){
  var m=el("ad_msg"), btn=el("ad_save");
  var ids=["ad_direct","ad_pop","ad_unlock","ad_dpop"], names=["Home page button ad link","Home page pop-under script","Download page button ad link","Download page pop-under script"];
  for(var k=0;k<ids.length;k++){
    var v=el(ids[k]).value.trim();
    if(!adOk(v)){ el(ids[k]).focus(); say(m,"bad-t","Error: "+names[k]+" must start with https:// and have no spaces or quotes."); return; }
  }
  // "Ads stay OFF for" boxes filled in: Save starts the ad-free time too (not only the Start button)
  var hasDur=!!(el("fr_until").value||el("fr_d").value||el("fr_h").value||el("fr_m").value), mins=0;
  if(hasDur){
    mins=frMins();
    if(!(mins>=1 && mins<=1000000000)){ say(m,"bad-t",el("fr_until").value?"Error: pick a date and time later than now.":"Error: write how many days, hours or minutes."); return; }
  }
  btn.disabled=true; say(m,"mut","Saving...");
  var body={
    direct_url:el("ad_direct").value.trim(), popunder_src:el("ad_pop").value.trim(),
    unlock_url:el("ad_unlock").value.trim(), dld_popunder_src:el("ad_dpop").value.trim(), preview_secs:el("ad_preview").value.trim(), preview_ads:el("ad_preview_ads").value.trim(),
    site_button_on:el("sw_site_button").checked, site_pop_on:el("sw_site_pop").checked,
    dld_button_on:el("sw_dld_button").checked, dld_pop_on:el("sw_dld_pop").checked,
    free_text:el("fr_text").value.trim()
  };
  if(hasDur) body.free_minutes=mins;
  api("/admin/api/ads",body).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()+(hasDur?(". Ads are OFF for "+durText(mins)+"."):"")));
    if(!r.error){
      if(hasDur){ setDur(0,0,0); el("fr_until").value=""; frSum(); } // used: clear, so the next Save does not start it again
      loadAds(true);
    }
  }).catch(function(){btn.disabled=false;say(m,"bad-t","Network error");});
};
el("ad_reset").onclick=function(){
  ask({title:"Reset all ad settings?",text:"All ad links go back to the built-in ones, every switch turns on and the ad-free time stops.",ok:"Reset",danger:true}).then(function(y){
    if(y) act(api("/admin/api/ads",{reset:true}),"Everything is back to the built-in settings.").then(function(){ loadAds(true); });
  });
};
function durText(m){
  m=Math.floor(Number(m)||0); if(m<=0) return "";
  if(m<60) return m+" min";
  var d=Math.floor(m/1440), h=Math.floor(m%1440/60), r=m%60, t=[];
  if(d) t.push(d+(d>1?" days":" day")); if(h) t.push(h+" h"); if(r) t.push(r+" min");
  return t.join(" ");
}
function tierRow(t){
  var d=document.createElement("div"); d.className="dev rwt";
  d.innerHTML='<div class="info"><div class="inline"><span class="mut">Download</span>'+
  '<input class="tm" style="width:90px" type="number" min="1" max="1000" placeholder="Movies" value="'+esc(t.movies||"")+'"><span class="mut">movies &rarr; claim</span>'+
  '<input class="tp" style="width:100px" type="number" min="1" placeholder="Points" value="'+esc(t.points||"")+'"><span class="mut">points</span></div></div>'+
  '<div class="acts"><button type="button" class="ib gray" data-del="1" title="Remove">'+ic("trash")+'</button></div>';
  return d;
}
function readTiers(){
  var out=[];
  document.querySelectorAll("#rw_tiers .rwt").forEach(function(r){
    out.push({movies:Number(r.querySelector(".tm").value), points:Number(r.querySelector(".tp").value)});
  });
  return out;
}
el("rw_addtier").onclick=function(){
  if(document.querySelectorAll("#rw_tiers .rwt").length>=10){ toast("bad","10 steps at most"); return; }
  el("rw_tiers").appendChild(tierRow({}));
};
el("rw_tiers").addEventListener("click",function(e){
  var b=e.target.closest("[data-del]"); if(!b) return;
  var row=b.closest(".rwt"); if(row) row.parentNode.removeChild(row);
});
var AUD_OPTS=[["all","Everybody"],["new","New users (joined in the last N days)"],["old","Older users (joined more than N days ago)"],["adfree","Users with ad-free time running now"],["noadfree","Users without ad-free time"]];
function audOptions(sel){ return AUD_OPTS.map(function(o){ return '<option value="'+o[0]+'"'+(o[0]===(sel||"all")?" selected":"")+'>'+o[1]+'</option>'; }).join(""); }
// who sees a limited offer: select (class = cls + "a") and the days box (class = cls + "ad")
function audLine(p, cls){
  return '<span class="mut">Show to</span><select class="'+cls+'a">'+audOptions(p.aud)+'</select><span class="mut">days</span><input class="'+cls+'ad" style="width:64px" type="number" min="1" max="3650" placeholder="7" title="Only for New / Older users" value="'+esc(p.aud&&p.aud!=="all"?(p.aud_days||""):"")+'">';
}
function audRead(r, cls){
  var a=r.querySelector("."+cls+"a"), d=r.querySelector("."+cls+"ad");
  return {aud:a?a.value:"all", aud_days:d&&d.value?Number(d.value):7};
}
function packRow(p, ltd){
  var d=document.createElement("div"); d.className="dev rwp"; d.setAttribute("data-id",p.id||""); d.setAttribute("data-ltd",ltd?"1":"");
  var ended=p.disc_until>0 && p.disc_until<=Math.floor(Date.now()/1000) && (ltd || p.disc>0);
  var line2=ltd?
    '<span class="mut">My offer ends</span><input class="pou" type="datetime-local" title="Empty = no end time (stays until you remove it)" value="'+esc(offDate(p.disc_until))+'"><span class="mut pot">'+(ended?"Offer ended (hidden in the app)":"")+'</span>':
    '<span class="mut">Discount</span><input class="pd" style="width:64px" type="number" min="0" max="99" placeholder="0" title="Percent off the points, 0 = no discount" value="'+esc(p.disc||"")+'"><span class="mut">% until</span>'+
    '<input class="pou" type="datetime-local" title="Empty = no timer (the discount stays until you set it to 0)" value="'+esc(offDate(p.disc_until))+'"><span class="mut pot">'+(ended?"Discount ended":"")+'</span>';
  d.innerHTML='<div class="info"><div class="inline"><input class="pn" style="width:130px" maxlength="20" placeholder="Name" value="'+esc(p.name||"")+'">'+
  '<input class="pc" style="width:96px" type="number" min="1" placeholder="Points" value="'+esc(p.cost||"")+'"><span class="mut">points</span>'+
  '<label class="dur"><input class="pdd" type="number" min="0" placeholder="0"><span class="mut">days</span></label>'+
  '<label class="dur"><input class="phh" type="number" min="0" placeholder="0"><span class="mut">hours</span></label>'+
  '<label class="dur"><input class="pmm" type="number" min="0" placeholder="0"><span class="mut">min</span></label>'+
  '<span class="mut pt"></span></div>'+
  '<div class="inline" style="margin-top:8px">'+line2+'</div>'+(ltd?'<div class="inline" style="margin-top:8px">'+audLine(p,"p")+'</div>':'')+'</div>'+
  '<div class="acts"><button type="button" class="ib gray" data-del="1" title="Remove">'+ic("trash")+'</button></div>';
  var n=Math.floor(Number(p.minutes)||0);
  if(n>0){
    d.querySelector(".pdd").value=Math.floor(n/1440)||"";
    d.querySelector(".phh").value=Math.floor(n%1440/60)||"";
    d.querySelector(".pmm").value=n%60||"";
  }
  d.querySelector(".pt").textContent=durText(n);
  return d;
}
function rowMin(r){ return toMin(r.querySelector(".pdd").value,r.querySelector(".phh").value,r.querySelector(".pmm").value); }
function readPacks(){
  var out=[];
  document.querySelectorAll("#rw_packs .rwp, #rw_ltd .rwp").forEach(function(r){
    var ltd=r.getAttribute("data-ltd")==="1", dd=r.querySelector(".pd");
    out.push({id:Number(r.getAttribute("data-id"))||0, name:r.querySelector(".pn").value.trim(),
      cost:Number(r.querySelector(".pc").value), minutes:rowMin(r), ltd:ltd?1:0,
      disc:dd?Number(dd.value||0):0, disc_until:offTs(r.querySelector(".pou").value),
      aud:audRead(r,"p").aud, aud_days:audRead(r,"p").aud_days});
  });
  return out;
}
function loanSum(){
  var a=Number(el("rw_loan_amt").value)||0, f=Number(el("rw_loan_fee").value)||0;
  el("rw_loan_sum").textContent=a>0?("The person gets "+a+" points now and pays back "+(a+Math.ceil(a*f/100))+" points ("+Math.ceil(a*f/100)+" charge)."):"";
}
function emiLoad(raw){
  var l=[]; try{ l=JSON.parse(raw||"[]"); }catch(e){}
  for(var i=1;i<=4;i++){ var x=l[i-1]||{}; el("rw_emi_n"+i).value=x.n||""; el("rw_emi_d"+i).value=x.days||""; el("rw_emi_f"+i).value=x.fee==null?"":x.fee; }
}
function emiRead(){
  var out=[];
  for(var i=1;i<=4;i++){ var n=Number(el("rw_emi_n"+i).value)||0; if(n<2) continue; out.push({n:n, days:Number(el("rw_emi_d"+i).value)||0, fee:Number(el("rw_emi_f"+i).value)||0}); }
  return out;
}
function emiSum(){
  var a=Number(el("rw_loan_amt").value)||0, f=Number(el("rw_loan_fee").value)||0, t=[];
  emiRead().forEach(function(p){ var owe=a+Math.ceil(a*(f+p.fee)/100); t.push(p.n+" x "+Math.ceil(owe/p.n)+" = "+owe+" points"); });
  el("rw_emi_sum").textContent=a>0&&t.length?("For a loan of "+a+" points: "+t.join("  |  ")):"";
}
["rw_emi_n","rw_emi_d","rw_emi_f"].forEach(function(k){ for(var i=1;i<=4;i++) el(k+i).addEventListener("input",emiSum); });
el("rw_loan_amt").addEventListener("input",emiSum); el("rw_loan_fee").addEventListener("input",emiSum);
el("rw_loan_amt").addEventListener("input",loanSum); el("rw_loan_fee").addEventListener("input",loanSum);
function rwDur(e){
  var row=e.target.closest(".rwp"); if(row) row.querySelector(".pt").textContent=durText(rowMin(row));
}
el("rw_packs").addEventListener("input",rwDur);
el("rw_ltd").addEventListener("input",rwDur);
el("rw_packs").addEventListener("click",function(e){
  var b=e.target.closest("[data-del]"); if(!b) return;
  if(document.querySelectorAll("#rw_packs .rwp").length<=1){ var m=el("rw_msg"); say(m,"bad-t","Error: keep at least one normal package."); return; }
  b.closest(".rwp").remove();
});
el("rw_ltd").addEventListener("click",function(e){
  var b=e.target.closest("[data-del]"); if(!b) return;
  b.closest(".rwp").remove();
});
el("rw_addpack").onclick=function(){
  el("rw_packs").appendChild(packRow({name:"",cost:"",minutes:""},false));
};
el("rw_addltd").onclick=function(){
  el("rw_ltd").appendChild(packRow({name:"",cost:"",minutes:""},true));
};
el("mo_save").onclick=function(){
  var m=el("mo_msg"), btn=el("mo_save");
  var packs=readPacks().filter(function(p){ return p.ltd; });
  for(var q=0;q<packs.length;q++){
    var pp=packs[q];
    if(!isFinite(pp.cost)||pp.cost<1||pp.cost>1000000000||Math.floor(pp.cost)!==pp.cost){ say(m,"bad-t","Error: package "+(q+1)+": points must be a whole number, 1 or more."); return; }
    if(!isFinite(pp.minutes)||pp.minutes<1||pp.minutes>1000000000||Math.floor(pp.minutes)!==pp.minutes){ say(m,"bad-t","Error: package "+(q+1)+": write the ad-free time in days, hours or minutes (whole numbers)."); return; }
  }
  btn.disabled=true; say(m,"mut","Saving...");
  api("/admin/api/myoffer",{packs:packs}).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()));
    if(!r.error) loadRew();
  }).catch(function(){ btn.disabled=false; say(m,"bad-t","Network error"); });
};
var hsMore=0, hsBusy=false;
function hsRow(x, now){
  var kinds={earn:["Earned","ok"],bonus:["Daily claim","ok"],redeem:["Redeemed","acc"],refund:["Refund","ok"],loan:["Loan","gray"],repay:["Loan paid","ok"],buy:["Bought","acc"],promo:["Promo","ok"],send:["Sent","gray"],send_back:["Send returned","ok"],receive:["Received","ok"]}, k=kinds[x.kind]||[x.kind,"gray"];
  var pts=(x.points>0?"+":"")+x.points;
  return '<div class="dev"><span class="av">'+ic(x.kind==="earn"||x.kind==="bonus"?"plus":x.kind==="redeem"?"check":"clock")+'</span><div class="info"><div class="nm"><span class="pill '+k[1]+'">'+k[0]+'</span> <b>'+esc(pts)+' points</b> <span class="mut">balance '+esc(x.balance)+'</span></div>'+
  '<div class="meta"><span>'+esc(x.note||"")+'</span><span>'+esc(x.model||"Unknown device")+(x.app_ver?' v'+esc(x.app_ver):'')+'</span><span>id '+esc(x.device)+'</span><span>'+ago(x.at,now)+' ('+esc(new Date(x.at*1000).toLocaleString())+')</span></div></div></div>';
}
function loadHist(more){
  if(hsBusy) return;
  hsBusy=true;
  var u="/admin/api/reward-log?kind="+encodeURIComponent(el("hs_kind").value)+"&q="+encodeURIComponent(el("hs_q").value.trim());
  if(more && hsMore) u+="&before="+hsMore;
  api(u).then(function(r){
    hsBusy=false;
    if(!r || r.error){ el("hs_list").innerHTML='<div class="empty">'+esc((r&&r.error)||"Could not load")+'</div>'; return; }
    var h=more?el("hs_list").innerHTML:"";
    (r.rows||[]).forEach(function(x){ h+=hsRow(x,r.now); });
    if(!h) h='<div class="empty">No history yet.</div>';
    el("hs_list").innerHTML=h;
    hsMore=r.more||0;
    el("hs_more").style.display=hsMore?"inline-block":"none";
    var m=r.sum||{};
    el("hs_sum").textContent="All time: earned "+(m.earned||0)+" points | redeemed "+(m.spent||0)+" points | daily movie points "+(m.bonus||0)+" points | loans given "+(m.loans||0)+" points | loans paid from saved points "+(m.repaid||0)+" points | "+(m.lines||0)+" lines";
  }).catch(function(){ hsBusy=false; });
}
el("hs_go").onclick=function(){ loadHist(false); };
el("hs_kind").onchange=function(){ loadHist(false); };
el("hs_q").onkeydown=function(e){ if(e.key==="Enter") loadHist(false); };
el("hs_more").onclick=function(){ loadHist(true); };
function loadUses(){
  api("/admin/api/reward").then(function(r){
    if(!r || r.error) return;
    var rn=r.running||[], rh="";
    rn.forEach(function(x){
      var who=x.name?esc(x.name)+' <span class="pill gray">code '+esc(x.share_code||"-")+'</span>':'<span class="mut">no name set</span>';
      rh+='<div class="dev"><span class="av">'+ic("check")+'</span><div class="info"><div class="nm">'+who+' <span class="pill acc">'+(durText(x.left_min)||'0 min')+' left</span>'+(x.coupons>1?' <span class="pill gray">'+x.coupons+' coupons</span>':'')+'</div>'+
      '<div class="meta"><span>'+esc(x.model||"Unknown device")+(x.app_ver?' v'+esc(x.app_ver):'')+'</span><span>id '+esc(x.device)+'</span><span>ends '+esc(new Date(x.ends_at*1000).toLocaleString())+'</span></div>'+
      '<div class="meta"><span>used '+(durText(x.used_min)||'0 min')+' (charged)</span>'+'<span>'+(x.known?('<b>'+x.refund+' points</b> go back if cancelled'):'points of this coupon not known: cannot cancel')+'</span></div>'+
      (x.known?'<div class="inline" style="margin-top:8px"><button type="button" class="danger" data-ccancel="'+esc(x.code)+'" data-cmin="'+x.left_min+'" data-cused="'+x.used_min+'" data-cback="'+x.refund+'">Cancel and give back '+x.refund+' points</button></div>':'')+
      '</div></div>';
    });
    if(!rn.length) rh='<div class="empty">No user has ad-free time running now.</div>';
    el("rw_running").innerHTML=rh;
    el("rw_rcount").textContent="("+rn.length+")";
    var us=r.uses||[], uh="";
    us.forEach(function(x){
      uh+='<div class="dev"><span class="av">'+ic("check")+'</span><div class="info"><div class="nm">'+esc((x.code||"").slice(0,4)+"-"+(x.code||"").slice(4))+' <span class="pill acc">'+(durText(x.minutes)||'0 min')+'</span>'+(x.cancelled_at>0?' <span class="pill bad">Cancelled</span>':'')+'</div>'+
      '<div class="meta"><span>'+esc(x.model||"Unknown device")+(x.app_ver?' v'+esc(x.app_ver):'')+'</span><span>id '+esc(x.device)+'</span><span>used '+ago(x.used_at,r.now)+' ('+esc(new Date(x.used_at*1000).toLocaleString())+')</span></div></div></div>';
    });
    if(!us.length) uh='<div class="empty">No coupon has been used yet.</div>';
    el("rw_uses").innerHTML=uh;
    el("rw_ucount").textContent="(last "+us.length+")";
  }).catch(function(){});
}
el("cu_refresh").onclick=function(){ loadUses(); };
el("rw_running").addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-ccancel]"); if(!b) return;
  var code=b.getAttribute("data-ccancel"), back=b.getAttribute("data-cback"), used=b.getAttribute("data-cused"), left=b.getAttribute("data-cmin");
  ask({title:"Cancel this coupon?",text:"Ad-free time stops now. The user is charged for the "+(durText(Number(used))||"0 min")+" already used. The unused "+(durText(Number(left))||"0 min")+" are given back as "+back+" points. This cannot be undone.",ok:"Cancel coupon",danger:true}).then(function(y){
    if(!y) return;
    act(api("/admin/api/coupon-cancel",{code:code}),"Coupon cancelled.").then(function(r){ if(r && !r.error){ toast("ok", r.refunded+" points given back ("+(durText(r.left_min)||"0 min")+" not used)."); loadUses(); loadRew(); } });
  });
});
function xfWho(name, code, model, dev, avatar){
  var nm=name?esc(name):'<span class="mut">no name set</span>';
  var pic=avatar?'<img src="data:image/jpeg;base64,'+esc(avatar)+'" alt="" style="width:34px;height:34px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:8px">':'';
  return '<div>'+pic+'<b>'+nm+'</b> <span class="pill gray">code '+esc(code||"-")+'</span></div><div class="mut" style="font-size:12.5px;margin:2px 0 0 '+(avatar?'42':'0')+'px">'+esc(model||"Unknown device")+' | id '+esc(dev)+'</div>';
}
function loadXfer(){
  api("/admin/api/transfers").then(function(r){
    if(!r || r.error) return;
    var st=r.stats||{}, os=r.transfers||[], h="";
    el("xf_stats").textContent="Waiting: "+(st.pending||0)+" | approved: "+(st.done||0)+" | points moved: "+(st.points||0)+" | service charge collected: "+(st.fees||0);
    el("xf_count").textContent="("+(st.pending||0)+" waiting)";
    os.forEach(function(x){
      var cls=x.status==="done"?"ok":(x.status==="pending"?"acc":(x.status==="cancelled"?"gray":"bad"));
      var lbl=x.status==="done"?"approved":(x.status==="cancelled"?"undone by sender":x.status);
      h+='<div class="dev" style="align-items:flex-start"><span class="av">'+ic("users")+'</span><div class="info"><div class="nm">#'+x.id+' <span class="pill acc">'+x.points+' points</span>'+(x.fee?' <span class="pill gray">+ '+x.fee+' charge</span>':'')+' <span class="pill '+cls+'">'+esc(lbl)+'</span></div>'+
      '<div style="margin-top:8px"><div class="mut" style="font-size:12px">FROM (sender)</div>'+xfWho(x.from_name,x.from_code,x.from_model,x.from_dev,x.from_avatar)+'</div>'+
      '<div style="margin-top:8px"><div class="mut" style="font-size:12px">TO (receiver)</div>'+xfWho(x.to_name,x.to_code,x.to_model,x.to_dev,x.to_avatar)+'</div>'+
      '<div class="meta"><span>'+ago(x.created_at,r.now)+' ('+esc(new Date(x.created_at*1000).toLocaleString())+')</span>'+(x.note?'<span>'+esc(x.note)+'</span>':'')+'</div></div>';
      if(x.status==="pending") h+='<div class="acts"><button type="button" class="ib" data-xok="'+x.id+'" data-p="'+x.points+'" title="Approve: give the points to the receiver">'+ic("check")+'</button><button type="button" class="ib gray" data-xno="'+x.id+'" title="Reject: points go back to the sender">'+ic("ban")+'</button></div>';
      h+='</div>';
    });
    if(!os.length) h='<div class="empty">No point sharing request yet.</div>';
    el("xf_list").innerHTML=h;
  }).catch(function(){});
}
el("xf_list").addEventListener("click",function(e){
  var ok=e.target.closest("[data-xok]"), no=e.target.closest("[data-xno]");
  function send(body, okText){ act(api("/admin/api/transfer-action",body),okText).then(function(){ loadXfer(); }); }
  if(ok){
    var id=Number(ok.getAttribute("data-xok")), pts=ok.getAttribute("data-p");
    ask({title:"Approve and send "+pts+" points?",text:"Request #"+id+". The points are added to the receiver now. They were already taken from the sender.",ok:"Approve"}).then(function(y){
      if(y) send({id:id,action:"approve"},"Points sent to the receiver.");
    });
  } else if(no){
    var nid=Number(no.getAttribute("data-xno"));
    ask({title:"Reject this request?",text:"The points go back to the sender. Why is it rejected? (optional)",input:true,ok:"Reject",danger:true}).then(function(why){
      if(why!==null) send({id:nid,action:"reject",note:why},"Request rejected, points returned to the sender.");
    });
  }
});
el("xf_clear").onclick=function(){
  clearList("transfers","Clear finished requests?","All approved, rejected and undone point-sharing requests are deleted from this list (users also lose them from their list). Waiting requests stay. This cannot be undone.","Finished requests cleared.",function(){ loadXfer(); });
};
function clearList(what, title, text, okText, reload){
  ask({title:title,text:text,ok:"Clear all",danger:true}).then(function(y){
    if(!y) return;
    act(api("/admin/api/clear-history",{what:what}),okText).then(function(r){ if(r && !r.error) reload(); });
  });
}
el("hs_clear").onclick=function(){
  clearList("points","Clear all points history?","Every line of the points history is deleted for all users (users also lose it in their app). Points balances, coupons and orders are not changed. This cannot be undone.","Points history cleared.",function(){ loadHist(false); });
};
el("cu_clear").onclick=function(){
  clearList("uses","Clear all coupon uses?","All used coupons are deleted from this list (users also lose them from their Used list). Unused coupons and ad-free time that is running are not changed. This cannot be undone.","Coupon uses cleared.",function(){ loadUses(); loadRew(); });
};
el("sl_clear").onclick=function(){
  clearList("orders","Clear finished requests?","All approved and rejected point requests are deleted. Waiting requests stay. The money and points counters above start again from the requests that are left. This cannot be undone.","Finished requests cleared.",function(){ loadSell(false); });
};
function feeSum(){
  var pct=Number(el("rw_fee_pct").value)||0, mn=Number(el("rw_fee_min").value)||0, fr=Number(el("rw_fee_free").value)||0, n=el("rw_fee_sum");
  if(!(pct>0) && !(mn>0)){ n.textContent="No service charge: sharing 100 points costs the sender 100 points."; return; }
  function fee(p){ return (fr>0 && p<=fr) ? 0 : Math.max(mn, Math.ceil(p*pct/100)); }
  var t="Example: a user shares 100 points. The charge is "+fee(100)+", so "+(100+fee(100))+" points leave the sender and the friend gets 100.";
  if(fr>0){ var big=fr+1; t+=" Up to "+fr+" points: free. Sending "+big+" points: charge "+fee(big)+" (the charge is on the whole amount once it is above "+fr+")."; }
  n.textContent=t;
}
["rw_fee_pct","rw_fee_min","rw_fee_free"].forEach(function(i){ el(i).addEventListener("input",feeSum); });
function ciSum(){
  var b=Number(el("rw_ci_base").value)||0, st=Number(el("rw_ci_step").value)||0, mx=Number(el("rw_ci_max").value)||0, a=[];
  for(var i=0;i<7;i++){ var p=b+st*i; if(mx>0 && p>mx) p=mx; a.push(p); }
  el("rw_ci_sum").textContent="Days 1 to 7 in a row give: "+a.join(", ")+" points"+(mx>0?" (never more than "+mx+")":"")+".";
}
["rw_ci_base","rw_ci_step","rw_ci_max"].forEach(function(i){ el(i).addEventListener("input",ciSum); });

// ---- find a user by 4-digit code / id, then give or take points ----
function ufCard(u){
  var pic=u.name?esc(u.name):'<span class="mut">no name set</span>';
  var nm0=String(u.name||"").trim(), av0=u.avatar?'<img alt="" decoding="async" src="data:image/jpeg;base64,'+esc(u.avatar)+'">':(nm0?esc(Array.from(nm0)[0].toUpperCase()):ic("users"));
  return '<div class="dev" style="align-items:flex-start" data-user="'+esc(u.code||u.id)+'" data-nm="'+esc(u.name||u.code||u.id)+'"><span class="av">'+av0+'</span><div class="info">'+
    '<div class="nm"><b>'+pic+'</b> <span class="pill gray">code '+esc(u.code||"-")+'</span>'+(u.banned?' <span class="pill bad">banned</span>':'')+'</div>'+
    '<div class="mut" style="font-size:12.5px;margin-top:2px">'+esc(u.model||"Unknown device")+' | id '+esc(u.id)+(u.app_ver?' | v'+esc(u.app_ver):'')+'</div>'+
    '<div style="margin-top:8px"><span class="pill acc">'+u.points+' points</span> <span class="pill gray">earned '+u.earned+'</span>'+(u.debt?' <span class="pill bad">loan '+u.debt+'</span>':'')+(u.streak?' <span class="pill ok">streak '+u.streak+'</span>':'')+'</div>'+
    '<div class="inline" style="margin-top:10px"><input class="uf_amt" type="number" min="1" placeholder="Points" style="width:110px"><input class="uf_note" maxlength="50" placeholder="Note (optional)" style="flex:1;min-width:120px">'+
    '<button type="button" data-uact="add">+ Give</button><button type="button" class="danger" data-uact="deduct">- Take</button></div></div></div>';
}
function ufFind(){
  var q=el("uf_q").value.trim(), box=el("uf_res");
  if(!q){ box.innerHTML=""; return Promise.resolve(); }
  return api("/admin/api/user-find?q="+encodeURIComponent(q)).then(function(r){
    if(!r || r.error){ box.innerHTML='<div class="empty">'+esc((r&&r.error)||"Could not search.")+'</div>'; return; }
    var us=r.users||[];
    box.innerHTML=us.length?us.map(ufCard).join(""):'<div class="empty">No user found with this code or id. A user only has a code after he opened Share points once.</div>';
  }).catch(function(){});
}
el("uf_go").onclick=ufFind;
el("uf_q").addEventListener("keydown",function(e){ if(e.key==="Enter"){ e.preventDefault(); ufFind(); } });
el("uf_res").addEventListener("click",function(e){
  var b=e.target.closest("[data-uact]"); if(!b) return;
  var card=b.closest("[data-user]"), amt=Number(card.querySelector(".uf_amt").value), note=card.querySelector(".uf_note").value.trim();
  var add=b.getAttribute("data-uact")==="add", who=card.getAttribute("data-nm");
  if(!isFinite(amt) || amt<1 || Math.floor(amt)!==amt){ card.querySelector(".uf_amt").focus(); toast("bad","Type how many points (a whole number, 1 or more)."); return; }
  ask({title:(add?"Give ":"Take ")+amt+" points "+(add?"to ":"from ")+who+"?",text:add?"The points are added to his balance now.":"The points are taken from his balance now.",ok:add?"Give":"Take",danger:!add}).then(function(y){
    if(!y) return;
    act(api("/admin/api/user-points",{user:card.getAttribute("data-user"),action:b.getAttribute("data-uact"),amount:amt,note:note}),add?"Points given.":"Points taken.").then(function(r){
      if(r && !r.error){ ufFind(); loadRew(); }
    });
  });
});
function loadRew(){
  api("/admin/api/reward").then(function(r){
    if(!r || r.error) return;
    el("rw_on").checked=!!r.enabled;
    el("rw_points").value=r.ad_points; el("rw_watch").value=r.watch_sec; el("rw_cool").value=r.cooldown_sec;
    el("rw_cap").value=r.daily_cap;
    var tr_=el("rw_tiers"); tr_.innerHTML=""; (r.daily_tiers||[]).forEach(function(t){ tr_.appendChild(tierRow(t)); }); el("rw_loan_on").checked=!!r.loan_on; el("rw_loan_amt").value=r.loan_amount; el("rw_loan_fee").value=r.loan_fee; el("rw_loan_cut").value=r.loan_cut==null?100:r.loan_cut; el("rw_loan_days").value=r.loan_days||0; el("rw_loan_late").value=r.loan_late||0; el("rw_loan_auto").checked=!!r.loan_auto; emiLoad(r.loan_emi); loanSum(); emiSum();
    var pk=el("rw_packs"), pl=el("rw_ltd"); pk.innerHTML=""; pl.innerHTML=""; (r.packs||[]).forEach(function(p){ (p.ltd?pl:pk).appendChild(packRow(p,!!p.ltd)); });
    el("rw_days").value=r.coupon_days; el("rw_url").value=r.reward_url||"";
    el("rw_fee_pct").value=r.share_fee_pct||0; el("rw_fee_min").value=r.share_fee_min||0; el("rw_fee_free").value=r.share_fee_free||0;
    el("rw_ref_on").checked=!!r.ref_on; el("rw_ref_inv").value=r.ref_inviter||0; el("rw_ref_fr").value=r.ref_friend||0; el("rw_ref_max").value=r.ref_max||0; el("rw_ref_link").value=r.ref_link||"";
    el("rw_ci_on").checked=!!r.ci_on; el("rw_ci_base").value=(r.ci_base==null?5:r.ci_base); el("rw_ci_step").value=(r.ci_step==null?2:r.ci_step); el("rw_ci_max").value=r.ci_max||0;
    el("rw_stop_on").checked=(r.stop_on==null?1:!!r.stop_on); el("rw_stop_fee").value=r.stop_fee||0; el("rw_stop_refund").checked=!!r.stop_refund;
    feeSum(); ciSum();
    var s=r.stats||{};
    el("rw_stats").textContent="Phones with points: "+(s.devices||0)+" | points waiting to be used: "+(s.points||0)+" | points earned so far: "+(s.earned||0)+" | coupons made: "+(s.coupons||0)+" ("+(s.used||0)+" used) | points owed from loans: "+(s.debt||0)+" ("+(s.debtors||0)+" phones)";
  }).catch(function(){});
}
el("rw_save").onclick=function(){
  var m=el("rw_msg"), btn=el("rw_save");
  var f=[["rw_points","Points per ad",1],["rw_watch","Wait time",1],["rw_cool","Pause between ads",0],["rw_cap","Daily limit",0],["rw_days","Coupon validity",0],["rw_stop_fee","Charge for stopping ad-free time",0],["rw_loan_amt","Loan amount",1],["rw_loan_fee","Loan charge",0],["rw_loan_cut","Loan share of earnings",0],["rw_loan_days","Loan days to pay back",0],["rw_loan_late","Loan late charge",0],["rw_fee_pct","Service charge",0],["rw_fee_min","Smallest service charge",0],["rw_fee_free","Free up to",0],["rw_ref_inv","Invite points (inviter)",0],["rw_ref_fr","Invite points (friend)",0],["rw_ref_max","Friends one user can invite",0],["rw_ci_base","Check-in day 1 points",1],["rw_ci_step","Check-in extra points per day",0],["rw_ci_max","Check-in most points per day",0]];
  for(var k=0;k<f.length;k++){
    var n=Number(el(f[k][0]).value);
    if(el(f[k][0]).value.trim()==="" || !isFinite(n) || n<f[k][2] || n>(f[k][0]==="rw_fee_pct"?100:1000000000) || Math.floor(n)!==n){
      el(f[k][0]).focus(); say(m,"bad-t","Error: "+f[k][1]+" must be a whole number, "+f[k][2]+" or more."); return;
    }
  }
  var tiers=readTiers(), seenM={};
  for(var ti=0;ti<tiers.length;ti++){
    var tt=tiers[ti];
    if(!isFinite(tt.movies)||tt.movies<1||tt.movies>1000||Math.floor(tt.movies)!==tt.movies){ say(m,"bad-t","Error: Daily point Claim step "+(ti+1)+": movies must be a whole number from 1 to 1000."); return; }
    if(!isFinite(tt.points)||tt.points<1||tt.points>1000000000||Math.floor(tt.points)!==tt.points){ say(m,"bad-t","Error: Daily point Claim step "+(ti+1)+": points must be a whole number, 1 or more."); return; }
    if(seenM[tt.movies]){ say(m,"bad-t","Error: Daily point Claim: two steps have "+tt.movies+" movies."); return; }
    seenM[tt.movies]=1;
  }
  var packs=readPacks();
  if(packs.length<1){ say(m,"bad-t","Error: add at least one package."); return; }
  for(var q=0;q<packs.length;q++){
    var pp=packs[q];
    if(!isFinite(pp.cost)||pp.cost<1||pp.cost>1000000000||Math.floor(pp.cost)!==pp.cost){ say(m,"bad-t","Error: package "+(q+1)+": points must be a whole number, 1 or more."); return; }
    if(!isFinite(pp.minutes)||pp.minutes<1||pp.minutes>1000000000||Math.floor(pp.minutes)!==pp.minutes){ say(m,"bad-t","Error: package "+(q+1)+": write the ad-free time in days, hours or minutes (whole numbers)."); return; }
  }
  var u=el("rw_url").value.trim();
  if(!adOk(u)){ el("rw_url").focus(); say(m,"bad-t","Error: Reward ad link must start with https:// and have no spaces or quotes."); return; }
  var rl=el("rw_ref_link").value.trim();
  if(!adOk(rl)){ el("rw_ref_link").focus(); say(m,"bad-t","Error: Invite download link must start with https:// and have no spaces or quotes."); return; }
  btn.disabled=true; say(m,"mut","Saving...");
  api("/admin/api/reward",{
    enabled:el("rw_on").checked, ad_points:Number(el("rw_points").value), watch_sec:Number(el("rw_watch").value),
    cooldown_sec:Number(el("rw_cool").value), daily_cap:Number(el("rw_cap").value),
    packs:packs, coupon_days:Number(el("rw_days").value), reward_url:u,
    loan_on:el("rw_loan_on").checked, loan_amount:Number(el("rw_loan_amt").value), loan_fee:Number(el("rw_loan_fee").value),
    loan_cut:Number(el("rw_loan_cut").value), loan_days:Number(el("rw_loan_days").value), loan_late:Number(el("rw_loan_late").value), loan_auto:el("rw_loan_auto").checked, loan_emi:emiRead(),
    daily_tiers:tiers,
    share_fee_pct:Number(el("rw_fee_pct").value), share_fee_min:Number(el("rw_fee_min").value), share_fee_free:Number(el("rw_fee_free").value),
    ref_on:el("rw_ref_on").checked, ref_inviter:Number(el("rw_ref_inv").value), ref_friend:Number(el("rw_ref_fr").value), ref_max:Number(el("rw_ref_max").value), ref_link:rl,
    stop_on:el("rw_stop_on").checked, stop_fee:Number(el("rw_stop_fee").value), stop_refund:el("rw_stop_refund").checked,
    ci_on:el("rw_ci_on").checked, ci_base:Number(el("rw_ci_base").value), ci_step:Number(el("rw_ci_step").value), ci_max:Number(el("rw_ci_max").value)
  }).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()));
    if(!r.error) loadRew();
  }).catch(function(){btn.disabled=false;say(m,"bad-t","Network error");});
};
function slRow(p, ltd){
  var d=document.createElement("div"); d.className="dev slp"; d.setAttribute("data-id",p.id||""); d.setAttribute("data-ltd",ltd?"1":"");
  var ended=p.disc_until>0 && p.disc_until<=Math.floor(Date.now()/1000) && (ltd || p.disc>0);
  var line2=ltd?
    '<span class="mut">Limited offer ends</span><input class="su" type="datetime-local" title="Empty = no timer (stays until you remove it)" value="'+esc(offDate(p.disc_until))+'"><span class="mut sdn">'+(ended?"Offer ended (hidden in the app)":"")+'</span>':
    '<span class="mut">Discount</span><input class="sd" style="width:64px" type="number" min="0" max="99" placeholder="0" title="Percent off the price, 0 = no discount" value="'+esc(p.disc||"")+'"><span class="mut">% until</span>'+
    '<input class="su" type="datetime-local" title="Empty = no timer (the discount stays until you set it to 0)" value="'+esc(offDate(p.disc_until))+'"><span class="mut sdn">'+(ended?"Discount ended":"")+'</span>';
  d.innerHTML='<div class="info"><div class="inline"><input class="sn" style="width:120px" maxlength="20" placeholder="Name" value="'+esc(p.name||"")+'">'+
  '<input class="sp" style="width:100px" type="number" min="1" placeholder="Points" value="'+esc(p.points||"")+'"><span class="mut">points for</span>'+
  '<input class="sc" style="width:90px" type="number" min="1" placeholder="Price" value="'+esc(p.price||"")+'"><span class="mut">Taka</span></div>'+
  '<div class="inline" style="margin-top:8px">'+line2+'</div>'+(ltd?'<div class="inline" style="margin-top:8px">'+audLine(p,"s")+'</div>':'')+'</div>'+
  '<div class="acts"><button type="button" class="ib gray" data-del="1" title="Remove">'+ic("trash")+'</button></div>';
  return d;
}
function slRead(){
  var out=[];
  document.querySelectorAll("#sl_packs .slp, #sl_ltd .slp").forEach(function(r){
    var ltd=r.getAttribute("data-ltd")==="1", dd=r.querySelector(".sd");
    out.push({id:Number(r.getAttribute("data-id"))||0, name:r.querySelector(".sn").value.trim(),
      points:Number(r.querySelector(".sp").value), price:Number(r.querySelector(".sc").value), ltd:ltd?1:0,
      disc:dd?Number(dd.value||0):0, disc_until:offTs(r.querySelector(".su").value),
      aud:audRead(r,"s").aud, aud_days:audRead(r,"s").aud_days});
  });
  return out;
}
el("sl_add").onclick=function(){
  el("sl_packs").appendChild(slRow({},false));
};
el("sl_addltd").onclick=function(){
  el("sl_ltd").appendChild(slRow({},true));
};
function slDel(e){
  var b=e.target.closest("[data-del]"); if(!b) return;
  var row=b.closest(".slp"); if(row) row.parentNode.removeChild(row);
}
el("sl_packs").addEventListener("click",slDel);
el("sl_ltd").addEventListener("click",slDel);
function loadSell(withConfig){
  api("/admin/api/sell").then(function(r){
    if(!r || r.error) return;
    if(withConfig){
      el("sl_on").checked=!!r.enabled; el("sl_ofname").value=r.offer_name||""; el("sl_info").value=r.info||""; el("sl_link").value=r.link||"";
      var pk=el("sl_packs"), pl=el("sl_ltd"); pk.innerHTML=""; pl.innerHTML=""; (r.packs||[]).forEach(function(p){ (p.ltd?pl:pk).appendChild(slRow(p,!!p.ltd)); });
    }
    var st=r.stats||{};
    el("sl_stats").textContent="Orders waiting: "+(st.pending||0)+" | approved: "+(st.done||0)+" | points sold: "+(st.points||0)+" | money received: "+(st.money||0)+" Taka";
    var os=r.orders||[], h="";
    os.forEach(function(x){
      var cls=x.status==="done"?"ok":(x.status==="pending"?"acc":"bad");
      h+='<div class="dev"><span class="av">'+ic("check")+'</span><div class="info"><div class="nm">#'+x.id+' '+esc(x.pack_name||"")+' <span class="pill acc">'+x.points+' points</span> <span class="pill">'+x.price+' Taka</span> <span class="pill '+cls+'">'+esc(x.status)+'</span></div>'+
      '<div class="meta"><span>'+esc(x.model||"Unknown device")+'</span><span>id '+esc(x.device)+'</span><span>'+ago(x.created_at,r.now)+'</span>'+(x.note?'<span>'+esc(x.note)+'</span>':'')+'</div></div>';
      if(x.status==="pending") h+='<div class="acts"><button type="button" class="ib" data-ok="'+x.id+'" data-p="'+x.points+'" title="Approve: add the points">'+ic("check")+'</button><button type="button" class="ib gray" data-no="'+x.id+'" title="Reject">'+ic("ban")+'</button></div>';
      h+='</div>';
    });
    if(!os.length) h='<div class="empty">No point order yet.</div>';
    el("sl_orders").innerHTML=h;
    el("sl_count").textContent="("+st.pending+" waiting)";
  }).catch(function(){});
}
el("sl_orders").addEventListener("click",function(e){
  var ok=e.target.closest("[data-ok]"), no=e.target.closest("[data-no]");
  function send(body, okText){ act(api("/admin/api/sell-order",body),okText).then(function(){ loadSell(false); }); }
  if(ok){
    var id=Number(ok.getAttribute("data-ok")), pts=ok.getAttribute("data-p");
    ask({title:"Add "+pts+" points?",text:"Request #"+id+". Add the points only after you have agreed on the payment with the user.",ok:"Add points"}).then(function(y){
      if(y) send({id:id,action:"approve"},"Points added.");
    });
  } else if(no){
    var nid=Number(no.getAttribute("data-no"));
    ask({title:"Reject this request?",text:"Why is it rejected? (optional, the user sees it)",input:true,ok:"Reject",danger:true}).then(function(why){
      if(why!==null) send({id:nid,action:"reject",note:why},"Order rejected.");
    });
  }
});
el("sl_save").onclick=function(){
  var m=el("sl_msg"), btn=el("sl_save"), packs=slRead();
  for(var q=0;q<packs.length;q++){
    var pp=packs[q];
    if(!isFinite(pp.points)||pp.points<1||pp.points>1000000000||Math.floor(pp.points)!==pp.points){ say(m,"bad-t","Error: package "+(q+1)+": points must be a whole number, 1 or more."); return; }
    if(!isFinite(pp.price)||pp.price<1||pp.price>1000000000||Math.floor(pp.price)!==pp.price){ say(m,"bad-t","Error: package "+(q+1)+": price must be a whole number, 1 or more."); return; }
    if(!isFinite(pp.disc)||pp.disc<0||pp.disc>99||Math.floor(pp.disc)!==pp.disc){ say(m,"bad-t","Error: package "+(q+1)+": discount must be a whole number from 0 to 99."); return; }
  }
  if(el("sl_on").checked && !packs.length){ say(m,"bad-t","Error: add at least one package before you turn selling on."); return; }
  btn.disabled=true; say(m,"mut","Saving...");
  api("/admin/api/sell",{enabled:el("sl_on").checked, packs:packs, offer_name:el("sl_ofname").value.trim(), info:el("sl_info").value.trim(), link:el("sl_link").value.trim()}).then(function(r){
    btn.disabled=false;
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):("Saved at "+new Date().toLocaleTimeString()));
    if(!r.error) loadSell(true);
  }).catch(function(){btn.disabled=false;say(m,"bad-t","Network error");});
};
function loadPromo(){
  api("/admin/api/promo").then(function(r){
    if(!r || r.error) return;
    var h="";
    (r.codes||[]).forEach(function(x){
      var ended=x.expires_at>0 && x.expires_at<=r.now, full=x.max_uses>0 && x.used>=x.max_uses;
      var st=!x.active?"Off":(ended?"Ended":(full?"Full":"Active"));
      h+='<div class="dev"><span class="av">'+ic("check")+'</span><div class="info"><div class="nm"><b>'+esc(x.code)+'</b> <span class="pill acc">'+x.points+' points</span> <span class="pill '+(st==="Active"?"ok":"bad")+'">'+st+'</span></div>'+
      '<div class="meta"><span>used '+x.used+(x.max_uses>0?(" / "+x.max_uses):" (no limit)")+'</span><span>'+(x.expires_at>0?("ends "+esc(new Date(x.expires_at*1000).toLocaleDateString())):"never ends")+'</span></div></div>'+
      '<div class="acts"><button type="button" class="ib gray" data-pt="'+esc(x.code)+'" title="Turn on / off">'+ic("ban")+'</button><button type="button" class="ib gray" data-pd="'+esc(x.code)+'" title="Delete">'+ic("trash")+'</button></div></div>';
    });
    if(!(r.codes||[]).length) h='<div class="empty">No promo code yet.</div>';
    el("pm_list").innerHTML=h;
  }).catch(function(){});
}
el("pm_add").onclick=function(){
  var m=el("pm_msg");
  var code=el("pm_code").value.trim().toUpperCase(), pts=Number(el("pm_pts").value), mx=Number(el("pm_max").value||0), days=Number(el("pm_days").value||0);
  if(code.length<3){ say(m,"bad-t","Error: type a code (3 to 20 letters or numbers)."); return; }
  if(!isFinite(pts)||pts<1||Math.floor(pts)!==pts){ say(m,"bad-t","Error: points must be a whole number, 1 or more."); return; }
  say(m,"mut","Saving...");
  api("/admin/api/promo",{action:"add",code:code,points:pts,max_uses:mx,days:days}).then(function(r){
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):"Code added.");
    if(!r.error){ el("pm_code").value=""; el("pm_pts").value=""; el("pm_max").value=""; el("pm_days").value=""; loadPromo(); }
  }).catch(function(){ say(m,"bad-t","Network error"); });
};
el("pm_list").addEventListener("click",function(e){
  var t=e.target.closest("[data-pt]"), d=e.target.closest("[data-pd]");
  function send(body, okText){ act(api("/admin/api/promo",body),okText).then(function(){ loadPromo(); }); }
  if(t) send({action:"toggle",code:t.getAttribute("data-pt")},"Code updated.");
  else if(d){
    var code=d.getAttribute("data-pd");
    ask({title:"Delete code "+code+"?",ok:"Delete",danger:true}).then(function(y){ if(y) send({action:"delete",code:code},"Code deleted."); });
  }
});
var offersData=[];
function offDate(ts){ if(!ts) return ""; var d=new Date(ts*1000-new Date().getTimezoneOffset()*60000); return d.toISOString().slice(0,16); }
function offTs(v){ if(!v) return 0; var t=new Date(v).getTime(); return isFinite(t)?Math.floor(t/1000):0; }
function offReset(){
  ["of_id","of_title","of_badge","of_details","of_code","of_sort","of_url","of_btn","of_start","of_end"].forEach(function(i){ el(i).value=""; });
  el("of_head").innerHTML=ic("plus")+"Add an offer"; el("of_cancel").style.display="none";
}
function loadOffers(){
  api("/admin/api/offers").then(function(r){
    if(!r || r.error) return;
    offersData=r.offers||[];
    var h="";
    offersData.forEach(function(x){
      var ended=x.ends_at>0 && x.ends_at<=r.now, soon=x.starts_at>r.now;
      var st=!x.active?"Off":(ended?"Ended":(soon?"Not started":"Live"));
      h+='<div class="dev"><span class="av">'+ic("gift")+'</span><div class="info"><div class="nm"><b>'+esc(x.title)+'</b> '+(x.badge?'<span class="pill acc">'+esc(x.badge)+'</span> ':'')+'<span class="pill '+(st==="Live"?"ok":"bad")+'">'+st+'</span></div>'+
      '<div class="meta">'+(x.code?'<span>code '+esc(x.code)+'</span>':'')+'<span>'+(x.starts_at>0?("from "+esc(new Date(x.starts_at*1000).toLocaleString())):"from now")+'</span><span>'+(x.ends_at>0?("until "+esc(new Date(x.ends_at*1000).toLocaleString())):"never ends")+'</span><span>order '+x.sort+'</span></div></div>'+
      '<div class="acts"><button type="button" class="ib gray" data-oe="'+x.id+'" title="Edit">'+ic("edit")+'</button><button type="button" class="ib gray" data-ot="'+x.id+'" title="Turn on / off">'+ic("ban")+'</button><button type="button" class="ib gray" data-od="'+x.id+'" title="Delete">'+ic("trash")+'</button></div></div>';
    });
    if(!offersData.length) h='<div class="empty">No offer yet.</div>';
    el("of_list").innerHTML=h;
    el("of_count").textContent=offersData.length?("("+offersData.length+")"):"";
  }).catch(function(){});
}
el("of_save").onclick=function(){
  var m=el("of_msg"), id=Number(el("of_id").value||0);
  var title=el("of_title").value.trim();
  if(!title){ say(m,"bad-t","Error: type a title."); return; }
  say(m,"mut","Saving...");
  api("/admin/api/offers",{action:id?"edit":"add",id:id,title:title,badge:el("of_badge").value,details:el("of_details").value,code:el("of_code").value,
    url:el("of_url").value,button:el("of_btn").value,sort:Number(el("of_sort").value||0),starts_at:offTs(el("of_start").value),ends_at:offTs(el("of_end").value)}).then(function(r){
    say(m,r.error?"bad-t":"ok-t",r.error?("Error: "+r.error):(id?"Offer saved.":"Offer added."));
    if(!r.error){ offReset(); loadOffers(); }
  }).catch(function(){ say(m,"bad-t","Network error"); });
};
el("of_cancel").onclick=function(){ offReset(); };
el("of_list").addEventListener("click",function(e){
  var ed=e.target.closest("[data-oe]"), t=e.target.closest("[data-ot]"), d=e.target.closest("[data-od]");
  function send(body, okText){ act(api("/admin/api/offers",body),okText).then(function(){ loadOffers(); }); }
  if(ed){
    var x=offersData.filter(function(o){ return String(o.id)===ed.getAttribute("data-oe"); })[0]; if(!x) return;
    el("of_id").value=x.id; el("of_title").value=x.title; el("of_badge").value=x.badge; el("of_details").value=x.details; el("of_code").value=x.code;
    el("of_sort").value=x.sort; el("of_url").value=x.url; el("of_btn").value=x.button; el("of_start").value=offDate(x.starts_at); el("of_end").value=offDate(x.ends_at);
    el("of_head").innerHTML=ic("edit")+"Edit offer"; el("of_cancel").style.display="";
    el("of_title").scrollIntoView({behavior:"smooth",block:"center"});
  } else if(t) send({action:"toggle",id:Number(t.getAttribute("data-ot"))},"Offer updated.");
  else if(d){
    var id=Number(d.getAttribute("data-od"));
    ask({title:"Delete this offer?",ok:"Delete",danger:true}).then(function(y){ if(y) send({action:"delete",id:id},"Offer deleted."); });
  }
});
function audName(a, d){
  if(a==="new") return "new users (last "+(d||7)+" days)";
  if(a==="old") return "older users ("+(d||7)+"+ days)";
  if(a==="adfree") return "users with ad-free time";
  if(a==="noadfree") return "users without ad-free time";
  return "everybody";
}
var paKeys=["upd","pack","offer","checkin","claim","ending","adfree","welcome","comeback","streak"], paHours=["checkin_hour","claim_hour","offer_before","adfree_before","comeback_days","streak_hour"];
function loadAuto(){
  el("pa_save").disabled=true;
  api("/admin/api/push-auto").then(function(r){
    if(!r || r.error) return;
    paKeys.forEach(function(k){ el("pa_"+k).checked=!!r[k]; });
    paHours.forEach(function(k){ el("pa_"+k).value=r[k]; });
    el("pa_save").disabled=false;
  }).catch(function(){});
}
el("pa_save").onclick=function(){
  var b={};
  paKeys.forEach(function(k){ b[k]=el("pa_"+k).checked?1:0; });
  paHours.forEach(function(k){ b[k]=Number(el("pa_"+k).value); });
  act(api("/admin/api/push-auto",b),"Saved.").then(function(){ loadAuto(); });
};
var pushData=[];
function loadPush(){
  api("/admin/api/push").then(function(r){
    if(!r || r.error) return;
    pushData=r.rows||[];
    var h="";
    pushData.forEach(function(x){
      var go=x.movie_id?("opens movie "+esc(x.movie_id)):(x.link_url?"opens a link":"opens the app");
      h+='<div class="dev"><span class="av">'+ic("bell")+'</span><div class="info"><div class="nm"><b>'+esc(x.title||"(no title)")+'</b> <span class="pill '+(x.source!=="admin"?"acc":"ok")+'">'+(x.source!=="admin"?"auto":"admin")+'</span></div>'+
      '<div class="meta"><span>'+esc(x.body)+'</span></div>'+
      '<div class="meta"><span>'+esc(new Date(x.created_at*1000).toLocaleString())+'</span><span>to '+esc(audName(x.audience,x.aud_days))+'</span><span>'+go+'</span></div>'+
      '<div class="meta"><span class="pill ok">Received '+(x.got||0)+'</span><span class="pill acc">Opened '+(x.opened||0)+'</span></div></div>'+
      '<div class="acts"><button type="button" class="ib gray" data-pwho="'+x.id+'" title="Who got it / who opened it">'+ic("users")+'</button> <button type="button" class="ib gray" data-pdel="'+x.id+'" title="Delete (phones that did not get it yet will not get it)">'+ic("trash")+'</button></div></div>'+
      '<div id="pwho_'+x.id+'" style="display:none;padding:2px 2px 14px;border-bottom:1px solid var(--line)"></div>';
    });
    if(!pushData.length) h='<div class="empty">No message yet.</div>';
    el("push_list").innerHTML=h;
    el("pm_clear").disabled=!pushData.length;
    el("pm_count").textContent=pushData.length?("("+pushData.length+")"):"";
  }).catch(function(){});
}
el("pm_send").onclick=function(){
  var m=el("push_status"), btn=el("pm_send");
  var title=el("pm_title").value.trim(), body=el("pm_body").value.trim(), url=el("pm_url").value.trim(), movie=el("pm_movie").value.trim();
  if(!title && !body){ say(m,"bad-t","Error: write a title or a message."); return; }
  var aud=el("pm_aud").value;
  ask({title:"Send this notification to "+audName(aud,Number(el("pm_audd").value||7))+"?",ok:"Send"}).then(function(y){
    if(!y) return;
    btn.disabled=true; say(m,"mut","Sending...");
    api("/admin/api/push",{action:"send",title:title,body:body,link_url:url,movie_id:movie,audience:aud,aud_days:Number(el("pm_audd").value||7)}).then(function(r){
      btn.disabled=false;
      if(r.error){ say(m,"bad-t","Error: "+r.error); return; }
      say(m,r.fcm&&r.fcm.indexOf("error")===0?"bad-t":"ok-t",r.duplicate?"Same message was sent a moment ago, not sent again.":("Saved at "+new Date().toLocaleTimeString()+". "+(r.fcm==="ok"?"Instant push (Firebase) sent: phones get it in a few seconds.":(r.fcm==="off"?"Firebase is not set up here, phones get it within about 30 minutes.":"Firebase problem, phones get it within about 30 minutes: "+r.fcm))));
      if(!r.duplicate){ el("pm_title").value=""; el("pm_body").value=""; el("pm_url").value=""; el("pm_movie").value=""; }
      loadPush();
    }).catch(function(){ btn.disabled=false; say(m,"bad-t","Network error"); });
  });
};
el("pm_clear").onclick=function(){
  ask({title:"Clear all messages?",text:"Every message in this list and its Received / Opened record is deleted. Phones that did not get a message yet will not get it. Notifications already shown on phones stay. This cannot be undone.",ok:"Clear all",danger:true}).then(function(y){
    if(!y) return;
    act(api("/admin/api/push",{action:"clear"}),"All messages cleared.").then(function(r){ if(r && !r.error){ pwhoCache={}; el("push_status").textContent=""; loadPush(); } });
  });
};
// who got / opened a message (the users icon of a message)
var pwhoCache={};
function pwhoTime(ts){ return ts?new Date(ts*1000).toLocaleString():"-"; }
function pwhoRender(id, mode){
  var d=pwhoCache[id], box=el("pwho_"+id); if(!d||!box) return;
  var rows=(d.rows||[]).filter(function(r){ return mode==="open"?r.opened_at>0:(mode==="no"?!r.opened_at:true); });
  var pct=d.got?Math.round(d.opened*100/d.got):0;
  var h='<div class="meta" style="margin:6px 0 10px"><span class="pill ok">Received '+d.got+'</span><span class="pill acc">Opened '+d.opened+' ('+pct+'%)</span>';
  [["all","All"],["open","Opened"],["no","Not opened"]].forEach(function(m){
    h+='<span class="pill '+(m[0]===mode?"acc":"gray")+'" style="cursor:pointer" data-pfil="'+id+':'+m[0]+'">'+m[1]+'</span>';
  });
  h+='</div>';
  if(!rows.length){ h+='<div class="empty">'+(d.got?"Nobody in this list.":"No phone has shown this message yet.")+'</div>'; }
  else {
    h+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><tr style="color:var(--mut);text-align:left"><th style="padding:4px 8px 4px 0">User</th><th style="padding:4px 8px">Phone</th><th style="padding:4px 8px">Received</th><th style="padding:4px 0 4px 8px">Opened</th></tr>';
    rows.forEach(function(r){
      h+='<tr style="border-top:1px solid var(--line)"><td style="padding:6px 8px 6px 0"><b>'+esc(r.name||"(no name)")+'</b> <span class="mut">'+esc(String(r.device||"").slice(0,8))+'</span></td>'+
         '<td style="padding:6px 8px">'+esc((r.model||"-")+(r.app_ver?" \u2022 v"+r.app_ver:""))+'</td>'+
         '<td style="padding:6px 8px;white-space:nowrap">'+esc(pwhoTime(r.shown_at))+'</td>'+
         '<td style="padding:6px 0 6px 8px;white-space:nowrap">'+(r.opened_at?'<span class="pill ok">'+esc(pwhoTime(r.opened_at))+'</span>':'<span class="mut">-</span>')+'</td></tr>';
    });
    h+='</table></div>';
    if(d.got>(d.rows||[]).length) h+='<p class="note">Showing the newest '+(d.rows||[]).length+' of '+d.got+'.</p>';
  }
  box.innerHTML=h;
}
el("push_list").addEventListener("click",function(e){
  var f=e.target.closest("[data-pfil]");
  if(f){ var q=f.getAttribute("data-pfil").split(":"); pwhoRender(q[0],q[1]); return; }
  var w=e.target.closest("[data-pwho]");
  if(w){
    var wid=w.getAttribute("data-pwho"), box=el("pwho_"+wid);
    if(box.style.display!=="none"){ box.style.display="none"; return; }
    box.style.display="block"; box.innerHTML='<span class="mut">Loading...</span>';
    api("/admin/api/push-who?id="+encodeURIComponent(wid)).then(function(r){
      if(!r||r.error){ box.innerHTML='<span class="mut">Could not load.</span>'; return; }
      pwhoCache[wid]=r; pwhoRender(wid,"all");
    }).catch(function(){ box.innerHTML='<span class="mut">Network error</span>'; });
    return;
  }
  var d=e.target.closest("[data-pdel]"); if(!d) return;
  var id=Number(d.getAttribute("data-pdel"));
  ask({title:"Delete this message?",ok:"Delete",danger:true}).then(function(y){
    if(y) act(api("/admin/api/push",{action:"delete",id:id}),"Message deleted.").then(function(){ loadPush(); });
  });
});
var bkData=null, bkOpen=0, bkLoaded=false;
function bkDate(ts){
  if(!ts) return "-";
  var d=new Date(ts*1000), p=function(n){return (n<10?"0":"")+n;};
  return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+" "+p(d.getHours())+":"+p(d.getMinutes());
}
function bkLimTxt(l, g){ var v=l>=0?l:g; return v>0?String(v):"no limit"; }
function revLoad(){
  api("/admin/api/reviews").then(function(r){
    if(!r||r.error) return;
    var t=r.totals||{}, nowS=Math.floor(Date.now()/1000);
    el("rv_tot").textContent="("+(t.reacts||0)+" votes, "+(t.comments||0)+" comments, "+(t.muted||0)+" blocked)";
    var m=r.movies||[];
    el("rv_movies").innerHTML=m.length?m.map(function(x){
      return '<div style="padding:11px 2px;border-bottom:1px solid var(--line)"><b>'+esc(x.title||("Movie "+x.movie))+'</b> <span class="mut">#'+esc(x.movie)+'</span><br>'+
        '<span class="pill acc">'+(x.avg?x.avg+" / 5":"no stars")+' ('+x.n+')</span> <span class="pill ok">Good '+x.good+'</span> <span class="pill bad">Bad '+x.bad+'</span> <span class="pill gray">Love '+x.love+'</span></div>';
    }).join(""):'<p class="hint">No votes yet.</p>';
    var c=r.comments||[];
    el("rv_list").innerHTML=c.length?c.map(function(x){
      var hid=!!x.hidden, mu=!!x.muted;
      return '<div style="padding:11px 2px;border-bottom:1px solid var(--line)'+(hid?';opacity:.55':'')+'">'+
        '<b>'+esc(x.name)+'</b> <span class="mut">on '+esc(x.title||x.movie)+' - '+ago(x.at,nowS)+' - '+esc(x.who)+(mu?' - blocked':'')+(hid?' - hidden':'')+'</span>'+
        '<div style="margin:5px 0 8px;word-break:break-word">'+esc(x.body)+'</div>'+
        '<div class="inline"><button type="button" data-rv="'+(hid?'show':'hide')+'" data-id="'+x.id+'">'+(hid?'Show':'Hide')+'</button> '+
        '<button type="button" data-rv="delete" data-id="'+x.id+'">Delete</button> '+
        '<button type="button" data-rv="'+(mu?'unmute':'mute')+'" data-id="'+x.id+'">'+(mu?'Unblock writer':'Block writer')+'</button></div></div>';
    }).join(""):'<p class="hint">No comments yet.</p>';
  }).catch(function(){});
}
function crLoad(){
  api("/admin/api/crashes").then(function(r){
    if(!r||r.error) return;
    var t=r.totals||{};
    el("cr_tot").textContent="("+(t.day||0)+" in 24 h, "+(t.week||0)+" in 7 days, "+(t.users||0)+" phones)";
    var g=r.groups||[];
    el("cr_list").innerHTML=g.length?g.map(function(x){
      var first=String(x.stack||"").split("\\n")[0];
      return '<div style="padding:12px 2px;border-bottom:1px solid var(--line)">'+
        '<b style="word-break:break-all">'+esc(first)+'</b><br>'+
        '<span class="pill bad">'+x.n+' times</span> <span class="pill gray">'+x.users+' phones</span> '+
        '<span class="mut">last '+ago(x.last,r.now)+' - v'+esc(x.app_ver)+' - '+esc(x.model)+' - Android '+esc(x.android)+'</span>'+
        '<details style="margin-top:6px"><summary class="mut" style="cursor:pointer">Show details</summary>'+
        '<pre style="white-space:pre-wrap;word-break:break-all;font-size:11.5px;margin:8px 0">'+esc(x.stack)+'</pre></details>'+
        '<div class="inline"><button type="button" data-cr="delete" data-fp="'+esc(x.fp)+'">Mark as fixed (delete)</button></div></div>';
    }).join(""):'<p class="hint">No crashes reported.</p>';
  }).catch(function(){});
}
el("tab-rev").addEventListener("click",function(e){
  var b=e.target.closest("button[data-rv]"); if(!b) return;
  var a=b.getAttribute("data-rv");
  if(a==="delete"&&!confirm("Delete this comment for good?")) return;
  api("/admin/api/reviews",{action:a,id:Number(b.getAttribute("data-id"))}).then(function(r){
    if(r&&r.error) toast("bad",r.error); else { toast("ok","Done"); revLoad(); }
  }).catch(function(){});
});
el("tab-crash").addEventListener("click",function(e){
  var b=e.target.closest("button");
  if(!b) return;
  if(b.id==="cr_refresh"){ crLoad(); return; }
  if(b.id==="cr_clear"){
    if(!confirm("Delete ALL crash reports?")) return;
    api("/admin/api/crashes",{action:"clear"}).then(function(){ toast("ok","Cleared"); crLoad(); }).catch(function(){});
    return;
  }
  if(b.getAttribute("data-cr")==="delete"){
    api("/admin/api/crashes",{action:"delete",fp:b.getAttribute("data-fp")}).then(function(){ toast("ok","Removed"); crLoad(); }).catch(function(){});
  }
});
function loadBk(fill){
  api("/admin/api/backup").then(function(r){
    if(!r||r.error) return;
    bkData=r;
    if(fill||!bkLoaded){
      el("bk_en").checked=!!r.settings.enabled; el("bk_force").checked=!!r.settings.force;
      el("bk_lim").value=r.settings.device_limit; el("bk_act").value=r.settings.limit_action;
      bkLoaded=true;
    }
    renderBk();
  }).catch(function(){});
}
function bkInit(a){
  var c=String(a&&a.name||"").trim();
  return c?Array.from(c)[0].toUpperCase():"";
}
var bkAv={}, bkAvAsk={}, bkAvQ=[], bkAvT=0, bkObs=null, bkShown=60;
function bkAvImg(b64){ return '<img alt="" decoding="async" src="data:image/jpeg;base64,'+esc(b64)+'">'; }
// pictures come a few at a time, only for the rows that are on screen
function bkAvFlush(){
  bkAvT=0; var ids=bkAvQ.splice(0,30); if(!ids.length) return;
  api("/admin/api/backup-avatars?ids="+ids.join(",")).then(function(r){
    var m=(r&&r.map)||{};
    ids.forEach(function(id){
      bkAv[id]=m[id]||"";
      if(!m[id]) return;
      document.querySelectorAll('#bk_list [data-avid="'+id+'"]').forEach(function(n){ n.innerHTML=bkAvImg(m[id]); });
    });
    if(bkAvQ.length) bkAvT=setTimeout(bkAvFlush,40);
  }).catch(function(){});
}
function bkAvWant(id){
  if(bkAv[id]!==undefined||bkAvAsk[id]) return;
  bkAvAsk[id]=1; bkAvQ.push(id);
  if(!bkAvT) bkAvT=setTimeout(bkAvFlush,60);
}
function bkWatch(){
  if(!("IntersectionObserver" in window)){ document.querySelectorAll("#bk_list [data-avid]").forEach(function(n){ bkAvWant(Number(n.dataset.avid)); }); return; }
  if(bkObs) bkObs.disconnect();
  bkObs=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ bkObs.unobserve(e.target); bkAvWant(Number(e.target.dataset.avid)); } });
  },{rootMargin:"200px"});
  document.querySelectorAll("#bk_list [data-avid]").forEach(function(n){ bkObs.observe(n); });
}
function renderBk(){
  var r=bkData; if(!r) return;
  var q=(el("bk_q").value||"").trim().toLowerCase(), g=r.settings.device_limit;
  var list=r.accounts.filter(function(a){ return !q || ((a.name||"")+" "+a.contact+" "+a.data_dev).toLowerCase().indexOf(q)>=0; });
  el("bk_count").textContent="("+list.length+(q?" of "+r.accounts.length:"")+")";
  var h="", shown=list.slice(0,bkShown);
  shown.forEach(function(a){
    var ini=bkInit(a), kic=a.kind==="email"?"key":"phone", cached=bkAv[a.id];
    var inner=cached?bkAvImg(cached):(ini?esc(ini):ic(kic));
    h+='<div class="dev bkrow" data-bk="open" data-id="'+a.id+'" style="cursor:pointer"><span class="av"'+(a.has_av&&!cached?' data-avid="'+a.id+'"':'')+'>'+inner+'</span><div class="info"><div class="nm">'+
    (a.name?esc(a.name):'<span class="mut">No name</span>')+
    ' <span class="pill acc">'+a.act+' / '+bkLimTxt(a.dev_limit,g)+' devices</span>'+(a.points!=null?' <span class="pill ok">'+a.points+' points</span>':'')+'</div>'+
    '<div class="meta"><span>'+ic(kic)+esc(a.contact)+'</span><span>'+ic("clock")+'seen '+ago(a.seen,r.now)+'</span><span>created '+ago(a.created_at,r.now)+'</span>'+
    (a.last_restore?'<span>restored '+ago(a.last_restore,r.now)+'</span>':'')+
    (a.dat?'<span>'+ic("database")+'saved '+ago(a.dat,r.now)+' ('+size(a.dsize)+')</span>':'<span>no saved data yet</span>')+'</div></div>'+
    '<div class="acts"><button class="ib" data-bk="open" data-id="'+a.id+'" title="Details">'+ic("search")+'</button></div></div>';
  });
  if(!r.accounts.length) h='<div class="empty">No backup accounts yet. They appear when users finish the profile setup in the app.</div>';
  else if(!list.length) h='<div class="empty">No match.</div>';
  else if(list.length>shown.length) h+='<button type="button" class="bkmore" data-bk="more">Show more ('+(list.length-shown.length)+' left)</button>';
  el("bk_list").innerHTML=h;
  bkWatch();
}
var bkQT=0;
function bkShow(){ el("bk_modal").style.display="flex"; document.body.style.overflow="hidden"; }
function bkHide(){ bkOpen=0; el("bk_modal").style.display="none"; document.body.style.overflow=""; }
var bkTok=0;
function openBk(id){
  bkOpen=id; var tok=++bkTok;
  // the popup opens at once with what the list already knows; the details fill in when they arrive
  var row=(bkData&&bkData.accounts||[]).filter(function(x){ return x.id===id; })[0];
  if(row){
    var c0=bkAv[id]?bkAvImg(bkAv[id]):(bkInit(row)?esc(bkInit(row)):ic("user"));
    el("bk_detail").innerHTML='<div class="bkhead"><div class="bkpic">'+c0+'</div><div style="flex:1;min-width:0"><h2 style="margin:0;overflow-wrap:anywhere">'+(row.name?esc(row.name):'<span class="mut">No name</span>')+'</h2><div style="margin-top:4px;overflow-wrap:anywhere">'+esc(row.contact)+'</div></div>'+
      '<button type="button" class="ib gray" data-bk="close" title="Close">&times;</button></div><div class="bkld">Loading...</div>';
    bkShow();
  }
  api("/admin/api/backup",{action:"detail",id:id}).then(function(d){
    if(tok!==bkTok) return; // another account was opened meanwhile
    if(!d||d.error){ toast("bad",(d&&d.error)||"Error"); if(row) bkHide(); return; }
    var a=d.account, now=d.now, box=el("bk_detail"), act=0, kic=a.kind==="email"?"key":"phone";
    d.installs.forEach(function(x){ if(!x.revoked) act++; });
    if(a.avatar) bkAv[a.id]=a.avatar;
    var pic=a.avatar?bkAvImg(a.avatar):(bkInit(a)?esc(bkInit(a)):ic("user"));
    var h='<div class="bkhead"><div class="bkpic">'+pic+'</div><div style="flex:1;min-width:0">'+
      '<h2 style="margin:0;overflow-wrap:anywhere">'+(a.name?esc(a.name):'<span class="mut">No name</span>')+'</h2>'+
      '<div style="margin-top:4px;overflow-wrap:anywhere">'+ic(kic)+' '+esc(a.contact)+' <span class="pill gray">'+(a.kind==="email"?"Email":"Phone number")+'</span></div></div>'+
      '<button type="button" class="ib gray" data-bk="close" title="Close">&times;</button></div>';
    h+='<div class="meta" style="margin-bottom:14px"><span>created '+bkDate(a.created_at)+'</span>'+
      (a.last_restore?'<span>last restore '+bkDate(a.last_restore)+'</span>':'')+
      (d.points!=null?'<span class="pill ok">'+d.points+' points</span><span>earned '+d.earned+'</span>':'')+
      (d.user?'<span>'+d.user.downloads+' downloads, '+size(d.user.bytes)+'</span>':'')+
      (d.user&&d.user.banned?'<span class="pill bad">Banned</span>':'')+'</div>';
    h+='<h2 style="font-size:15px;margin:6px 0 4px">'+ic("phone")+'Devices <span class="mut">('+act+' active, limit '+bkLimTxt(a.dev_limit,d.effective_limit)+')</span></h2><div class="list">';
    d.installs.forEach(function(x){
      h+='<div class="dev'+(x.revoked?' bn':'')+'"><span class="av">'+ic("phone")+'</span><div class="info"><div class="nm">'+esc(x.model||"Unknown device")+
      ' <span class="mut">v'+esc(x.app_ver)+'</span> '+(x.revoked?'<span class="pill bad">Removed</span>':'<span class="pill ok">Active</span>')+'</div>'+
      '<div class="meta"><span>ID '+esc(x.inst.slice(0,8))+'</span><span>'+ic("clock")+ago(x.last_seen,now)+'</span><span>added '+bkDate(x.first_seen)+'</span></div></div><div class="acts">'+
      (x.revoked?'<button class="ib ok" data-bk="inst_restore" data-inst="'+esc(x.inst)+'" title="Allow this device again">'+ic("check")+'</button>'
               :'<button class="ib bad" data-bk="inst_remove" data-inst="'+esc(x.inst)+'" title="Remove this device">'+ic("ban")+'</button>')+
      '<button class="ib gray" data-bk="inst_delete" data-inst="'+esc(x.inst)+'" title="Delete">'+ic("trash")+'</button></div></div>';
    });
    if(!d.installs.length) h+='<div class="empty">No devices.</div>';
    h+='</div><div class="row2" style="margin-top:14px"><div><label class="f" for="bk_alim">Device limit for this account <span class="mut">(empty = use the general limit, 0 = no limit)</span></label>'+
      '<div class="inline"><input id="bk_alim" type="number" min="0" max="50" style="flex:1;min-width:0" value="'+(a.dev_limit>=0?a.dev_limit:"")+'" placeholder="General: '+bkLimTxt(-1,d.effective_limit)+'">'+
      '<button type="button" data-bk="save_limit">Save</button></div></div>'+
      '<div><label class="f" for="bk_acontact">Phone number / email</label><div class="inline"><input id="bk_acontact" style="flex:1;min-width:0" value="'+esc(a.contact)+'" maxlength="120">'+
      '<button type="button" data-bk="save_contact">Save</button></div></div></div>';
    h+='<h2 style="font-size:15px;margin:20px 0 4px">'+ic("clock")+'Saved history <span class="mut">('+d.history.length+' opened files, '+d.played+' played, '+d.watched+' marked watched'+
      (d.data?', saved '+ago(d.data.updated_at,now)+', '+size(d.data.size):', nothing saved yet')+')</span></h2><div class="list">';
    d.history.forEach(function(x,hi){
      h+='<div class="dev'+(hi>=20?' bkhid':'')+'"'+(hi>=20?' hidden':'')+'><div class="info"><div class="nm">'+esc(x.t||x.id)+(x.h?' <span class="pill gray">cleared by user</span>':'')+'</div><div class="meta"><span>ID '+esc(x.id)+'</span><span>'+bkDate(Math.floor((x.at||0)/1000))+'</span></div></div></div>';
    });
    if(!d.history.length) h+='<div class="empty">No history saved.</div>';
    else if(d.history.length>20) h+='<button type="button" class="gray bkmore" data-bk="hist_all">Show all '+d.history.length+'</button>';
    h+='</div><div class="inline" style="margin-top:16px">'+
      '<button type="button" class="'+(d.user&&d.user.banned?'':'danger')+'" data-bk="ban" data-v="'+(d.user&&d.user.banned?0:1)+'">'+(d.user&&d.user.banned?'Unban user':'Ban user')+'</button>'+
      '<button type="button" class="danger" data-bk="clear_data">Delete saved history</button>'+
      '<button type="button" class="danger" data-bk="del_acc">Delete backup account</button></div>';
    box.innerHTML=h; bkShow();
  }).catch(function(){ if(tok===bkTok && row) bkHide(); });
}
function bkRun(body, okText, reopen){
  return act(api("/admin/api/backup",body),okText).then(function(r){
    if(!r.error){ loadBk(false); if(reopen) openBk(bkOpen); }
    return r;
  });
}
el("bk_save").onclick=function(){
  var m=el("bk_msg"); say(m,"mut","Saving...");
  api("/admin/api/backup",{action:"settings",enabled:el("bk_en").checked,force:el("bk_force").checked,device_limit:Number(el("bk_lim").value)||0,limit_action:el("bk_act").value}).then(function(r){
    if(r.error) say(m,"bad-t","Error: "+r.error); else { say(m,"ok-t","Saved at "+new Date().toLocaleTimeString()); loadBk(true); }
  }).catch(function(){ say(m,"bad-t","Error: Network error"); });
};
el("bk_q").addEventListener("input",function(){ clearTimeout(bkQT); bkQT=setTimeout(function(){ bkShown=60; renderBk(); },150); });
function bkClick(e){
  var b=e.target.closest("[data-bk]"); if(!b) return;
  var k=b.dataset.bk, id=Number(b.dataset.id)||bkOpen, inst=b.dataset.inst;
  if(k==="open") openBk(id);
  else if(k==="more"){ bkShown+=60; renderBk(); }
  else if(k==="hist_all"){ document.querySelectorAll("#bk_detail .bkhid").forEach(function(n){ n.hidden=false; }); b.remove(); }
  else if(k==="close") bkHide();
  else if(k==="inst_remove") ask({title:"Remove this device?",text:"It is logged out of this account: the app on it becomes a new empty user. It can be added again with the phone number / email when there is a free place.",ok:"Remove",danger:true}).then(function(y){ if(y) bkRun({action:"remove_inst",inst:inst},"Device removed.",true); });
  else if(k==="inst_restore") bkRun({action:"restore_inst",inst:inst},"Device allowed again.",true);
  else if(k==="inst_delete") ask({title:"Delete this device?",text:"It is logged out of this account and hidden from the list. It can join again with the phone number / email when there is a free place.",ok:"Delete",danger:true}).then(function(y){ if(y) bkRun({action:"delete_inst",inst:inst},"Device deleted.",true); });
  else if(k==="save_limit"){ var v=el("bk_alim").value.trim(); bkRun({action:"set_limit",id:bkOpen,limit:v===""?-1:Number(v)},"Limit saved.",true); }
  else if(k==="save_contact") bkRun({action:"set_contact",id:bkOpen,contact:el("bk_acontact").value},"Saved.",true);
  else if(k==="ban"){
    var on=b.dataset.v==="1";
    if(on) ask({title:"Ban this user?",text:"The app stops working on every phone of this account.",ok:"Ban",danger:true}).then(function(y){ if(y) bkRun({action:"ban",id:bkOpen,banned:true},"User banned.",true); });
    else bkRun({action:"ban",id:bkOpen,banned:false},"User unbanned.",true);
  }
  else if(k==="clear_data") ask({title:"Delete the saved history?",text:"Points stay. The next restore will not bring back history, watch progress or settings.",ok:"Delete",danger:true}).then(function(y){ if(y) bkRun({action:"clear_data",id:bkOpen},"Saved history deleted.",true); });
  else if(k==="del_acc") ask({title:"Delete this backup account?",text:"The phone number / email stops working for restore and all its devices are unlinked. Points stay with the phone that uses them.",ok:"Delete",danger:true}).then(function(y){ if(y) bkRun({action:"delete_account",id:bkOpen},"Backup account deleted.",false).then(function(r){ if(!r.error) bkHide(); }); });
}
el("tab-bk").addEventListener("click",bkClick);
document.body.appendChild(el("bk_modal")); // the popup lives on the page itself, so it covers everything
el("bk_modal").addEventListener("click",function(e){ if(e.target===el("bk_modal")) bkHide(); else bkClick(e); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape" && el("bk_modal").style.display!=="none" && !document.querySelector(".ov")) bkHide(); });
// ---- Locked files: PIN reset requests ----
function vrCopy(t){
  function fail(){ toast("bad","Could not copy. Select the code and copy it."); }
  if(!navigator.clipboard) return fail();
  navigator.clipboard.writeText(t).then(function(){ toast("ok","Code copied."); },fail);
}
function vrCode(code, hours){
  ask({title:"Reset code: "+code,text:"Tell the user this code. He types it in the app (Locked files > Forgot PIN) and then sets a new lock. It works once, for "+hours+" hours.",ok:"Copy code"}).then(function(y){ if(y) vrCopy(String(code)); });
}
function loadVault(){
  api("/admin/api/vault-policy").then(function(r){ if(r && !r.error) el("vs_on").checked=!!r.allow; }).catch(function(){});
  api("/admin/api/app-shot").then(function(r){ if(r && !r.error) el("as_on").checked=!!r.block; }).catch(function(){});
  api("/admin/api/vault-reset").then(function(r){
    if(!r || r.error) return;
    var rs=r.requests||[], h="", w=0;
    rs.forEach(function(x){
      if(x.status==="pending") w++;
      var cls=x.status==="approved"?"ok":(x.status==="pending"?"acc":"gray");
      var who=x.name?esc(x.name):'<span class="mut">no name set</span>';
      h+='<div class="dev" style="align-items:flex-start"><span class="av">'+ic("key")+'</span><div class="info"><div class="nm"><b>'+who+'</b>'+(x.user_code?' <span class="pill gray">code '+esc(x.user_code)+'</span>':'')+' <span class="pill '+cls+'">'+esc(x.status)+'</span></div>'+
      '<div class="mut" style="font-size:12.5px;margin-top:2px">'+esc(x.model||"Unknown device")+' | id '+esc(x.id)+'</div>'+
      (x.code?'<div style="margin-top:8px">Code: <b style="font-size:18px;letter-spacing:2px">'+esc(x.code)+'</b> <span class="mut">(valid until '+esc(new Date(x.code_exp*1000).toLocaleString())+')</span> <button type="button" data-vcopy="'+esc(x.code)+'">Copy</button></div>':'')+
      '<div class="meta"><span>asked '+ago(x.requested_at,r.now)+'</span></div></div>'+
      '<div class="acts"><button type="button" class="ib" data-vok="'+esc(x.id)+'" title="Make a new reset code">'+ic("check")+'</button><button type="button" class="ib gray" data-vno="'+esc(x.id)+'" title="Delete this request">'+ic("ban")+'</button></div></div>';
    });
    if(!rs.length) h='<div class="empty">No reset request yet.</div>';
    el("vr_count").textContent="("+w+" waiting)";
    el("vr_list").innerHTML=h;
  }).catch(function(){});
}
el("vr_list").addEventListener("click",function(e){
  var ok=e.target.closest("[data-vok]"), no=e.target.closest("[data-vno]"), cp=e.target.closest("[data-vcopy]");
  if(cp){ vrCopy(cp.getAttribute("data-vcopy")); return; }
  if(ok){
    ask({title:"Make a reset code?",text:"Only do this after you made sure the user is the real owner of the phone.",ok:"Make code"}).then(function(y){
      if(!y) return;
      api("/admin/api/vault-reset",{action:"approve",id:ok.getAttribute("data-vok")}).then(function(r){
        if(r && r.code){ loadVault(); vrCode(r.code,r.hours); } else if(r && r.error) toast("bad",r.error);
      }).catch(function(){ toast("bad","Network error"); });
    });
  } else if(no){
    ask({title:"Delete this request?",ok:"Delete",danger:true}).then(function(y){
      if(y) act(api("/admin/api/vault-reset",{action:"deny",id:no.getAttribute("data-vno")}),"Request deleted.").then(function(){ loadVault(); });
    });
  }
});
el("vs_save").onclick=function(){
  act(api("/admin/api/vault-policy",{allow:el("vs_on").checked}),el("vs_on").checked?"Screenshots allowed in Private.":"Screenshots blocked in Private.");
};
el("as_save").onclick=function(){
  act(api("/admin/api/app-shot",{block:el("as_on").checked}),el("as_on").checked?"Screenshots blocked in the whole app.":"Screenshots allowed in the app.");
};
el("vr_go").onclick=function(){
  var q=el("vr_q").value.trim();
  if(!q){ el("vr_q").focus(); return; }
  ask({title:"Make a reset code for this user?",text:"Only do this after you made sure he is the real owner of the phone.",ok:"Make code"}).then(function(y){
    if(!y) return;
    api("/admin/api/vault-reset",{action:"create",user:q}).then(function(r){
      if(r && r.code){ el("vr_q").value=""; loadVault(); vrCode(r.code,r.hours); } else if(r && r.error) toast("bad",r.error);
    }).catch(function(){ toast("bad","Network error"); });
  });
};
el("logout").onclick=function(){
  fetch("/admin/logout",{method:"POST",headers:{"X-Admin":"1"}}).then(function(){ location.href="/admin"; }).catch(function(){ location.href="/admin"; });
};
(function(){
  var b=document.getElementById("theme"), root=document.documentElement;
  var icons={auto:"auto",light:"sun",dark:"moon"}, names={auto:"Theme: Auto",light:"Theme: Light",dark:"Theme: Dark"};
  var cur="auto"; try{ cur=localStorage.getItem("theme")||"auto"; }catch(e){}
  function apply(){ if(cur==="auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme",cur); b.innerHTML=ic(icons[cur]); b.title=names[cur]; }
  b.onclick=function(){ cur=cur==="auto"?"light":cur==="light"?"dark":"auto"; try{localStorage.setItem("theme",cur);}catch(e){} apply(); };
  apply();
})();
(function(){
  var cur="main", sub="earn", SAVE={earn:1,loan:1,daily:1,share:1};
  try{ cur=localStorage.getItem("tab")||"main"; sub=localStorage.getItem("subtab")||"earn"; }catch(e){}
  // old saved tabs (these three used to be top tabs) now live inside Rewards
  if(cur==="uses"||cur==="hist"||cur==="xfer"){ sub=cur; cur="rew"; }
  if(!el("sub-"+sub)) sub="earn";
  var HINTS={
    main:"Users and devices: search, ban, delete, test phones. Telegram API keys.",
    upd:"Publish a new app version, force the update, update reward points, notification reset.",
    pop:"A popup message that every user sees inside the app.",
    push:"Send a push notification and set the automatic reminders.",
    ads:"Ad-free time, ad switches and links, free video preview time, Watch button ad taps.",
    offers:"Offers shown in Settings > My offer, and free time packages.",
    bk:"Backup accounts, devices per account and saved history.",
    rev:"Movie stars, Good / Bad / Love votes and comments. Hide or delete a comment, block a writer.",
    crash:"App crash reports from users' phones, grouped, newest first.",
    "rew:earn":"Points per ad, wait time, daily limit, packages, coupon validity, stop a running ad-free time.",
    "rew:loan":"Borrow points, charge, due date, late charge, installments (EMI).",
    "rew:daily":"Daily claim steps and the daily check-in streak points.",
    "rew:share":"Invite a friend points and the point sharing service charge.",
    "rew:promo":"Promo codes, sell points packages, limited offers and point orders.",
    "rew:find":"Give or take points from one user.",
    "rew:uses":"Used coupons and the ad-free time that is running now.",
    "rew:hist":"Every point earned or spent by all users.",
    "rew:xfer":"Approve or reject point sharing requests.",
    "rew:vault":"Vault PIN reset and screenshot settings.",
    "fb":"Update the Facebook and TikTok downloader on all phones with one button."
  };
  function flash(n){ n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash"); setTimeout(function(){ n.classList.remove("flash"); },1800); }
  function show(){
    document.querySelectorAll("#tabs button").forEach(function(b){ b.classList.toggle("on", b.dataset.tab===cur); });
    el("tab-main").classList.toggle("on", cur==="main");
    el("tab-main2").classList.toggle("on", cur==="main");
    el("tab-upd").classList.toggle("on", cur==="upd");
    el("tab-pop").classList.toggle("on", cur==="pop");
    el("tab-push").classList.toggle("on", cur==="push");
    if(cur==="push"){ loadPush(); loadAuto(); }
    el("tab-ads").classList.toggle("on", cur==="ads");
    el("tab-rew").classList.toggle("on", cur==="rew");
    el("tab-offers").classList.toggle("on", cur==="offers");
    el("tab-bk").classList.toggle("on", cur==="bk");
    if(cur==="bk") loadBk(false);
    el("tab-rev").classList.toggle("on", cur==="rev");
    if(cur==="rev") revLoad();
    el("tab-crash").classList.toggle("on", cur==="crash");
    if(cur==="crash") crLoad();
    el("tab-fb").classList.toggle("on", cur==="fb");
    if(cur==="fb") loadFb();
    document.querySelectorAll("#subtabs button").forEach(function(b){ b.classList.toggle("on", b.dataset.sub===sub); });
    document.querySelectorAll("#tab-rew .sub").forEach(function(d){ d.classList.toggle("on", d.id==="sub-"+sub); });
    el("rw_savebar").style.display=SAVE[sub]?"block":"none";
    el("tabhint").textContent=HINTS[cur==="rew"?"rew:"+sub:cur]||"";
    if(cur==="rew"){
      if(sub==="uses") loadUses();
      if(sub==="hist") loadHist(false);
      if(sub==="xfer") loadXfer();
      if(sub==="vault") loadVault();
    }
  }
  window.__go=function(t,sb,target){
    cur=t; if(sb&&el("sub-"+sb)) sub=sb;
    try{ localStorage.setItem("tab",cur); localStorage.setItem("subtab",sub); }catch(x){}
    show();
    var n=typeof target==="string"?(target?document.querySelector(target):null):target;
    setTimeout(function(){
      if(n&&n.offsetParent!==null){
        n.scrollIntoView({behavior:"smooth",block:"center"});
        flash(/INPUT|TEXTAREA|SELECT/.test(n.tagName)?(n.closest("p")||n):n);
      } else window.scrollTo({top:0,behavior:"smooth"});
    },60);
  };
  el("tabs").onclick=function(e){ var b=e.target.closest("button"); if(!b) return; cur=b.dataset.tab; try{localStorage.setItem("tab",cur);}catch(x){} show(); };
  el("subtabs").onclick=function(e){ var b=e.target.closest("button"); if(!b) return; sub=b.dataset.sub; try{localStorage.setItem("subtab",sub);}catch(x){} show(); };
  show();
})();
(function(){
  var inp=el("fs_q"), box=el("fs_res"), items=[], hl=-1;
  var NL=new RegExp("[ "+String.fromCharCode(9,10,13)+"]+","g");
  function norm(x){ return (x||"").replace(NL," ").trim(); }
  var STATIC=[
    ["ads","","#fr_start","Start or stop ad-free time","ad free adfree ads off countdown stop বিজ্ঞাপন বন্ধ অ্যাড ফ্রি"],
    ["ads","","#sw_site_button","Ad switches and ad links","ads link popunder pop-under button unlock বিজ্ঞাপন লিংক"],
    ["ads","","#ad_preview","Free video preview length","preview watch now seconds free video প্রিভিউ ওয়াচ"],
    ["ads","","#ad_preview_ads","Ad taps on the Watch (Preview) button","preview watch unlock taps steps ad button আনলক ধাপ প্রিভিউ"],
    ["rew","earn","#sub-earn h2","Points per ad, packages and coupons","points ad package coupon reward earn wait daily limit পয়েন্ট প্যাকেজ কুপন"],
    ["rew","loan","#sub-loan h2","Points loan and installments (EMI)","loan borrow emi installment late charge due লোন ধার কিস্তি"],
    ["rew","daily","#sub-daily h2","Daily claim and check-in streak","daily claim check-in checkin streak bonus ডেইলি ক্লেইম চেক-ইন"],
    ["rew","share","#sub-share h2","Invite a friend and sharing charge","invite friend referral share service charge ইনভাইট বন্ধু শেয়ার"],
    ["rew","promo","#sub-promo h2","Promo codes","promo code free points প্রোমো কোড"],
    ["rew","promo","#sl_save","Sell points, discounts and limited offers","sell buy points order taka price discount offer package বিক্রি ডিসকাউন্ট অর্ডার"],
    ["rew","find","#sub-find h2","Give or take points from a user","give take add remove points user code পয়েন্ট দিন কেটে নিন"],
    ["rew","uses","#sub-uses h2","Coupon uses and running ad-free time","coupon used cancel running refund কুপন বাতিল"],
    ["rew","hist","#sub-hist h2","Points history of all users","history log earned spent পয়েন্ট হিস্টরি"],
    ["rew","xfer","#sub-xfer h2","Point sharing requests (approve or reject)","share request approve reject transfer অ্যাপ্রুভ রিজেক্ট"],
    ["rew","vault","#vs_save","Vault PIN reset and screenshots","vault pin lock reset screenshot ভল্ট পিন স্ক্রিনশট"],
    ["main","","#q","Find, ban or delete a user","user ban unban delete block device test phone search ইউজার ব্যান ডিভাইস"],
    ["main","","#keysbox","Telegram API keys","telegram api key id hash টেলিগ্রাম কী"],
    ["push","","#pm_send","Send a push notification","push notification send message নোটিফিকেশন পাঠান"],
    ["push","","#pa_save","Automatic reminders","auto automatic reminder claim check-in offer ending রিমাইন্ডার"],
    ["upd","","#a_save","Publish a new app version","update version apk mandatory release আপডেট ভার্সন"],
    ["upd","","#n_save","Notification reset after update","notification reset permission version নোটিফিকেশন রিসেট"],
    ["pop","","#u_save","Popup message for all users","popup message announcement info পপআপ বার্তা"],
    ["offers","","#of_title","Add an offer (My offer)","offer my offer discount special অফার"],
    ["offers","","#mo_save","Free time packages (Activate button)","free time package activate limited ad-free ফ্রি টাইম প্যাকেজ"],
    ["bk","","#bk_save","Backup accounts and device limit","backup restore device limit profile phone email ব্যাকআপ ডিভাইস"],
    ["rev","","#rv_list","Movie comments, ratings and votes","comment rating review vote stars good bad love hide delete block"],
    ["fb","","#fb_push","Update Facebook downloader on all phones","facebook tiktok downloader update yt-dlp reels video fb ফেসবুক ডাউনলোডার আপডেট"],
    ["crash","","#cr_list","App crashes","crash error bug log stack trace exception"]
  ];
  function own(n){
    if(n.matches("label.sw")){ var sp=n.querySelector("span"); if(sp) n=sp; }
    var t=""; n.childNodes.forEach(function(c){ if(c.nodeType===3) t+=c.nodeValue; });
    return norm(t);
  }
  function crumb(tab,sub){
    var b=document.querySelector("#tabs button[data-tab=" + tab + "]");
    var c=sub?document.querySelector("#subtabs button[data-sub=" + sub + "]"):null;
    return norm(b?b.textContent:tab)+(c?" > "+norm(c.textContent):"");
  }
  function build(){
    var out=[];
    STATIC.forEach(function(r){ out.push({tab:r[0],sub:r[1],sel:r[2],t:r[3],hay:(r[3]+" "+r[4]).toLowerCase(),st:1}); });
    document.querySelectorAll(".tab").forEach(function(t){
      var tab=t.id.replace("tab-","").replace("main2","main");
      t.querySelectorAll("h2,h3,label.f,label.sw").forEach(function(n){
        var x=own(n); if(x.length<3) return;
        var sb=n.closest(".sub");
        out.push({tab:tab,sub:sb?sb.id.replace("sub-",""):"",el:n,t:x,hay:norm(n.textContent).toLowerCase(),st:0});
      });
    });
    return out;
  }
  function find(q){
    var tk=q.toLowerCase().split(" ").filter(function(k){ return k; });
    if(!tk.length) return [];
    var res=[], seen={};
    build().forEach(function(it){
      if(!tk.every(function(k){ return it.hay.indexOf(k)>-1; })) return;
      var key=it.tab+"|"+it.sub+"|"+it.t.toLowerCase(); if(seen[key]) return; seen[key]=1;
      var sc=it.st?0:5; tk.forEach(function(k){ if(it.t.toLowerCase().indexOf(k)>-1) sc-=2; });
      it.sc=sc; res.push(it);
    });
    res.sort(function(a,b){ return a.sc-b.sc; });
    return res.slice(0,10);
  }
  function pick(it){ box.classList.remove("on"); inp.value=""; inp.blur(); window.__go(it.tab,it.sub,it.el||it.sel); }
  function render(list){
    box.textContent=""; items=list; hl=-1;
    if(!list.length){ var d=document.createElement("div"); d.className="none"; d.textContent="Nothing found. Try another word, for example ads, points, ban or backup."; box.appendChild(d); }
    list.forEach(function(it){
      var b=document.createElement("button"); b.type="button";
      var a=document.createElement("span"); a.textContent=it.t; b.appendChild(a);
      var sm=document.createElement("small"); sm.textContent=crumb(it.tab,it.sub); b.appendChild(sm);
      b.onclick=function(){ pick(it); };
      box.appendChild(b);
    });
    box.classList.add("on");
  }
  function run(){ var q=norm(inp.value); if(!q){ box.classList.remove("on"); return; } render(find(q)); }
  function mark(i){
    var bs=box.querySelectorAll("button"); if(!bs.length) return;
    hl=(i+bs.length)%bs.length;
    bs.forEach(function(b,k){ b.classList.toggle("hl",k===hl); });
    bs[hl].scrollIntoView({block:"nearest"});
  }
  inp.addEventListener("input",run);
  inp.addEventListener("focus",run);
  inp.addEventListener("keydown",function(e){
    if(e.key==="ArrowDown"){ e.preventDefault(); mark(hl+1); }
    else if(e.key==="ArrowUp"){ e.preventDefault(); mark(hl-1); }
    else if(e.key==="Enter"){ if(items.length) pick(items[hl<0?0:hl]); }
    else if(e.key==="Escape"){ inp.value=""; box.classList.remove("on"); inp.blur(); }
  });
  document.addEventListener("click",function(e){ if(!e.target.closest(".fs")) box.classList.remove("on"); });
  document.addEventListener("keydown",function(e){
    var tg=document.activeElement?document.activeElement.tagName:"";
    if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(tg)){ e.preventDefault(); inp.focus(); }
  });
  el("tab-main").addEventListener("click",function(e){
    var b=e.target.closest("[data-go]"); if(!b) return;
    var q=b.getAttribute("data-go").split("|");
    window.__go(q[0],q[1],q[2]);
  });
  inp.value="";
})();
el("q").value=""; el("hs_q").value=""; // never keep text the browser restored/autofilled here
loadUpd();
loadApp();
loadAds(true);
loadRew();
loadUses();
loadSell(true);
loadPromo();
loadOffers();
loadXfer();
load(); setInterval(load,15000); setInterval(function(){ loadSell(false); },30000); setInterval(loadXfer,30000);
</script><script>
(function(){
var D={"Find a setting (ads, points, ban, backup...)": "সেটিং খুঁজুন (ads, points, ban, backup...)", "Find a setting": "সেটিং খুঁজুন", "Nothing found. Try another word, for example ads, points, ban or backup.": "কিছু পাওয়া যায়নি। অন্য শব্দ লিখুন, যেমন ads, points, ban বা backup।", "What do you want to do?": "কী করতে চান?", "Start ad-free time": "বিজ্ঞাপনমুক্ত সময় শুরু করুন", "Give or take points": "পয়েন্ট দিন বা কেটে নিন", "Send push notification": "পুশ নোটিফিকেশন পাঠান", "Publish app update": "অ্যাপ আপডেট দিন", "Ban or delete a user": "ইউজার ব্যান বা মুছুন", "Add promo code": "প্রোমো কোড যোগ করুন", "Watch button and video preview": "Watch বাটন ও ভিডিও প্রিভিউ", "Add an offer": "অফার যোগ করুন", "Backup and devices": "ব্যাকআপ ও ডিভাইস", "Start or stop ad-free time": "বিজ্ঞাপনমুক্ত সময় শুরু বা বন্ধ", "Ad switches and ad links": "বিজ্ঞাপনের সুইচ ও লিংক", "Free video preview length": "ফ্রি ভিডিও প্রিভিউয়ের সময়", "Ad taps on the Watch (Preview) button": "Watch (Preview) বাটনের বিজ্ঞাপন ট্যাপ", "Points per ad, packages and coupons": "প্রতি বিজ্ঞাপনে পয়েন্ট, প্যাকেজ ও কুপন", "Points loan and installments (EMI)": "পয়েন্ট লোন ও কিস্তি (EMI)", "Daily claim and check-in streak": "ডেইলি ক্লেইম ও চেক-ইন স্ট্রিক", "Invite a friend and sharing charge": "বন্ধুকে ইনভাইট ও শেয়ার চার্জ", "Sell points, discounts and limited offers": "পয়েন্ট বিক্রি, ডিসকাউন্ট ও লিমিটেড অফার", "Give or take points from a user": "ইউজারকে পয়েন্ট দিন বা কেটে নিন", "Coupon uses and running ad-free time": "কুপন ব্যবহার ও চলমান বিজ্ঞাপনমুক্ত সময়", "Points history of all users": "সব ইউজারের পয়েন্ট হিস্টরি", "Point sharing requests (approve or reject)": "পয়েন্ট শেয়ার রিকোয়েস্ট (অ্যাপ্রুভ বা রিজেক্ট)", "Vault PIN reset and screenshots": "ভল্ট PIN রিসেট ও স্ক্রিনশট", "Find, ban or delete a user": "ইউজার খুঁজুন, ব্যান বা মুছুন", "Send a push notification": "পুশ নোটিফিকেশন পাঠান", "Automatic reminders": "অটোমেটিক রিমাইন্ডার", "Publish a new app version": "নতুন অ্যাপ ভার্সন দিন", "Notification reset after update": "আপডেটের পর নোটিফিকেশন রিসেট", "Popup message for all users": "সব ইউজারের জন্য পপআপ বার্তা", "Add an offer (My offer)": "অফার যোগ করুন (My offer)", "Free time packages (Activate button)": "ফ্রি টাইম প্যাকেজ (Activate বাটন)", "Backup accounts and device limit": "ব্যাকআপ অ্যাকাউন্ট ও ডিভাইস লিমিট", "Users and devices: search, ban, delete, test phones. Telegram API keys.": "ইউজার ও ডিভাইস: খোঁজা, ব্যান, মুছে ফেলা, টেস্ট ফোন। টেলিগ্রাম API কী।", "Publish a new app version, force the update, update reward points, notification reset.": "নতুন অ্যাপ ভার্সন দিন, বাধ্যতামূলক আপডেট, আপডেটের রিওয়ার্ড পয়েন্ট, নোটিফিকেশন রিসেট।", "A popup message that every user sees inside the app.": "একটি পপআপ বার্তা যা প্রতিটি ইউজার অ্যাপের ভেতরে দেখে।", "Send a push notification and set the automatic reminders.": "পুশ নোটিফিকেশন পাঠান এবং অটোমেটিক রিমাইন্ডার সেট করুন।", "Ad-free time, ad switches and links, free video preview time, Watch button ad taps.": "বিজ্ঞাপনমুক্ত সময়, বিজ্ঞাপনের সুইচ ও লিংক, ফ্রি ভিডিও প্রিভিউয়ের সময়, Watch বাটনের বিজ্ঞাপন ট্যাপ।", "Offers shown in Settings > My offer, and free time packages.": "Settings > My offer এ দেখানো অফার এবং ফ্রি টাইম প্যাকেজ।", "Backup accounts, devices per account and saved history.": "ব্যাকআপ অ্যাকাউন্ট, প্রতি অ্যাকাউন্টে ডিভাইস ও সেভ করা হিস্ট্রি।", "Points per ad, wait time, daily limit, packages, coupon validity, stop a running ad-free time.": "প্রতি বিজ্ঞাপনে পয়েন্ট, অপেক্ষার সময়, দৈনিক সীমা, প্যাকেজ, কুপনের বৈধতা, চলমান বিজ্ঞাপনমুক্ত সময় বন্ধ করা।", "Borrow points, charge, due date, late charge, installments (EMI).": "পয়েন্ট ধার, চার্জ, শেষ তারিখ, দেরির চার্জ, কিস্তি (EMI)।", "Daily claim steps and the daily check-in streak points.": "ডেইলি ক্লেইমের ধাপ এবং ডেইলি চেক-ইন স্ট্রিকের পয়েন্ট।", "Invite a friend points and the point sharing service charge.": "বন্ধুকে ইনভাইটের পয়েন্ট এবং পয়েন্ট শেয়ারের সার্ভিস চার্জ।", "Promo codes, sell points packages, limited offers and point orders.": "প্রোমো কোড, পয়েন্ট বিক্রির প্যাকেজ, লিমিটেড অফার ও পয়েন্ট অর্ডার।", "Give or take points from one user.": "একজন ইউজারকে পয়েন্ট দিন বা কেটে নিন।", "Used coupons and the ad-free time that is running now.": "ব্যবহৃত কুপন এবং এখন চলমান বিজ্ঞাপনমুক্ত সময়।", "Every point earned or spent by all users.": "সব ইউজারের প্রতিটি অর্জিত বা খরচ হওয়া পয়েন্ট।", "Approve or reject point sharing requests.": "পয়েন্ট শেয়ার রিকোয়েস্ট অ্যাপ্রুভ বা রিজেক্ট করুন।", "Vault PIN reset and screenshot settings.": "ভল্ট PIN রিসেট ও স্ক্রিনশট সেটিং।", "Ready for notifications": "নোটিফিকেশন পাওয়ার জন্য রেডি", "Not ready for notifications": "নোটিফিকেশন পাওয়ার জন্য রেডি নয়", "All phones": "সব ফোন", "Notifications ON": "নোটিফিকেশন চালু", "Notifications OFF": "নোটিফিকেশন বন্ধ", "Notifications unknown (old app)": "নোটিফিকেশন অজানা (পুরনো অ্যাপ)", "Offer ending soon reminder": "অফার শেষ হওয়ার রিমাইন্ডার", "Ad-free time ending reminder": "বিজ্ঞাপনমুক্ত সময় শেষ হওয়ার রিমাইন্ডার", "Offer reminder: hours before the end (1 to 72)": "অফার রিমাইন্ডার: শেষের কত ঘণ্টা আগে (1 থেকে 72)", "Ad-free reminder: minutes before the end (10 to 1440)": "অ্যাড-ফ্রি রিমাইন্ডার: শেষের কত মিনিট আগে (10 থেকে 1440)", "Automatic notifications": "অটোমেটিক নোটিফিকেশন", "New app update": "নতুন অ্যাপ আপডেট", "New package": "নতুন প্যাকেজ", "My Offer and new offers": "My Offer ও নতুন অফার", "Daily check-in reminder": "ডেইলি চেক-ইন রিমাইন্ডার", "Daily point Claim reminder": "Daily point Claim রিমাইন্ডার", "Check-in reminder hour (0 to 22)": "চেক-ইন রিমাইন্ডারের সময় (ঘণ্টা, 0 থেকে 22)", "Claim reminder hour (0 to 22)": "Claim রিমাইন্ডারের সময় (ঘণ্টা, 0 থেকে 22)", "Clear all messages?": "সব মেসেজ মুছবেন?", "All messages cleared.": "সব মেসেজ মুছে ফেলা হয়েছে।", "Every message in this list and its Received / Opened record is deleted. Phones that did not get a message yet will not get it. Notifications already shown on phones stay. This cannot be undone.": "এই তালিকার সব মেসেজ ও সেগুলোর পৌঁছানো / খোলার হিসাব মুছে যাবে। যে ফোন এখনো মেসেজ পায়নি, সে আর পাবে না। ফোনে আগে দেখানো নোটিফিকেশন থেকে যাবে। এটা আর ফেরানো যাবে না।", "Backup": "ব্যাকআপ", "Backup & devices": "ব্যাকআপ ও ডিভাইস", "Backup ON": "ব্যাকআপ চালু", "Backup accounts": "ব্যাকআপ অ্যাকাউন্ট", "Phones per account": "প্রতি অ্যাকাউন্টে ফোন", "When the limit is full": "লিমিট পূর্ণ হলে", "Devices": "ডিভাইস", "Saved history": "সেভ করা হিস্ট্রি", "Remove this device?": "এই ডিভাইস সরাবেন?", "Remove": "সরান", "Active": "সক্রিয়", "Removed": "সরানো হয়েছে", "Ban user": "ইউজার ব্যান", "Unban user": "ইউজার আনব্যান", "Delete saved history": "সেভ করা হিস্ট্রি মুছুন", "Delete backup account": "ব্যাকআপ অ্যাকাউন্ট মুছুন", "Phone number / email": "ফোন নম্বর / ইমেইল", "Device limit saved.": "ডিভাইস লিমিট সেভ হয়েছে।", "Limit saved.": "লিমিট সেভ হয়েছে।", "Device removed.": "ডিভাইস সরানো হয়েছে।", "Device deleted.": "ডিভাইস মুছে ফেলা হয়েছে।", "Device allowed again.": "ডিভাইস আবার অনুমোদিত।", "Refuse the new phone (remove an old one here)": "নতুন ফোন ফিরিয়ে দিন (এখান থেকে পুরনোটা সরান)", "Log out the oldest phone automatically": "সবচেয়ে পুরনো ফোন নিজে থেকে লগআউট করুন", "Admin dashboard": "অ্যাডমিন ড্যাশবোর্ড", "Theme": "থিম", "Logout": "লগআউট", "Overview": "ওভারভিউ", "App update": "অ্যাপ আপডেট", "Popup": "পপআপ", "Ads": "বিজ্ঞাপন", "Rewards": "রিওয়ার্ডস", "Offers": "অফার", "Telegram API keys": "টেলিগ্রাম API কী", "(set once, the app needs one to start)": "(একবার সেট করুন, অ্যাপ চালু হতে একটি কী লাগে)", "Add as many keys as you like. If Telegram rejects a key on a phone, that phone automatically gets another active key.": "যত খুশি কী যোগ করুন। কোনো ফোনে টেলিগ্রাম একটি কী রিজেক্ট করলে সেই ফোন নিজে থেকেই আরেকটি সক্রিয় কী পাবে।", "Add key": "কী যোগ করুন", "Ad-free time": "বিজ্ঞাপনমুক্ত সময়", "(countdown shown in the app)": "(অ্যাপে কাউন্টডাউন দেখানো হয়)", "Switch ALL ads off for a while. Users see a countdown on the home page and the download page, and the ads come back by themselves when it reaches zero. Press Start and it works at once (phones pick it up within about 2 minutes).": "কিছুক্ষণের জন্য সব বিজ্ঞাপন বন্ধ করুন। ইউজাররা হোম পেজ ও ডাউনলোড পেজে কাউন্টডাউন দেখবে, শূন্য হলে বিজ্ঞাপন নিজে থেকেই ফিরে আসবে। Start চাপলেই কাজ শুরু হয় (ফোনগুলো প্রায় ২ মিনিটের মধ্যে ধরে নেয়)।", "Message shown with the countdown": "কাউন্টডাউনের সাথে দেখানো বার্তা", "(optional, max 60 letters)": "(ঐচ্ছিক, সর্বোচ্চ ৬০ অক্ষর)", "Ads stay OFF for": "বিজ্ঞাপন বন্ধ থাকবে", "days": "দিন", "hours": "ঘণ্টা", "min": "মিনিট", "Or stay OFF until this date and time": "অথবা এই তারিখ ও সময় পর্যন্ত বন্ধ থাকবে", "15 min": "১৫ মিনিট", "30 min": "৩০ মিনিট", "1 hour": "১ ঘণ্টা", "3 hours": "৩ ঘণ্টা", "1 day": "১ দিন", "Start ad-free time": "বিজ্ঞাপনমুক্ত সময় শুরু করুন", "Stop now": "এখনই বন্ধ করুন", "(switches and links)": "(সুইচ ও লিংক)", "Turn each kind of ad on or off, and change its link. The boxes are already filled with the ad links the app uses today. Press Save: button ads change within about 2 minutes. Pop-under ads change the next time the page is opened. A pop-under link left empty means no pop-under on that page.": "প্রতিটি বিজ্ঞাপন চালু/বন্ধ করুন এবং তার লিংক বদলান। বক্সে অ্যাপ এখন যে লিংক ব্যবহার করছে সেগুলো আগে থেকেই বসানো আছে। Save চাপুন: বাটন বিজ্ঞাপন প্রায় ২ মিনিটে বদলায়, পপ-আন্ডার বিজ্ঞাপন পেজ পরের বার খুললে বদলায়। পপ-আন্ডার লিংক ফাঁকা রাখলে ওই পেজে পপ-আন্ডার থাকবে না।", "Home page: button ads": "হোম পেজ: বাটন বিজ্ঞাপন", "(ad buttons, unlock steps)": "(বিজ্ঞাপন বাটন, আনলক ধাপ)", "Home page: pop-under ads": "হোম পেজ: পপ-আন্ডার বিজ্ঞাপন", "Download page: button ads": "ডাউনলোড পেজ: বাটন বিজ্ঞাপন", "(unlock step 1 and 2)": "(আনলক ধাপ ১ ও ২)", "Download page: pop-under ads": "ডাউনলোড পেজ: পপ-আন্ডার বিজ্ঞাপন", "Home page: button ad link": "হোম পেজ: বাটন বিজ্ঞাপনের লিংক", "Home page: pop-under script": "হোম পেজ: পপ-আন্ডার স্ক্রিপ্ট", "(.js link)": "(.js লিংক)", "Download page: button ad link": "ডাউনলোড পেজ: বাটন বিজ্ঞাপনের লিংক", "Download page: pop-under script": "ডাউনলোড পেজ: পপ-আন্ডার স্ক্রিপ্ট", "(.js link, empty = none)": "(.js লিংক, ফাঁকা = নেই)", "Save": "সেভ", "Reset everything to built-in": "সব কিছু ডিফল্টে ফিরিয়ে দিন", "Only https:// links work. Reset puts back the built-in links, turns every switch on and stops the ad-free time. The ad-blocker check in the app still tests the original pop-under address, so keep using the same ad network, or tell me to update that check.": "শুধু https:// লিংক কাজ করে। Reset করলে ডিফল্ট লিংক ফিরে আসে, সব সুইচ চালু হয় এবং বিজ্ঞাপনমুক্ত সময় বন্ধ হয়। অ্যাপের অ্যাড-ব্লকার চেক এখনও আসল পপ-আন্ডার ঠিকানা পরীক্ষা করে, তাই একই অ্যাড নেটওয়ার্ক ব্যবহার করুন, অথবা চেকটি আপডেট করতে বলুন।", "(watch ads, earn points, get an ad-free coupon)": "(বিজ্ঞাপন দেখুন, পয়েন্ট জিতুন, বিজ্ঞাপনমুক্ত কুপন নিন)", "Earn & coupons": "আয় ও কুপন", "Loan": "লোন", "Daily & check-in": "ডেইলি ও চেক-ইন", "Invite & sharing": "ইনভাইট ও শেয়ারিং", "Promo & sell": "প্রোমো ও বিক্রি", "Find user": "ইউজার খুঁজুন", "Coupon uses": "কুপন ব্যবহার", "Points history": "পয়েন্ট হিস্টরি", "Share requests": "শেয়ার রিকোয়েস্ট", "People watch an ad in the app and get points. When they have enough points they get a coupon, and the coupon gives them ad-free time on their phone. Everything is counted here on the server. Press Save and phones pick it up within about 30 seconds.": "ইউজাররা অ্যাপে বিজ্ঞাপন দেখে পয়েন্ট পায়। যথেষ্ট পয়েন্ট হলে কুপন পায়, আর কুপন দিয়ে ফোনে বিজ্ঞাপনমুক্ত সময় পায়। সব হিসাব এখানে সার্ভারে হয়। Save চাপলে ফোনগুলো প্রায় ৩০ সেকেন্ডে ধরে নেয়।", "Rewards are ON": "রিওয়ার্ডস চালু", "(shows the \\"Free ad-free time\\" button in the app)": "(অ্যাপে \\"Free ad-free time\\" বাটন দেখায়)", "Points for one watched ad": "একটি বিজ্ঞাপন দেখলে পয়েন্ট", "Seconds the person must wait after the ad opens": "বিজ্ঞাপন খোলার পর কত সেকেন্ড অপেক্ষা করতে হবে", "(points come after this, 5 - 120)": "(এরপর পয়েন্ট আসে, ৫ - ১২০)", "Pause between two ads (seconds)": "দুটি বিজ্ঞাপনের মাঝে বিরতি (সেকেন্ড)", "Most ads per phone per day": "প্রতি ফোনে দিনে সর্বোচ্চ বিজ্ঞাপন", "(0 = no limit)": "(০ = সীমা নেই)", "Packages": "প্যাকেজ", "(the user picks one: points needed = ad-free time you give, in days, hours and minutes)": "(ইউজার একটি বেছে নেয়: যত পয়েন্ট লাগবে = আপনার দেওয়া বিজ্ঞাপনমুক্ত সময়, দিন-ঘণ্টা-মিনিটে)", "+ Add package": "+ প্যাকেজ যোগ করুন", "Discount: type a percent (1 to 99) and an end time. The user pays fewer points, sees the normal points crossed out and a countdown timer. When the time is over the normal points come back by itself. Empty end time = no timer. 0 = no discount.": "ডিসকাউন্ট: শতকরা (১ থেকে ৯৯) এবং শেষ সময় লিখুন। ইউজার কম পয়েন্ট দেয়, স্বাভাবিক পয়েন্ট কাটা দেখে এবং কাউন্টডাউন টাইমার দেখে। সময় শেষ হলে স্বাভাবিক পয়েন্ট নিজে থেকেই ফিরে আসে। শেষ সময় ফাঁকা = টাইমার নেই। ০ = ডিসকাউন্ট নেই।", "An unused coupon stays valid for (days)": "অব্যবহৃত কুপন কত দিন বৈধ থাকবে (দিন)", "(0 = never expires)": "(০ = কখনো শেষ হয় না)", "Reward ad link": "রিওয়ার্ড বিজ্ঞাপনের লিংক", "(optional, empty = the home page button ad link from the Ads tab)": "(ঐচ্ছিক, ফাঁকা = Ads ট্যাবের হোম পেজ বাটন বিজ্ঞাপনের লিংক)", "Points and coupons belong to one phone and cannot be shared. A coupon used while ad-free time is already running adds its minutes on top. A new rule (for example a different coupon price) applies to the next coupon; coupons that are already made keep their minutes.": "পয়েন্ট ও কুপন একটি ফোনের, অন্যকে দেওয়া যায় না। বিজ্ঞাপনমুক্ত সময় চলার সময় কুপন ব্যবহার করলে তার মিনিট উপরে যোগ হয়। নতুন নিয়ম (যেমন কুপনের দাম বদলানো) পরের কুপন থেকে কার্যকর হয়; তৈরি হয়ে যাওয়া কুপন আগের মিনিটই রাখে।", "Points loan": "পয়েন্ট লোন", "(borrow now, pay back from the next points earned)": "(এখন ধার নিন, পরে অর্জিত পয়েন্ট থেকে শোধ করুন)", "Loans are ON": "লোন চালু", "(shows a \\"Borrow points\\" button in the app)": "(অ্যাপে \\"Borrow points\\" বাটন দেখায়)", "Most points one person can borrow": "একজন সর্বোচ্চ কত পয়েন্ট ধার নিতে পারবে", "(the \\"Borrow\\" button gives this much. When a pack costs more than the person has, the app lends only the missing points, never more than this)": "(\\"Borrow\\" বাটন এতটা দেয়। প্যাকের দাম ইউজারের পয়েন্টের চেয়ে বেশি হলে অ্যাপ শুধু ঘাটতি পয়েন্ট ধার দেয়, এর বেশি কখনো নয়)", "Charge in percent": "চার্জ (শতকরা)", "(20 = borrow 100, pay back 120; taken automatically from the points the person earns next, one loan at a time)": "(২০ = ১০০ ধার নিলে ১২০ ফেরত; পরের অর্জিত পয়েন্ট থেকে নিজে থেকে কাটা হয়, একবারে একটি লোন)", "Help the person pay back faster": "ইউজারকে দ্রুত শোধ করতে সাহায্য করুন", "(all optional)": "(সবই ঐচ্ছিক)", "Share of EVERY earning that goes to the loan first, in percent": "প্রতিটি আয়ের কত শতাংশ আগে লোনে যাবে", "(100 = all of it until the loan is paid. Used for ads, daily claim, check-in, app update reward and promo codes. 0 = nothing is taken automatically)": "(১০০ = লোন শোধ না হওয়া পর্যন্ত সবটাই। বিজ্ঞাপন, ডেইলি ক্লেইম, চেক-ইন, অ্যাপ আপডেট রিওয়ার্ড ও প্রোমো কোডে প্রযোজ্য। ০ = নিজে থেকে কিছু কাটা হবে না)", "Days to pay back": "শোধ করার দিন", "(0 = no due date. The app shows the date and the days left)": "(০ = শেষ তারিখ নেই। অ্যাপ তারিখ ও বাকি দিন দেখায়)", "Late charge in percent": "দেরির চার্জ (শতকরা)", "(added once to what is still owed when the due date passes. 0 = none. Needs a due date)": "(শেষ তারিখ পার হলে বাকি পাওনার সাথে একবার যোগ হয়। ০ = নেই। শেষ তারিখ লাগবে)", "After the due date, take the saved points for the loan": "শেষ তারিখের পর জমা পয়েন্ট লোনের জন্য কেটে নিন", "(also the points earned later, until it is paid back)": "(পরে অর্জিত পয়েন্টও, শোধ না হওয়া পর্যন্ত)", "These rules apply to loans taken after you save. A loan that is already running keeps no due date.": "এই নিয়মগুলো সেভ করার পর নেওয়া লোনে প্রযোজ্য। যে লোন আগে থেকে চলছে তার শেষ তারিখ থাকবে না।", "Pay in installments (EMI)": "কিস্তিতে শোধ (EMI)", "(optional, up to 4 plans)": "(ঐচ্ছিক, সর্বোচ্চ ৪টি প্ল্যান)", "The person picks a plan when he borrows (or pays everything at once). Each row: how many installments, days between them, and an": "ইউজার ধার নেওয়ার সময় একটি প্ল্যান বেছে নেয় (অথবা একবারে সব শোধ করে)। প্রতিটি সারিতে: কয়টি কিস্তি, কিস্তির মাঝে কত দিন, এবং একটি", "extra charge in percent": "অতিরিক্ত চার্জ (শতকরা)", "added on top of the loan charge. Leave Installments empty to switch a plan off.": "যা লোনের চার্জের উপর যোগ হয়। প্ল্যান বন্ধ করতে Installments ফাঁকা রাখুন।", "Installments": "কিস্তি", "Days between": "মাঝের দিন", "Extra charge %": "অতিরিক্ত চার্জ %", "Plan 1 installments": "প্ল্যান ১ কিস্তি", "Plan 1 days between installments": "প্ল্যান ১ কিস্তির মাঝের দিন", "Plan 1 extra charge percent": "প্ল্যান ১ অতিরিক্ত চার্জ শতাংশ", "Plan 2 installments": "প্ল্যান ২ কিস্তি", "Plan 2 days between installments": "প্ল্যান ২ কিস্তির মাঝের দিন", "Plan 2 extra charge percent": "প্ল্যান ২ অতিরিক্ত চার্জ শতাংশ", "Plan 3 installments": "প্ল্যান ৩ কিস্তি", "Plan 3 days between installments": "প্ল্যান ৩ কিস্তির মাঝের দিন", "Plan 3 extra charge percent": "প্ল্যান ৩ অতিরিক্ত চার্জ শতাংশ", "Plan 4 installments": "প্ল্যান ৪ কিস্তি", "Plan 4 days between installments": "প্ল্যান ৪ কিস্তির মাঝের দিন", "Plan 4 extra charge percent": "প্ল্যান ৪ অতিরিক্ত চার্জ শতাংশ", "With a plan, points earned are": "প্ল্যান থাকলে অর্জিত পয়েন্ট", "not": "নিজে থেকে কাটা হয় না", "taken automatically; the person pays each installment (or everything at once any time). \\"Late charge\\" is added for every installment not paid in time, and \\"take the saved points\\" takes only the installment that is overdue.": "; ইউজার নিজে প্রতিটি কিস্তি দেয় (বা যেকোনো সময় একবারে সব দেয়)। সময়মতো না দেওয়া প্রতিটি কিস্তির জন্য \\"Late charge\\" যোগ হয়, আর \\"take the saved points\\" শুধু বকেয়া কিস্তিটি কাটে।", "Daily point Claim": "ডেইলি পয়েন্ট ক্লেইম", "(download movies, claim free points)": "(মুভি ডাউনলোড করুন, ফ্রি পয়েন্ট ক্লেইম করুন)", "Make steps, for example: 1 movie = 5 points, 5 movies = 10 points, 10 movies = 25 points. The user presses Claim for each step he reaches, once a day per step. A movie is counted only when its download is completely finished and saved, and the same movie is counted once a day. The day changes at midnight Bangladesh time. No steps = the feature is off. It works only while \\"Rewards are ON\\" above is ON and you pressed Save.": "ধাপ বানান, যেমন: ১টি মুভি = ৫ পয়েন্ট, ৫টি মুভি = ১০ পয়েন্ট, ১০টি মুভি = ২৫ পয়েন্ট। ইউজার যে ধাপে পৌঁছায় সেটির জন্য Claim চাপে, প্রতি ধাপে দিনে একবার। মুভি তখনই গোনা হয় যখন ডাউনলোড পুরোপুরি শেষ হয়ে সেভ হয়, আর একই মুভি দিনে একবারই গোনা হয়। দিন বদলায় বাংলাদেশ সময় মধ্যরাতে। কোনো ধাপ না থাকলে ফিচার বন্ধ। এটি শুধু তখনই কাজ করে যখন উপরের \\"Rewards are ON\\" চালু এবং আপনি Save চেপেছেন।", "+ Add step": "+ ধাপ যোগ করুন", "Daily check-in streak": "ডেইলি চেক-ইন স্ট্রিক", "(open the app on days in a row, the bonus grows)": "(পরপর দিন অ্যাপ খুললে বোনাস বাড়ে)", "Check-in is ON": "চেক-ইন চালু", "(a popup gives the points the first time the app is opened each day. Rewards must be ON too)": "(প্রতিদিন প্রথমবার অ্যাপ খুললে একটি পপআপে পয়েন্ট দেয়। Rewards-ও চালু থাকতে হবে)", "Day 1 gives the first number. Every next day in a row gives more. If the user misses a day, the streak starts again from day 1. The day changes at midnight Bangladesh time.": "১ম দিনে প্রথম সংখ্যাটি মেলে। পরপর প্রতিটি দিনে আরও বেশি মেলে। ইউজার একদিন বাদ দিলে স্ট্রিক আবার ১ম দিন থেকে শুরু হয়। দিন বদলায় বাংলাদেশ সময় মধ্যরাতে।", "Points on day 1": "১ম দিনের পয়েন্ট", "More points for each next day in a row": "পরপর প্রতিটি পরের দিনের জন্য অতিরিক্ত পয়েন্ট", "Most points for one day": "একদিনে সর্বোচ্চ পয়েন্ট", "Point sharing: service charge": "পয়েন্ট শেয়ারিং: সার্ভিস চার্জ", "(taken from the sender when he shares points)": "(পয়েন্ট শেয়ার করলে প্রেরকের কাছ থেকে কাটা হয়)", "The sender pays the charge on top, so the friend always gets exactly the points the sender typed. Example: charge 5% and sender sends 100 = 105 points leave the sender, the friend gets 100. If you reject a request or the sender undoes it, the charge goes back too. The user sees the charge before he confirms. Both 0 = no charge.": "প্রেরক চার্জ উপরে দেয়, তাই বন্ধু ঠিক ততটুকুই পায় যতটুকু প্রেরক লিখেছে। উদাহরণ: চার্জ ৫% আর প্রেরক ১০০ পাঠালে প্রেরকের ১০৫ পয়েন্ট যায়, বন্ধু পায় ১০০। আপনি রিকোয়েস্ট রিজেক্ট করলে বা প্রেরক আনডু করলে চার্জও ফেরত যায়। কনফার্ম করার আগে ইউজার চার্জ দেখতে পায়। দুটোই ০ = চার্জ নেই।", "Service charge in percent": "সার্ভিস চার্জ (শতকরা)", "(0 - 100, whole number)": "(০ - ১০০, পূর্ণসংখ্যা)", "Smallest service charge in points": "সর্বনিম্ন সার্ভিস চার্জ (পয়েন্টে)", "(for small amounts, 0 = none)": "(ছোট অঙ্কের জন্য, ০ = নেই)", "Free up to (points)": "এই পর্যন্ত ফ্রি (পয়েন্ট)", "(sending this many points or less has no charge; 0 = every amount is charged)": "(এত বা এর কম পয়েন্ট পাঠালে চার্জ নেই; ০ = প্রতিটি অঙ্কে চার্জ)", "Invite a friend": "বন্ধুকে ইনভাইট", "(both get points)": "(দুজনেই পয়েন্ট পায়)", "Invites are ON": "ইনভাইট চালু", "(shows an \\"Invite friends\\" button in the app. Rewards must be ON too)": "(অ্যাপে \\"Invite friends\\" বাটন দেখায়। Rewards-ও চালু থাকতে হবে)", "A user shows his own 4-digit code to a friend. The friend types it in the app once. Then both get points. One phone can type a friend's code only once, and not its own code.": "ইউজার নিজের ৪ সংখ্যার কোড বন্ধুকে দেখায়। বন্ধু অ্যাপে একবার সেটি লেখে। তখন দুজনেই পয়েন্ট পায়। একটি ফোন বন্ধুর কোড শুধু একবারই লিখতে পারে, নিজের কোড নয়।", "Points for the user who invited": "যে ইউজার ইনভাইট করেছে তার পয়েন্ট", "Points for the friend who typed the code": "যে বন্ধু কোড লিখেছে তার পয়েন্ট", "Most friends one user can invite": "একজন ইউজার সর্বোচ্চ কতজন বন্ধুকে ইনভাইট করতে পারবে", "Promo codes": "প্রোমো কোড", "(free points: the user types the code in the app)": "(ফ্রি পয়েন্ট: ইউজার অ্যাপে কোড লেখে)", "Points": "পয়েন্ট", "Max users": "সর্বোচ্চ ইউজার", "0 = no limit": "০ = সীমা নেই", "Valid days": "বৈধ দিন", "0 = never ends": "০ = কখনো শেষ হয় না", "Add code": "কোড যোগ করুন", "Max users 0 = anyone can use it. Valid days 0 = the code never ends. One phone can use one code only once.": "Max users ০ = যে কেউ ব্যবহার করতে পারবে। Valid days ০ = কোড কখনো শেষ হয় না। একটি ফোন একটি কোড শুধু একবার ব্যবহার করতে পারে।", "Sell points": "পয়েন্ট বিক্রি", "(the user sends a request, you talk to him and approve or reject)": "(ইউজার রিকোয়েস্ট পাঠায়, আপনি কথা বলে অ্যাপ্রুভ বা রিজেক্ট করেন)", "Selling is ON": "বিক্রি চালু", "(shows a \\"Buy points\\" button in the Rewards window. Rewards must be ON too)": "(Rewards উইন্ডোতে \\"Buy points\\" বাটন দেখায়। Rewards-ও চালু থাকতে হবে)", "+ Add points package": "+ পয়েন্ট প্যাকেজ যোগ করুন", "Discount: type a percent (1 to 99) and an end time. The app shows the new price, the old price crossed out and a countdown timer. When the time is over the normal price comes back by itself. Empty end time = no timer. 0 = no discount.": "ডিসকাউন্ট: শতকরা (১ থেকে ৯৯) এবং শেষ সময় লিখুন। অ্যাপ নতুন দাম, কাটা পুরনো দাম এবং কাউন্টডাউন টাইমার দেখায়। সময় শেষ হলে স্বাভাবিক দাম নিজে থেকেই ফিরে আসে। শেষ সময় ফাঁকা = টাইমার নেই। ০ = ডিসকাউন্ট নেই।", "Offer name": "অফারের নাম", "(shown at the top of the Buy points window in the app while a discount or limited offer of these packages is running, for example: Eid Offer. Empty = no label)": "(এই প্যাকেজগুলোর ডিসকাউন্ট বা লিমিটেড অফার চলার সময় অ্যাপের Buy points উইন্ডোর উপরে দেখানো হয়, যেমন: Eid Offer। ফাঁকা = কোনো লেখা দেখাবে না)", "Limited offers": "লিমিটেড অফার", "(extra packages that exist only for a short time, for example MORE points for the same or LOWER price. They show on top with a timer and disappear by themselves)": "(অতিরিক্ত প্যাকেজ যা অল্প সময়ের জন্য থাকে, যেমন একই বা কম দামে বেশি পয়েন্ট। টাইমারসহ উপরে দেখায় এবং নিজে থেকেই মুছে যায়)", "+ Add limited offer": "+ লিমিটেড অফার যোগ করুন", "Message for the user": "ইউজারের জন্য বার্তা", "(optional, shown in the Buy points window, for example: Send your request, then message me on Telegram with the request number)": "(ঐচ্ছিক, Buy points উইন্ডোতে দেখানো হয়, যেমন: রিকোয়েস্ট পাঠান, তারপর রিকোয়েস্ট নম্বরসহ আমাকে টেলিগ্রামে মেসেজ দিন)", "Contact link": "কন্টাক্ট লিংক", "(shows a \\"Contact admin\\" button: a Telegram or WhatsApp link)": "(\\"Contact admin\\" বাটন দেখায়: টেলিগ্রাম বা হোয়াটসঅ্যাপ লিংক)", "Save selling": "বিক্রির সেটিং সেভ", "Point orders": "পয়েন্ট অর্ডার", "The user sends a request and contacts you himself (use the contact link above). The request number (#) is shown to him in the app. After you agree on the payment, press the green button to add the points, or the grey button to reject the request.": "ইউজার রিকোয়েস্ট পাঠায় এবং নিজেই আপনার সাথে যোগাযোগ করে (উপরের কন্টাক্ট লিংক ব্যবহার করুন)। রিকোয়েস্ট নম্বর (#) অ্যাপে তাকে দেখানো হয়। পেমেন্ট নিয়ে সম্মত হলে সবুজ বাটন চেপে পয়েন্ট যোগ করুন, অথবা ধূসর বাটন চেপে রিকোয়েস্ট রিজেক্ট করুন।", "Clear finished requests": "শেষ হওয়া রিকোয়েস্ট মুছুন", "(approved and rejected ones; waiting requests stay)": "(অ্যাপ্রুভ ও রিজেক্ট করাগুলো; অপেক্ষমাণ রিকোয়েস্ট থেকে যায়)", "Find a user: give or take points": "ইউজার খুঁজুন: পয়েন্ট দিন বা কেটে নিন", "(works at once, no Save needed)": "(সাথে সাথে কাজ করে, Save লাগে না)", "Type the user's 4-digit code (he sees it in the app: Point history & share point > Share points) or the start of his user id (6 letters or more, as shown in the other tabs). Then type the points and press Give or Take. Every change is written to the Points history.": "ইউজারের ৪ সংখ্যার কোড লিখুন (সে অ্যাপে দেখে: Point history & share point > Share points) অথবা তার ইউজার আইডির শুরুর অংশ (৬ অক্ষর বা বেশি, অন্য ট্যাবে যেমন দেখানো আছে)। তারপর পয়েন্ট লিখে Give বা Take চাপুন। প্রতিটি পরিবর্তন Points history-তে লেখা হয়।", "4-digit code or user id": "৪ সংখ্যার কোড বা ইউজার আইডি", "Find": "খুঁজুন", "Every time a user uses a coupon to start ad-free time, one line is added here (newest first, last 50). Removed coupons are not listed.": "ইউজার কুপন দিয়ে বিজ্ঞাপনমুক্ত সময় শুরু করলেই এখানে একটি লাইন যোগ হয় (নতুনটি আগে, শেষ ৫০টি)। মুছে ফেলা কুপন দেখানো হয় না।", "Refresh": "রিফ্রেশ", "Clear all": "সব মুছুন", "Running now": "এখন চলছে", "Users whose ad-free time is running.": "যেসব ইউজারের বিজ্ঞাপনমুক্ত সময় চলছে।", "Cancel": "বাতিল", "stops it now: the time already used is charged, the unused time is given back to the user as points (rounded down). If the user stacked more than one coupon, all running ones are cancelled together.": "এখনই বন্ধ করে: ব্যবহৃত সময়ের চার্জ কাটা হয়, অব্যবহৃত সময় পয়েন্ট হিসেবে ইউজারকে ফেরত দেওয়া হয় (নিচের দিকে গোল করে)। ইউজার একাধিক কুপন জমালে চলমান সবগুলো একসাথে বাতিল হয়।", "Used coupons": "ব্যবহৃত কুপন", "(every point earned or spent, all users)": "(সব ইউজারের প্রতিটি অর্জিত বা খরচ হওয়া পয়েন্ট)", "Each time a user earns points from an ad, buys a package with points or borrows points, one line is added here. Lines start from the day this feature went live.": "ইউজার বিজ্ঞাপন থেকে পয়েন্ট পেলে, পয়েন্ট দিয়ে প্যাকেজ কিনলে বা পয়েন্ট ধার নিলে এখানে একটি লাইন যোগ হয়। ফিচার চালুর দিন থেকে লাইনগুলো শুরু।", "All": "সব", "Earned": "অর্জিত", "Redeemed (bought)": "রিডিম (কেনা)", "Coupon removed (refund)": "কুপন মুছে ফেলা (রিফান্ড)", "Loan paid back": "লোন শোধ", "Bought with money": "টাকা দিয়ে কেনা", "Promo code": "প্রোমো কোড", "Points sent": "পাঠানো পয়েন্ট", "Send returned": "পাঠানো ফেরত", "Points received": "পাওয়া পয়েন্ট", "Daily check-in": "ডেইলি চেক-ইন", "App update reward": "অ্যাপ আপডেট রিওয়ার্ড", "Admin gave / took": "অ্যাডমিন দিয়েছে / নিয়েছে", "Search by user id (start of id)": "ইউজার আইডি দিয়ে খুঁজুন (আইডির শুরু)", "Search": "খুঁজুন", "Load more": "আরও দেখুন", "Point sharing": "পয়েন্ট শেয়ারিং", "A user sends points to another user with that user's 4-digit code. The sender's points are held at once. Approve = the points go to the receiver. Reject = the points go back to the sender. The sender can also undo a waiting request himself until you approve it. Name and picture are shown only when the user set them in the app.": "একজন ইউজার অন্য ইউজারের ৪ সংখ্যার কোড দিয়ে তাকে পয়েন্ট পাঠায়। প্রেরকের পয়েন্ট সাথে সাথে আটকে রাখা হয়। Approve = পয়েন্ট প্রাপকের কাছে যায়। Reject = পয়েন্ট প্রেরকের কাছে ফেরত যায়। আপনি অ্যাপ্রুভ করার আগ পর্যন্ত প্রেরক নিজেও অপেক্ষমাণ রিকোয়েস্ট আনডু করতে পারে। নাম ও ছবি শুধু তখনই দেখানো হয় যখন ইউজার অ্যাপে সেট করেছে।", "Clear finished": "শেষ হওয়াগুলো মুছুন", "(approved, rejected and undone ones; waiting requests stay)": "(অ্যাপ্রুভ, রিজেক্ট ও আনডু করাগুলো; অপেক্ষমাণ রিকোয়েস্ট থেকে যায়)", "(shown to every user in the app: Settings > My offer)": "(অ্যাপে সব ইউজারকে দেখানো হয়: Settings > My offer)", "Add an offer": "অফার যোগ করুন", "Title": "শিরোনাম", "Small label": "ছোট লেবেল", "(optional)": "(ঐচ্ছিক)", "Details": "বিস্তারিত", "(shown under the title)": "(শিরোনামের নিচে দেখানো হয়)", "Code": "কোড", "(optional, the user can copy it. Make it in Rewards > Promo & sell if it gives points)": "(ঐচ্ছিক, ইউজার কপি করতে পারে। পয়েন্ট দিলে Rewards > Promo & sell এ বানান)", "Order": "ক্রম", "(smaller number = higher in the list)": "(ছোট সংখ্যা = তালিকায় উপরে)", "Link": "লিংক", "(optional, https://...)": "(ঐচ্ছিক, https://...)", "Link button text": "লিংক বাটনের লেখা", "Start": "শুরু", "(empty = right now)": "(ফাঁকা = এখনই)", "End": "শেষ", "(empty = never ends)": "(ফাঁকা = কখনো শেষ হয় না)", "Save offer": "অফার সেভ", "Cancel edit": "এডিট বাতিল", "A new offer is ON at once. Users see it the next time they open Settings (the app asks the server again every time). Turn an offer off with the grey button, or it ends by itself at the End time.": "নতুন অফার সাথে সাথে চালু হয়। ইউজাররা পরের বার Settings খুললে দেখবে (অ্যাপ প্রতিবার সার্ভারকে জিজ্ঞাসা করে)। ধূসর বাটন দিয়ে অফার বন্ধ করুন, নয়তো End সময়ে নিজে থেকেই শেষ হয়।", "Free time packages": "ফ্রি টাইম প্যাকেজ", "(shown in the app in Settings > My offer, with an Activate button)": "(অ্যাপে Settings > My offer এ Activate বাটনসহ দেখানো হয়)", "Add them like normal packages: name, points, and the ad-free time in days, hours and minutes. Set an end time to make it a timed offer (it hides by itself), or leave it empty to keep it until you remove it. At least one normal package must be saved in Rewards first.": "সাধারণ প্যাকেজের মতোই যোগ করুন: নাম, পয়েন্ট এবং দিন-ঘণ্টা-মিনিটে বিজ্ঞাপনমুক্ত সময়। শেষ সময় দিলে এটি সময়সীমার অফার হয় (নিজে থেকেই লুকিয়ে যায়), ফাঁকা রাখলে আপনি না সরানো পর্যন্ত থাকে। আগে Rewards এ অন্তত একটি সাধারণ প্যাকেজ সেভ করা থাকতে হবে।", "Save packages": "প্যাকেজ সেভ", "All offers": "সব অফার", "Popup message": "পপআপ বার্তা", "Popup ON": "পপআপ চালু", "(every user sees it inside the app)": "(প্রতিটি ইউজার অ্যাপের ভেতরে দেখে)", "Information": "তথ্য", "(shown inside the popup)": "(পপআপের ভেতরে দেখানো হয়)", "User can close the popup": "ইউজার পপআপ বন্ধ করতে পারবে", "(turn off to keep it on screen)": "(স্ক্রিনে রাখতে বন্ধ করুন)", "Show the popup": "পপআপ দেখান", "Every time the app is opened": "প্রতিবার অ্যাপ খুললে", "At most once every 6 hours": "সর্বোচ্চ প্রতি ৬ ঘণ্টায় একবার", "At most once a day": "সর্বোচ্চ দিনে একবার", "At most once a week": "সর্বোচ্চ সপ্তাহে একবার", "Only once (until you edit it)": "শুধু একবার (আপনি এডিট না করা পর্যন্ত)", "Start showing at": "দেখানো শুরু", "Saving counts as a new popup, so everyone sees it again once. Users who have the app open see it within about 30 seconds; others see it the next time they open the app.": "সেভ করলে এটি নতুন পপআপ ধরা হয়, তাই সবাই আবার একবার দেখবে। যাদের অ্যাপ খোলা আছে তারা প্রায় ৩০ সেকেন্ডে দেখবে; বাকিরা পরের বার অ্যাপ খুললে দেখবে।", "(new version, installs inside the app)": "(নতুন ভার্সন, অ্যাপের ভেতরেই ইনস্টল হয়)", "(users on an older version will see it)": "(পুরনো ভার্সনের ইউজাররা এটি দেখবে)", "Keep this OFF to block everybody. Phones marked": "সবাইকে আটকাতে এটি বন্ধ রাখুন। যে ফোনগুলো চিহ্নিত", "Test phone": "টেস্ট ফোন", "(check button in the Users list) still get the update, so you can try a new build on a few phones first.": "(Users তালিকার চেক বাটন) সেগুলো তবুও আপডেট পাবে, তাই আগে কয়েকটি ফোনে নতুন বিল্ড পরীক্ষা করতে পারেন।", "Version code": "ভার্সন কোড", "(whole number, e.g. 5)": "(পূর্ণসংখ্যা, যেমন ৫)", "5 = GitHub Actions run number": "৫ = GitHub Actions রান নম্বর", "Version name": "ভার্সনের নাম", "(shown to users, e.g. V 0.00005)": "(ইউজারদের দেখানো হয়, যেমন V 0.00005)", "APK link": "APK লিংক", "(leave EMPTY to use the APK uploaded by the GitHub build)": "(GitHub বিল্ডের আপলোড করা APK ব্যবহার করতে ফাঁকা রাখুন)", "empty = automatic": "ফাঁকা = স্বয়ংক্রিয়", "What is new": "নতুন কী আছে", "Mandatory update": "বাধ্যতামূলক আপডেট", "(user cannot close the popup)": "(ইউজার পপআপ বন্ধ করতে পারবে না)", "Reward points for updating": "আপডেটের জন্য রিওয়ার্ড পয়েন্ট", "(each phone that installs this version gets these points once. 0 = no reward)": "(এই ভার্সন ইনস্টল করা প্রতিটি ফোন একবার এই পয়েন্ট পায়। ০ = রিওয়ার্ড নেই)", "The popup shows \\"Update and get +N points\\". Only phones that already had the app before you saved this version count (a new install gets nothing). Rewards must be ON (Rewards tab) for the points to be given. The Popup switch does not matter: test phones still get the points. A phone that jumps over versions gets the points of the newest version it reached.": "পপআপে \\"Update and get +N points\\" দেখায়। আপনি এই ভার্সন সেভ করার আগে যে ফোনে অ্যাপ ছিল শুধু সেগুলো গোনা হয় (নতুন ইনস্টলে কিছু মেলে না)। পয়েন্ট দিতে Rewards (Rewards ট্যাব) চালু থাকতে হবে। Popup সুইচে কিছু আসে যায় না: টেস্ট ফোনও পয়েন্ট পায়। যে ফোন মাঝের ভার্সন টপকে যায় সে সর্বশেষ ভার্সনের পয়েন্ট পায়।", "Only once per version": "প্রতি ভার্সনে শুধু একবার", "Version code must be higher than the code of the APK users already have. GitHub Actions prints the code and APK link of every new build in the run summary.": "ভার্সন কোড ইউজারদের কাছে থাকা APK-র কোডের চেয়ে বেশি হতে হবে। GitHub Actions প্রতিটি নতুন বিল্ডের কোড ও APK লিংক রান সামারিতে দেখায়।", "Users / devices": "ইউজার / ডিভাইস", "Search model / device": "মডেল / ডিভাইস খুঁজুন", "Download link for the invite message": "ইনভাইট বার্তার ডাউনলোড লিংক", "(added to the Telegram / share message. Empty = no link)": "(টেলিগ্রাম / শেয়ার বার্তার সাথে যোগ হয়। ফাঁকা = লিংক নেই)", "Total users": "মোট ইউজার", "Active (24h)": "সক্রিয় (২৪ ঘণ্টা)", "Banned users": "ব্যান করা ইউজার", "Active": "সক্রিয়", "Blocked": "ব্লকড", "Block": "ব্লক", "Unblock": "আনব্লক", "Delete": "মুছুন", "No updates": "আপডেট নেই", "Unknown device": "অজানা ডিভাইস", "Remove from test phones": "টেস্ট ফোন থেকে সরান", "Test phone: gets the update even when the Popup is OFF": "টেস্ট ফোন: Popup বন্ধ থাকলেও আপডেট পায়", "Allow updates again": "আবার আপডেট অনুমতি দিন", "Block updates for this phone": "এই ফোনে আপডেট বন্ধ করুন", "Unban": "আনব্যান", "Ban": "ব্যান", "Key unblocked.": "কী আনব্লক হয়েছে।", "Block this key?": "এই কী ব্লক করবেন?", "Phones will not get this key while it is blocked.": "ব্লক থাকা অবস্থায় ফোনগুলো এই কী পাবে না।", "Key blocked.": "কী ব্লক হয়েছে।", "Delete this key?": "এই কী মুছবেন?", "Key deleted.": "কী মুছে গেছে।", "Delete this user?": "এই ইউজার মুছবেন?", "If the phone opens the app again it will appear as a new user.": "ফোনটি আবার অ্যাপ খুললে নতুন ইউজার হিসেবে দেখা যাবে।", "User deleted.": "ইউজার মুছে গেছে।", "Added to test phones.": "টেস্ট ফোনে যোগ হয়েছে।", "Removed from test phones.": "টেস্ট ফোন থেকে সরানো হয়েছে।", "Updates blocked for this phone.": "এই ফোনে আপডেট বন্ধ করা হয়েছে।", "Updates allowed again.": "আপডেট আবার অনুমোদিত।", "Ban this user?": "এই ইউজারকে ব্যান করবেন?", "The app will stop working on this phone until you unban it.": "আনব্যান না করা পর্যন্ত এই ফোনে অ্যাপ কাজ করবে না।", "User banned.": "ইউজার ব্যান হয়েছে।", "User unbanned.": "ইউজার আনব্যান হয়েছে।", "Key added.": "কী যোগ হয়েছে।", "Link must start with https:// and have no spaces.": "লিংক https:// দিয়ে শুরু হতে হবে এবং ফাঁকা থাকা যাবে না।", "Write a title or some information.": "একটি শিরোনাম বা তথ্য লিখুন।", "Enter the version code - a whole number, e.g. 5.": "ভার্সন কোড লিখুন - একটি পূর্ণসংখ্যা, যেমন ৫।", "APK link must start with https:// and have no spaces.": "APK লিংক https:// দিয়ে শুরু হতে হবে এবং ফাঁকা থাকা যাবে না।", "Ads are running normally (no ad-free time).": "বিজ্ঞাপন স্বাভাবিকভাবে চলছে (বিজ্ঞাপনমুক্ত সময় নেই)।", "Showing what you saved.": "আপনার সেভ করা সেটিং দেখানো হচ্ছে।", "Showing the settings built into the app (nothing saved yet).": "অ্যাপের ডিফল্ট সেটিং দেখানো হচ্ছে (এখনো কিছু সেভ করা হয়নি)।", "Pick a date and time later than now.": "এখনের পরের একটি তারিখ ও সময় বেছে নিন।", "Error: pick a date and time later than now.": "ত্রুটি: এখনের পরের একটি তারিখ ও সময় বেছে নিন।", "Error: write how many days, hours or minutes.": "ত্রুটি: কত দিন, ঘণ্টা বা মিনিট লিখুন।", "Stopped. Ads are back.": "বন্ধ হয়েছে। বিজ্ঞাপন ফিরে এসেছে।", "Home page button ad link": "হোম পেজ বাটন বিজ্ঞাপনের লিংক", "Home page pop-under script": "হোম পেজ পপ-আন্ডার স্ক্রিপ্ট", "Download page button ad link": "ডাউনলোড পেজ বাটন বিজ্ঞাপনের লিংক", "Download page pop-under script": "ডাউনলোড পেজ পপ-আন্ডার স্ক্রিপ্ট", "Reset all ad settings?": "সব বিজ্ঞাপন সেটিং রিসেট করবেন?", "All ad links go back to the built-in ones, every switch turns on and the ad-free time stops.": "সব বিজ্ঞাপনের লিংক ডিফল্টে ফিরে যাবে, সব সুইচ চালু হবে এবং বিজ্ঞাপনমুক্ত সময় বন্ধ হবে।", "Reset": "রিসেট", "Everything is back to the built-in settings.": "সব কিছু ডিফল্ট সেটিংয়ে ফিরে গেছে।", "movies → claim": "মুভি → ক্লেইম", "points": "পয়েন্ট", "10 steps at most": "সর্বোচ্চ ১০টি ধাপ", "Offer ended (hidden in the app)": "অফার শেষ (অ্যাপে লুকানো)", "% until": "% পর্যন্ত", "Discount ended": "ডিসকাউন্ট শেষ", "Error: keep at least one normal package.": "ত্রুটি: অন্তত একটি সাধারণ প্যাকেজ রাখুন।", "Daily claim": "ডেইলি ক্লেইম", "Redeemed": "রিডিম", "Refund": "রিফান্ড", "Loan paid": "লোন শোধ", "Bought": "কেনা", "Promo": "প্রোমো", "Sent": "পাঠানো", "Received": "পাওয়া", "Could not load": "লোড করা যায়নি", "Cancelled": "বাতিল হয়েছে", "points of this coupon not known: cannot cancel": "এই কুপনের পয়েন্ট জানা নেই: বাতিল করা যাবে না", "Cancel this coupon?": "এই কুপন বাতিল করবেন?", "Cancel coupon": "কুপন বাতিল", "Coupon cancelled.": "কুপন বাতিল হয়েছে।", "undone by sender": "প্রেরক আনডু করেছে", "Approve: give the points to the receiver": "অ্যাপ্রুভ: প্রাপককে পয়েন্ট দিন", "Reject: points go back to the sender": "রিজেক্ট: পয়েন্ট প্রেরকের কাছে ফেরত যাবে", "Approve": "অ্যাপ্রুভ", "Reject": "রিজেক্ট", "Points sent to the receiver.": "পয়েন্ট প্রাপকের কাছে পাঠানো হয়েছে।", "Reject this request?": "এই রিকোয়েস্ট রিজেক্ট করবেন?", "The points go back to the sender. Why is it rejected? (optional)": "পয়েন্ট প্রেরকের কাছে ফেরত যাবে। কেন রিজেক্ট করছেন? (ঐচ্ছিক)", "Request rejected, points returned to the sender.": "রিকোয়েস্ট রিজেক্ট হয়েছে, পয়েন্ট প্রেরকের কাছে ফেরত গেছে।", "Clear finished requests?": "শেষ হওয়া রিকোয়েস্ট মুছবেন?", "All approved, rejected and undone point-sharing requests are deleted from this list (users also lose them from their list). Waiting requests stay. This cannot be undone.": "অ্যাপ্রুভ, রিজেক্ট ও আনডু করা সব পয়েন্ট-শেয়ার রিকোয়েস্ট এই তালিকা থেকে মুছে যাবে (ইউজারের তালিকা থেকেও যাবে)। অপেক্ষমাণ রিকোয়েস্ট থেকে যাবে। এটি ফেরানো যাবে না।", "Finished requests cleared.": "শেষ হওয়া রিকোয়েস্ট মুছে গেছে।", "Clear all points history?": "সব পয়েন্ট হিস্টরি মুছবেন?", "Every line of the points history is deleted for all users (users also lose it in their app). Points balances, coupons and orders are not changed. This cannot be undone.": "সব ইউজারের পয়েন্ট হিস্টরির প্রতিটি লাইন মুছে যাবে (অ্যাপ থেকেও যাবে)। পয়েন্ট ব্যালেন্স, কুপন ও অর্ডার বদলাবে না। এটি ফেরানো যাবে না।", "Points history cleared.": "পয়েন্ট হিস্টরি মুছে গেছে।", "Clear all coupon uses?": "সব কুপন ব্যবহার মুছবেন?", "All used coupons are deleted from this list (users also lose them from their Used list). Unused coupons and ad-free time that is running are not changed. This cannot be undone.": "ব্যবহৃত সব কুপন এই তালিকা থেকে মুছে যাবে (ইউজারের Used তালিকা থেকেও যাবে)। অব্যবহৃত কুপন ও চলমান বিজ্ঞাপনমুক্ত সময় বদলাবে না। এটি ফেরানো যাবে না।", "Coupon uses cleared.": "কুপন ব্যবহার মুছে গেছে।", "All approved and rejected point requests are deleted. Waiting requests stay. The money and points counters above start again from the requests that are left. This cannot be undone.": "অ্যাপ্রুভ ও রিজেক্ট করা সব পয়েন্ট রিকোয়েস্ট মুছে যাবে। অপেক্ষমাণ রিকোয়েস্ট থেকে যাবে। উপরের টাকা ও পয়েন্টের কাউন্টার বাকি রিকোয়েস্ট থেকে আবার শুরু হবে। এটি ফেরানো যাবে না।", "No service charge: sharing 100 points costs the sender 100 points.": "সার্ভিস চার্জ নেই: ১০০ পয়েন্ট শেয়ার করলে প্রেরকের ১০০ পয়েন্ট যায়।", "Could not search.": "খোঁজা যায়নি।", "Type how many points (a whole number, 1 or more).": "কত পয়েন্ট লিখুন (পূর্ণসংখ্যা, ১ বা বেশি)।", "The points are added to his balance now.": "পয়েন্ট এখনই তার ব্যালেন্সে যোগ হবে।", "The points are taken from his balance now.": "পয়েন্ট এখনই তার ব্যালেন্স থেকে কাটা হবে।", "Give": "দিন", "Take": "কেটে নিন", "Points given.": "পয়েন্ট দেওয়া হয়েছে।", "Points taken.": "পয়েন্ট কেটে নেওয়া হয়েছে।", "banned": "ব্যান", "Points per ad": "প্রতি বিজ্ঞাপনে পয়েন্ট", "Wait time": "অপেক্ষার সময়", "Pause between ads": "বিজ্ঞাপনের মাঝে বিরতি", "Daily limit": "দৈনিক সীমা", "Coupon validity": "কুপনের বৈধতা", "Loan amount": "লোনের পরিমাণ", "Loan charge": "লোন চার্জ", "Loan share of earnings": "আয় থেকে লোনের অংশ", "Loan days to pay back": "লোন শোধের দিন", "Loan late charge": "লোনের দেরির চার্জ", "Service charge": "সার্ভিস চার্জ", "Smallest service charge": "সর্বনিম্ন সার্ভিস চার্জ", "Free up to": "এই পর্যন্ত ফ্রি", "Invite points (inviter)": "ইনভাইট পয়েন্ট (ইনভাইটকারী)", "Invite points (friend)": "ইনভাইট পয়েন্ট (বন্ধু)", "Friends one user can invite": "একজন ইউজার যতজন বন্ধুকে ইনভাইট করতে পারে", "Check-in day 1 points": "চেক-ইন ১ম দিনের পয়েন্ট", "Check-in extra points per day": "চেক-ইনে প্রতিদিন অতিরিক্ত পয়েন্ট", "Check-in most points per day": "চেক-ইনে একদিনে সর্বোচ্চ পয়েন্ট", "Error: add at least one package.": "ত্রুটি: অন্তত একটি প্যাকেজ যোগ করুন।", "Error: Reward ad link must start with https:// and have no spaces or quotes.": "ত্রুটি: রিওয়ার্ড বিজ্ঞাপনের লিংক https:// দিয়ে শুরু হতে হবে এবং ফাঁকা বা কোটেশন থাকা যাবে না।", "Add points": "পয়েন্ট যোগ করুন", "Points added.": "পয়েন্ট যোগ হয়েছে।", "Why is it rejected? (optional, the user sees it)": "কেন রিজেক্ট করছেন? (ঐচ্ছিক, ইউজার দেখতে পায়)", "Order rejected.": "অর্ডার রিজেক্ট হয়েছে।", "Error: add at least one package before you turn selling on.": "ত্রুটি: বিক্রি চালু করার আগে অন্তত একটি প্যাকেজ যোগ করুন।", "Off": "বন্ধ", "Ended": "শেষ", "Full": "পূর্ণ", "(no limit)": "(সীমা নেই)", "never ends": "কখনো শেষ হয় না", "Turn on / off": "চালু / বন্ধ", "Error: type a code (3 to 20 letters or numbers).": "ত্রুটি: একটি কোড লিখুন (৩ থেকে ২০টি অক্ষর বা সংখ্যা)।", "Error: points must be a whole number, 1 or more.": "ত্রুটি: পয়েন্ট পূর্ণসংখ্যা হতে হবে, ১ বা বেশি।", "Code added.": "কোড যোগ হয়েছে।", "Code updated.": "কোড আপডেট হয়েছে।", "Code deleted.": "কোড মুছে গেছে।", "Not started": "শুরু হয়নি", "Live": "চলছে", "from now": "এখন থেকে", "Edit": "এডিট", "Error: type a title.": "ত্রুটি: একটি শিরোনাম লিখুন।", "Offer saved.": "অফার সেভ হয়েছে।", "Offer added.": "অফার যোগ হয়েছে।", "Edit offer": "অফার এডিট", "Offer updated.": "অফার আপডেট হয়েছে।", "Delete this offer?": "এই অফার মুছবেন?", "Offer deleted.": "অফার মুছে গেছে।", "Theme: Auto": "থিম: অটো", "Theme: Light": "থিম: লাইট", "Theme: Dark": "থিম: ডার্ক", "Network error": "নেটওয়ার্ক ত্রুটি", "Network error. Try again.": "নেটওয়ার্ক ত্রুটি। আবার চেষ্টা করুন।", "Session ended. Please log in again.": "সেশন শেষ। আবার লগইন করুন।", "Saving...": "সেভ হচ্ছে...", "just now": "এইমাত্র", "Success": "সফল", "Error": "ত্রুটি", "What the user should do after sending the request": "রিকোয়েস্ট পাঠানোর পর ইউজারের কী করতে হবে", "e.g. Eid special: double points": "যেমন: ঈদ স্পেশাল: ডাবল পয়েন্ট", "e.g. 50% OFF": "যেমন: ৫০% ছাড়", "Write what the user gets and how to get it": "ইউজার কী পাবে এবং কীভাবে পাবে লিখুন", "e.g. New movies added!": "যেমন: নতুন মুভি যোগ হয়েছে!", "Write the information for your users": "ইউজারদের জন্য তথ্য লিখুন", "Notification reset": "নোটিফিকেশন রিসেট", "No reset from version code": "এই ভার্সন কোড থেকে রিসেট নয়", "(a phone whose app version code is this number or higher is never asked for the reset. 0 = reset after every update)": "(এই ভার্সন কোড থেকে, যে ফোন একবার রিসেট করেছে সেটি আগের নোটিফিকেশন পারমিশনই রাখবে। যে ফোন একবারও করেনি তাকে একবার করতেই হবে। ০ = প্রতিটি আপডেটের পর রিসেট)", "Before that version code the app asks to reset the notification permission after an update, then closes. A phone whose app version code is that number or higher is never asked (the server checks the phone's own version code). This saves by itself: it does not send the update popup again.": "ওই ভার্সন কোডের আগে আপডেটের পর অ্যাপ নোটিফিকেশন পারমিশন রিসেটের কথা জানায় এবং বন্ধ হয়ে যায়। যে ফোনের অ্যাপের ভার্সন কোড ওই সংখ্যা বা তার বেশি, তাকে কখনোই জিজ্ঞাসা করা হয় না (সার্ভার ফোনের নিজের ভার্সন কোড দেখে সিদ্ধান্ত নেয়)। এটি আলাদাভাবে সেভ হয়: আপডেট পপআপ আবার পাঠায় না।", "Device ID": "ডিভাইস আইডি", "(one phone only: copy the ID from the Users list. This phone's own setting wins over the version rule above)": "(শুধু একটি ফোনের জন্য: Users তালিকা থেকে আইডি কপি করুন। এই ফোনের নিজস্ব সেটিং উপরের ভার্সন নিয়মের চেয়ে অগ্রাধিকার পায়)", "Setting for this phone": "এই ফোনের সেটিং", "Follow the version rule (default)": "ভার্সন নিয়ম মানুন (ডিফল্ট)", "Never ask for the reset": "রিসেট কখনোই জিজ্ঞাসা করবেন না", "Always ask after an update (for testing)": "প্রতিটি আপডেটের পর জিজ্ঞাসা করুন (টেস্টের জন্য)", "Error: type a device id.": "ত্রুটি: ডিভাইস আইডি লিখুন।", "no phone with this device id": "এই ডিভাইস আইডির কোনো ফোন নেই", "type a device id": "ডিভাইস আইডি লিখুন", "Error: type a whole number (0 = reset after every update).": "ত্রুটি: একটি পূর্ণসংখ্যা লিখুন (০ = প্রতিটি আপডেটের পর রিসেট)।", "Facebook": "ফেসবুক", "Facebook downloader": "ফেসবুক ডাউনলোডার", "(update all phones at once)": "(সব ফোন একসাথে আপডেট)", "Update all phones now": "সব ফোন এখনই আপডেট করুন", "Save settings only": "শুধু সেটিং সেভ করুন", "Update channel": "আপডেট চ্যানেল", "Last update number": "শেষ আপডেট নম্বর", "Phones updated": "আপডেট হওয়া ফোন", "Last update sent": "শেষ আপডেট পাঠানো", "Update all phones?": "সব ফোন আপডেট করবেন?", "Update now": "এখনই আপডেট", "Settings saved.": "সেটিং সেভ হয়েছে।", "Update sent. Phones will update the Facebook downloader by themselves.": "আপডেট পাঠানো হয়েছে। ফোনগুলো নিজে থেকেই ফেসবুক ডাউনলোডার আপডেট করবে।", "Every phone will update the Facebook downloader the next time the app is open.": "পরের বার অ্যাপ খুললে প্রতিটি ফোন ফেসবুক ডাউনলোডার আপডেট করবে।", "Update the Facebook downloader on all phones with one button.": "এক বাটনে সব ফোনের ফেসবুক ডাউনলোডার আপডেট করুন।", "Update Facebook downloader on all phones": "সব ফোনে ফেসবুক ডাউনলোডার আপডেট", "never": "কখনো না"};
var DB={"Overview":1};
var rules=[
 [/^Saved at (.*)$/,function(m){return "সেভ হয়েছে: "+m[1];}],
 [/^Error: (.*)$/,function(m){var t=tx(m[1]);return t!==m[1]?"ত্রুটি: "+t:null;}],
 [/^(\\d+) min ago$/,function(m){return m[1]+" মিনিট আগে";}],
 [/^(\\d+) h ago$/,function(m){return m[1]+" ঘণ্টা আগে";}],
 [/^(\\d+) d ago$/,function(m){return m[1]+" দিন আগে";}],
 [/^(\\d+) s left$/,function(m){return m[1]+" সেকেন্ড বাকি";}],
 [/^Ad-free time is ON: (.*)$/,function(m){return "বিজ্ঞাপনমুক্ত সময় চালু: "+m[1];}],
 [/^Started for (.*)$/,function(m){return "শুরু হয়েছে: "+m[1];}],
 [/^Ads will be OFF for (.*)$/,function(m){return "বিজ্ঞাপন বন্ধ থাকবে: "+m[1];}],
 [/^(\\d+) min left$/,function(m){return m[1]+" মিনিট বাকি";}],
 [/^((?:\\d+ (?:days?|h|min) ?)+) left$/,function(m){return bnDur(m[1].trim())+" বাকি";}],
 [/^used ((?:\\d+ (?:days?|h|min) ?)+) \\(charged\\)$/,function(m){return "ব্যবহৃত "+bnDur(m[1].trim())+" (চার্জ হয়েছে)";}],
 [/^((?:\\d+ (?:days?|h|min) ?)+)$/,function(m){return bnDur(m[1].trim());}],
 [/^Request #(\\d+)$/,function(m){return "রিকোয়েস্ট #"+m[1];}],
 [/^Delete code (.*)\\?$/,function(m){return "কোড "+m[1]+" মুছবেন?";}],
 [/^(\\d+) points$/,function(m){return m[1]+" পয়েন্ট";}],
 [/^(\\d+) Taka$/,function(m){return m[1]+" টাকা";}],
 [/^Approve and send (.*)$/,function(m){return "অ্যাপ্রুভ করে পাঠান "+m[1];}],
 [/^Cancel and give back (.*)$/,function(m){return "বাতিল করে ফেরত দিন "+m[1];}],
 [/^(.*) must start with https:\\/\\/ and have no spaces or quotes\\.$/,function(m){return tx(m[1])+" https:// দিয়ে শুরু হতে হবে এবং ফাঁকা বা কোটেশন থাকা যাবে না।";}],
 [/^(.*) must be a whole number, (\\d+) or more\\.$/,function(m){return tx(m[1])+" পূর্ণসংখ্যা হতে হবে, "+m[2]+" বা বেশি।";}],
 [/^Phones with points: (\\d+) \\| points waiting to be used: (\\d+) \\| points earned so far: (\\d+) \\| coupons made: (\\d+) \\((\\d+) used\\) \\| points owed from loans: (\\d+) \\((\\d+) phones\\)$/,function(m){return "পয়েন্টওয়ালা ফোন: "+m[1]+" | ব্যবহারের অপেক্ষায় পয়েন্ট: "+m[2]+" | এ পর্যন্ত অর্জিত পয়েন্ট: "+m[3]+" | বানানো কুপন: "+m[4]+" ("+m[5]+" ব্যবহৃত) | লোনের বকেয়া পয়েন্ট: "+m[6]+" ("+m[7]+" ফোন)";}]
];
var DU={"day":"দিন","days":"দিন","h":"ঘণ্টা","min":"মিনিট"};
function bnDur(s){return s.replace(/(\\d+) (days?|h|min)/g,function(x,n,u){return n+" "+DU[u];});}
function tx(s){
  var k=s.replace(/\\s+/g," ").trim();
  if(!k) return s;
  if(D.hasOwnProperty(k)) return D[k];
  for(var i=0;i<rules.length;i++){var m=k.match(rules[i][0]); if(m){var r=rules[i][1](m); if(r) return r;}}
  return s;
}
var lang="en", busy=false, TN=new WeakMap(), ATTRS=["placeholder","title","aria-label"];
try{ lang=localStorage.getItem("adm_lang")==="bn"?"bn":"en"; }catch(e){}
function doText(n){
  var rec=TN.get(n), v=n.nodeValue;
  if(rec && v===rec.t) return;
  if(lang!=="bn"){ if(rec) TN.delete(n); return; }
  var t=tx(v);
  if(t!==v){ var lead=(v.match(/^\\s*/)||[""])[0], trail=(v.match(/\\s*$/)||[""])[0]; t=lead+t.trim()+trail; TN.set(n,{o:v,t:t}); n.nodeValue=t; }
  else if(rec) TN.delete(n);
}
function doAttrs(e){
  for(var i=0;i<ATTRS.length;i++){
    var a=ATTRS[i], v=e.getAttribute&&e.getAttribute(a); if(v==null) continue;
    var key="data-i18n-"+a, o=e.getAttribute(key+"-o"), t=e.getAttribute(key+"-t");
    if(t!==null && v===t) continue;
    if(lang!=="bn"){ e.removeAttribute(key+"-o"); e.removeAttribute(key+"-t"); continue; }
    var r=tx(v);
    if(r!==v){ e.setAttribute(key+"-o",v); e.setAttribute(key+"-t",r); e.setAttribute(a,r); }
  }
}
function walk(root){
  if(root.nodeType===3){ doText(root); return; }
  if(root.nodeType!==1) return;
  var tg=root.tagName; if(tg==="SCRIPT"||tg==="STYLE") return;
  doAttrs(root);
  var w=document.createTreeWalker(root,5,null), n;
  while((n=w.nextNode())){
    if(n.nodeType===3){ var p=n.parentNode&&n.parentNode.tagName; if(p!=="SCRIPT"&&p!=="STYLE") doText(n); }
    else doAttrs(n);
  }
}
function restore(){
  var w=document.createTreeWalker(document.body,5,null), n;
  while((n=w.nextNode())){
    if(n.nodeType===3){ var r=TN.get(n); if(r&&n.nodeValue===r.t) n.nodeValue=r.o; TN.delete(n); }
    else for(var i=0;i<ATTRS.length;i++){
      var a=ATTRS[i], key="data-i18n-"+a, o=n.getAttribute(key+"-o");
      if(o!==null){ if(n.getAttribute(a)===n.getAttribute(key+"-t")) n.setAttribute(a,o); n.removeAttribute(key+"-o"); n.removeAttribute(key+"-t"); }
    }
  }
}
var mo=new MutationObserver(function(ms){
  if(busy||lang!=="bn") return;
  busy=true; mo.disconnect();
  try{ ms.forEach(function(m){
    if(m.type==="characterData") doText(m.target);
    else if(m.type==="attributes") doAttrs(m.target);
    else m.addedNodes.forEach(function(n){ walk(n); });
  }); }catch(e){}
  start(); busy=false;
});
function start(){ mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS}); }
var btn=document.getElementById("lang");
function apply(){
  busy=true; mo.disconnect();
  try{
    if(lang==="bn"){ document.documentElement.lang="bn"; walk(document.body); }
    else { restore(); document.documentElement.lang="en"; }
  }catch(e){}
  if(lang==="bn") start();
  busy=false;
  if(btn){ btn.textContent=lang==="bn"?"EN":"বাং"; btn.title=lang==="bn"?"Switch to English":"বাংলায় দেখুন"; }
}
if(btn) btn.onclick=function(){
  lang=lang==="bn"?"en":"bn";
  try{ localStorage.setItem("adm_lang",lang); }catch(e){}
  apply();
};
apply();
})();

</script></div></body></html>`;

export const LOGIN_HTML = `<!doctype html>
<html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Admin login</title>
<style>
:root{color-scheme:dark;--bg:#07080c;--card:rgba(255,255,255,.06);--field:rgba(255,255,255,.07);--fg:#eef2f6;--mut:#9aa4b2;--acc:#00f2ff;--acc-s:rgba(0,242,255,.14);--bad:#ff4d86;--bad-s:rgba(255,45,120,.16)}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 12% -5%,rgba(0,242,255,.16),transparent 42%),radial-gradient(circle at 100% 100%,rgba(255,45,120,.14),transparent 45%),#07080c;color:var(--fg);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;padding:20px}
.box{width:100%;max-width:380px;background:var(--card);border-radius:28px;padding:30px 26px 26px;border:1px solid rgba(255,255,255,.12);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.ic{width:60px;height:60px;border-radius:18px;background:var(--acc-s);color:var(--acc);display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
h1{font-size:22px;margin:0;text-align:center;font-weight:700}
h1 span{color:var(--acc)}
p.s{margin:4px 0 22px;text-align:center;color:var(--mut);font-size:13px}
.pw{position:relative}
input{width:100%;font:inherit;padding:14px 64px 14px 18px;border:2px solid transparent;border-radius:18px;background:var(--field);color:var(--fg);outline:0;transition:border-color .15s}
input:focus{border-color:var(--acc)}
input.err{border-color:var(--bad)}
.eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;color:var(--mut);font:inherit;font-size:12.5px;font-weight:600;padding:8px 12px;cursor:pointer}
button.go{width:100%;margin-top:14px;font:inherit;font-weight:700;font-size:15px;background:var(--acc);color:#04161a;border:0;border-radius:100px;padding:14px;cursor:pointer;transition:filter .15s,transform .05s}
button.go:hover{filter:brightness(1.07)}button.go:active{transform:scale(.98)}button.go:disabled{opacity:.65;cursor:wait}
.msg{min-height:20px;margin:12px 4px 0;font-size:13px;color:var(--bad);text-align:center}
.toast{position:fixed;z-index:9;top:16px;right:16px;max-width:calc(100vw - 32px);padding:13px 16px;border-radius:14px;background:#e5484d;color:#fff;font-size:14px;font-weight:700;box-shadow:0 10px 30px #0004}
</style></head><body>
<form class="box" id="f" autocomplete="on">
<div class="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>
<h1>MovieDen <span>Admin</span></h1>
<p class="s">Enter the admin password to continue</p>
<div class="pw"><input id="pw" type="password" placeholder="Password" autocomplete="current-password" autofocus><button type="button" class="eye" id="eye">Show</button></div>
<button class="go" id="go" type="submit">Log in</button>
<div class="msg" id="msg"></div>
</form>
<script>
var pw=document.getElementById("pw"), msg=document.getElementById("msg"), go=document.getElementById("go"), tt=null, th=0;
function pop(text){
  if(!tt){ tt=document.createElement("div"); tt.className="toast"; tt.setAttribute("role","alert"); }
  tt.textContent=text; document.body.appendChild(tt); clearTimeout(th);
  th=setTimeout(function(){ if(tt.parentNode) tt.parentNode.removeChild(tt); },5000);
}
document.getElementById("eye").onclick=function(){ var s=pw.type==="password"; pw.type=s?"text":"password"; this.textContent=s?"Hide":"Show"; pw.focus(); };
document.getElementById("f").onsubmit=function(e){
  e.preventDefault();
  if(!pw.value){ pw.classList.add("err"); pop("Enter the password."); return; }
  go.disabled=true; go.textContent="Checking..."; msg.textContent=""; pw.classList.remove("err");
  fetch("/admin/login",{method:"POST",headers:{"content-type":"application/json","X-Admin":"1"},body:JSON.stringify({password:pw.value})})
  .then(function(r){ return r.json().catch(function(){return {};}).then(function(j){ return {ok:r.ok,j:j}; }); })
  .then(function(x){
    if(x.ok){ location.href="/admin"; return; }
    go.disabled=false; go.textContent="Log in"; pw.classList.add("err"); pop((x.j&&x.j.error)||"Wrong password."); pw.select();
  }).catch(function(){ go.disabled=false; go.textContent="Log in"; pop("Network error. Try again."); });
};
</script></body></html>`;
