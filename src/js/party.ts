// উৎসব অ্যানিমেশন: কনফেটি, বেলুন, কাউন্টডাউন, আতশবাজি। সেটিং আসে /api/party থেকে।
(() => {
  const DEF: any = { on: true, greet: "শুভ নববর্ষ", sub: "২০২৭", from: "2026-12-31T18:00", at: "2027-01-01T00:00", to: "2027-01-02T00:00", confetti: true, balloons: true, countdown: true, fireworks: true, lights: true, op: 100, dur: 40, once: true, count: 8, note: "" };
  const ms = (s: string) => Date.parse(s + ":00+06:00");
  const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };
  const bn = (n: number) => String(n).padStart(2, "0").replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[+d]);
  const test = new URLSearchParams(location.search).get("party") === "preview";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COL = ["#ff2d3f", "#9b35f0", "#17b83a", "#1496ff", "#ff8a00", "#ff2e93", "#ffc400"];
  // চকচকে বেলুন: হালকা থেকে গাঢ় রঙ, আলোর ঝলক, গিঁট, পেঁচানো ফিতা
  const mix = (c: string, to: number, k: number) => "#" + [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16); return Math.round(v + (to - v) * k).toString(16).padStart(2, "0"); }).join("");
  const RIB = "M50 126C70 138 34 148 50 160S66 176 46 188";
  const art = (c: string) => { const g = "pg" + c.slice(1); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 192" width="200" height="384"><defs><radialGradient id="${g}" cx=".34" cy=".28" r=".78"><stop offset="0" stop-color="${mix(c, 255, 0.45)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, 0, 0.2)}"/></radialGradient></defs><path d="${RIB}" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/><path d="M50 112L40 126Q50 132 60 126Z" fill="${mix(c, 0, 0.15)}"/><path d="M50 3C78 3 97 25 97 53C97 86 70 112 50 117C30 112 3 86 3 53C3 25 22 3 50 3Z" fill="url(#${g})"/><path d="M15 46C17 27 30 14 46 11C34 20 26 32 24 50C22 60 14 58 15 46Z" fill="#fff" opacity=".7"/><circle cx="19" cy="66" r="3.2" fill="#fff" opacity=".6"/><path d="M87 62C83 84 70 100 56 108C74 102 92 84 92 60Z" fill="#fff" opacity=".28"/></svg>`; };
  const PIC: Record<string, HTMLImageElement> = {};
  const pic = (c: string) => { if (!PIC[c]) { PIC[c] = new Image(); PIC[c].src = "data:image/svg+xml," + encodeURIComponent(art(c)); } return PIC[c]; };
  let cfg: any = null, root: HTMLElement | null = null, cv: HTMLCanvasElement, cx: CanvasRenderingContext2D;
  let parts: any[] = [], mode = "", until = 0, raf = 0, offset = 0, nextRocket = 0, born = 0, left = false, done = "", fit = 1;
  const now = () => Date.now() + offset;
  const R = (a: number, b: number) => a + Math.random() * (b - a);
  const col = () => COL[(Math.random() * COL.length) | 0];
  const id = () => "cr_party_off:" + cfg.at + cfg.greet;

  function stop() { cancelAnimationFrame(raf); raf = 0; parts = []; mode = ""; root?.remove(); root = null; }
  function close() { if (!test) set(id(), "1"); stop(); }
  function build() {
    root = document.createElement("div"); root.id = "pty";
    root.innerHTML = `<style>
#pty{position:fixed;inset:0;z-index:99990;pointer-events:none}#pty canvas{position:absolute;inset:0;width:100%;height:100%}
#pty .pt-g{position:absolute;left:0;right:0;top:2%;display:flex;flex-direction:column;align-items:center;gap:6px}
#pty .pt-w{align-items:flex-start;display:flex;justify-content:center;flex-wrap:wrap;gap:6px}
#pty .pt-b{position:relative;width:clamp(48px,17vw,84px);aspect-ratio:100/192;margin:0 -2px;animation:pb 3s ease-in-out infinite alternate}
#pty .pt-b svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 8px 10px #0003)}
#pty .pt-o{position:absolute;left:0;right:0;top:2%;height:58%;display:grid;place-items:center;color:#fff;font-weight:700;font-size:clamp(26px,9vw,46px);text-shadow:0 2px 0 #0002,0 3px 8px #0004}
#pty .pt-b.pt-long{width:auto;min-width:62%;aspect-ratio:auto;padding:14px 24px;border-radius:99px;background:var(--c);color:#fff;font-size:28px;font-weight:700}
#pty .pt-s i{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff3b0;box-shadow:0 0 6px 3px #ffc400bb;animation:tw 1s ease-in-out infinite alternate}
#pty .pt-w:nth-child(n+2){margin-top:-34px}#pty .pt-w:nth-child(odd) .pt-b:nth-child(even),#pty .pt-w:nth-child(even) .pt-b:nth-child(odd){margin-top:16px}
#pty .pt-grp .pt-b{animation:none}#pty .pt-grp{position:relative;width:100%;display:flex;flex-direction:column;align-items:center}#pty .pt-grp .pt-tie{height:46px}
#pty .pt-grp .pt-y{margin-top:0;position:relative}#pty .pt-y+.pt-n{position:relative;margin-top:18px}#pty .pt-y+.pt-n::before{content:"";position:absolute;left:50%;bottom:100%;height:19px;border-left:1.5px solid #a66a00}
#pty .pt-d{position:absolute;left:46%;top:97%;transform:translateX(-50%);width:40px;height:44px;border-radius:12px;background:#fff;color:#111;border:3px solid;display:grid;place-items:center;font-size:27px;font-weight:700;box-shadow:0 4px 12px #0003,0 0 12px #ffc40088}
#pty .pt-n{max-width:80vw;padding:8px 18px;border-radius:14px;background:#fffe;color:#222;font-weight:700;text-align:center;border:1px solid #ffc400;box-shadow:0 0 16px #ffc40088}
#pty .pt-air{position:absolute;left:45%;top:66%;width:10%;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 8px 4px #fffa;opacity:0}
@keyframes tw{from{opacity:.25}to{opacity:1}}
#pty .pt-y{margin-top:8px;padding:2px 26px;border-radius:99px;background:#178a1f;color:#fff;font-weight:700;font-size:34px;border-bottom:4px solid #ffc400}
#pty .pt-p{position:absolute;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;white-space:nowrap}
#pty .pt-t{background:#111c;color:#fff;border-radius:18px;padding:8px 18px;text-align:center;font-size:13px}#pty .pt-t b{display:block;font-size:28px;font-variant-numeric:tabular-nums}
#pty button{pointer-events:auto;border:0;border-radius:99px;background:#fff;color:#111;padding:10px 20px;font:inherit;font-weight:700;box-shadow:0 4px 16px #0004}
@keyframes pb{from{transform:translateY(-6px) rotate(-3deg)}to{transform:translateY(8px) rotate(3deg)}}
@media(prefers-reduced-motion:reduce){#pty .pt-b{animation:none}}
</style><canvas></canvas><div class=pt-g></div><div class=pt-p><div class=pt-t hidden></div><button type=button>বন্ধ করুন ✕</button></div>`;
    document.body.appendChild(root);
    cv = root.querySelector("canvas")!; cx = cv.getContext("2d")!;
    root.querySelector("button")!.onclick = close;
  }
  // যুক্তাক্ষর (র্ষ) যেন ভেঙে না যায়
  function letters(word: string) {
    const out: string[] = [];
    for (const ch of Array.from(word)) {
      const last = out[out.length - 1];
      if (last && (/\p{M}/u.test(ch) || last.endsWith("\u09CD"))) out[out.length - 1] += ch;
      else out.push(ch);
    }
    return out;
  }
  function greet() {
    const g = root!.querySelector(".pt-g")!; let n = 0;
    const add = (tag: string, cls: string, text: string, to: Element) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; to.appendChild(e); return e; };
    const words = String(cfg.greet).trim().split(/\s+/);
    const hang = /^[0-9০-৯]{1,6}$/.test(cfg.sub); // সংখ্যা হলে অঙ্কগুলো বেলুনেই
    if (hang) words.push(cfg.sub);
    for (const word of words) {
      const row = add("div", "pt-w", "", g), ls = letters(word);
      for (const l of ls.length > 6 ? [word] : ls) {
        const c = COL[n % 6], b = add("span", "pt-b", "", row);
        b.style.setProperty("--c", c); b.style.opacity = String(cfg.op / 100); b.style.animationDelay = -n++ * 0.4 + "s";
        if (ls.length > 6) { b.classList.add("pt-long"); b.textContent = l; continue; }
        b.innerHTML = art(c);
        add("span", "pt-o", l, b);
        const str = add("span", "pt-s", "", b);
        if (cfg.lights) [[56, 70], [46, 80], [53, 91]].forEach(([x, y], i) => { const d = add("i", "", "", str); d.style.left = `calc(${x}% - 2px)`; d.style.top = y + "%"; d.style.animationDelay = -(n + i) * 0.3 + "s"; });
      }
    }
    // শেষ সারি আর জরুরি লেখা একসাথে বাঁধা
    const rows = g.querySelectorAll(".pt-w");
    if ((cfg.note || (cfg.sub && !hang)) && rows.length) {
      const grp = add("div", "pt-grp", "", g); grp.appendChild(rows[rows.length - 1]);
      const tie = add("div", "pt-tie", "", grp);
      const bs = Array.from(grp.querySelectorAll<HTMLElement>(".pt-b")), W = grp.offsetWidth, mid = W / 2;
      const top = tie.offsetTop, knot = top + 40;
      const lines = bs.map(e => { const x = e.offsetLeft + e.offsetWidth * 0.46, y = e.offsetTop + e.offsetHeight * 0.975; return `M${x} ${y}Q${(x + mid) / 2} ${knot} ${mid} ${knot}`; }).join("");
      tie.innerHTML = `<svg style="position:absolute;left:0;top:0;overflow:visible" width="${W}" height="${knot}" fill="none" stroke="#a66a00" stroke-width="1.5"><path d="${lines}M${mid} ${knot}V${top + 46}"/><circle cx="${mid}" cy="${knot}" r="3" fill="#ffc400"/></svg>`;
      if (cfg.sub && !hang) add("div", "pt-y", cfg.sub, grp);
      if (cfg.note) add("div", "pt-n", cfg.note, grp);
    }
    // স্ক্রিনে না ধরলে পুরোটা একসাথে ছোট হবে (নিচে কাউন্টডাউন/বোতামের জায়গা রেখে)
    const el = g as HTMLElement;
    fit = Math.min(1, (innerHeight - el.offsetTop - 150) / el.offsetHeight);
    el.style.transformOrigin = "50% 0"; el.style.scale = String(fit);
    // একটা একটা করে নিচ থেকে উঠবে
    Array.from(g.querySelectorAll<HTMLElement>(".pt-b,.pt-y,.pt-grp")).filter(e => e.matches(".pt-grp") || !e.closest(".pt-grp")).forEach((e, i) => e.animate([{ translate: `0 ${100 / fit}vh` }, { translate: "0 -14px", offset: 0.85 }, { translate: "0 0" }], { duration: 1500, delay: i * 600, easing: "ease-out", fill: "backwards" }));
  }
  // প্রতিটা বেলুন আলাদা হয়ে, ফুস করে হাওয়া ছাড়তে ছাড়তে, চুপসে ওপরে উড়ে যাবে
  function fly() {
    root?.querySelectorAll<HTMLElement>(".pt-tie, .pt-y, .pt-n").forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }));
    root?.querySelectorAll<HTMLElement>(".pt-g .pt-b").forEach((e, i) => {
      const d = i % 2 ? -1 : 1, delay = (i % 10) * 150;
      const path = [[0, 0, 0, 1, 1], [0, 1, -8, 1.12, 0.9], [50, -14, 40, 0.85, 0.95], [-60, -32, -45, 0.75, 0.8], [65, -55, 60, 0.6, 0.7], [-45, -85, -50, 0.45, 0.55], [20, -135, 25, 0.3, 0.4]];
      e.animate(path.map(([x, y, r, sx, sy]) => ({ translate: `${d * x}px ${y / fit}vh`, rotate: `${d * r}deg`, scale: `${sx} ${sy}` })), { duration: 3200, delay, easing: "ease-in", fill: "forwards" });
      for (let k = 0; k < 3; k++) {
        const air = document.createElement("span"); air.className = "pt-air"; e.appendChild(air);
        air.animate([{ opacity: 0.9, translate: "0 0", scale: "1" }, { opacity: 0, translate: `${(k - 1) * 120}% 500%`, scale: "3" }], { duration: 450, delay: delay + k * 150, iterations: 5 });
      }
    });
  }
  function burst(x: number, y: number) {
    const c = col(), c2 = col(), s = Math.min(devicePixelRatio, 2);
    for (let i = 0; i < 90; i++) { const a = (i / 45) * 6.283, v = (i < 45 ? R(4.5, 5.5) : R(2, 3)) * s; parts.push({ k: "f", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: i < 45 ? c : c2, life: R(55, 85), r: 2.6 * s }); }
  }
  function frame() {
    const W = innerWidth * Math.min(devicePixelRatio, 2), H = innerHeight * Math.min(devicePixelRatio, 2), s = Math.min(devicePixelRatio, 2);
    if (cv.width !== (W | 0) || cv.height !== (H | 0)) { cv.width = W; cv.height = H; }
    cx.clearRect(0, 0, W, H);
    // রাতের আকাশ, যাতে আতশবাজি স্পষ্ট দেখা যায় (রুটিনও দেখা যায়)
    if (mode === "greet" && cfg.fireworks) { cx.globalAlpha = 0.62; cx.fillStyle = "#070b2a"; cx.fillRect(0, 0, W, H); cx.globalAlpha = 1; }
    const t = now(), live = t < until;
    if (live && !document.hidden) {
      const party = mode === "greet";
      if (cfg.confetti && Math.random() < (party ? 0.5 : 0.12)) parts.push({ k: "c", x: R(0, W), y: -10, vx: R(-0.6, 0.6) * s, vy: R(1, 2.5) * s, c: col(), r: R(3, 6) * s, a: R(0, 6) });
      if (cfg.balloons && !party && parts.filter(p => p.k === "b").length < cfg.count && Math.random() < (party ? 0.08 : 0.02)) parts.push({ k: "b", x: R(0, W), y: H + 60 * s, vx: 0, vy: -R(1, 2) * s, c: col(), r: R(18, 28) * s, a: R(0, 6) });
      if (party && cfg.fireworks) {
        if (t > born + 800 && t > nextRocket) { parts.push({ k: "r", x: R(0.15, 0.85) * W, y: H, vx: 0, vy: -H / 55, c: "#ffd66b", top: R(0.08, 0.45) * H }); nextRocket = t + R(350, 800); }
        for (const x of [0.07, 0.93]) for (let i = 0; i < 3; i++) parts.push({ k: "f", x: x * W, y: H * 0.8, vx: R(-3, 3) * s, vy: R(-6, 1) * s, c: Math.random() < 0.5 ? "#ffd23f" : "#fff6c2", life: R(12, 28), r: 1.4 * s });
      }
    }
    const booms: [number, number][] = []; // filter শেষ হলে ফাটবে, নাহলে কণাগুলো হারিয়ে যায়
    parts = parts.filter(p => {
      p.x += p.vx; p.y += p.vy; cx.globalAlpha = 1; cx.fillStyle = cx.strokeStyle = p.c;
      if (p.k === "c") {
        p.a += 0.08; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.globalAlpha = 0.85; cx.fillRect(-p.r, -p.r / 2, p.r * 2 * Math.cos(p.a), p.r); cx.restore();
        return p.y < H + 20;
      }
      if (p.k === "b") {
        p.a += 0.03; p.x += Math.sin(p.a * 3) * 2 * s; p.r *= 0.998; cx.globalAlpha = cfg.op / 100;
        const im = pic(p.c); if (im.complete) cx.drawImage(im, p.x - p.r, p.y - p.r * 1.2, p.r * 2, p.r * 3.84);
        if (cfg.lights) for (let i = 1; i <= 3; i++) {
          cx.save(); cx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t / 300 + p.a * 3 + i)); cx.fillStyle = "#ffd84a"; cx.shadowColor = "#ffc400"; cx.shadowBlur = 10 * s;
          const u = i / 4; cx.beginPath(); cx.arc(p.x + 20 * s * Math.sin(p.a) * u * (1 - u), p.y + p.r * (1.3 + 1.8 * u), 2.2 * s, 0, 6.283); cx.fill(); cx.restore();
        }
        cx.fillStyle = "#fff8"; cx.beginPath(); cx.ellipse(p.x - p.r * 0.35, p.y - p.r * 0.45, p.r * 0.18, p.r * 0.3, 0.5, 0, 6.283); cx.fill();
        return p.y > -p.r * 4;
      }
      if (p.k === "r") {
        cx.fillRect(p.x - s, p.y, 2 * s, 18 * s);
        if (p.y > p.top) return true;
        booms.push([p.x, p.y]); return false;
      }
      p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.05 * s; cx.globalAlpha = Math.max(0, p.life / 60);
      cx.lineWidth = p.r; cx.lineCap = "round"; cx.beginPath(); cx.moveTo(p.x - p.vx * 3, p.y - p.vy * 3); cx.lineTo(p.x, p.y); cx.stroke();
      return --p.life > 0;
    });
    booms.forEach(([x, y]) => burst(x, y));
    raf = requestAnimationFrame(frame);
  }
  function tick() {
    if (!cfg) return;
    const t = now(), at = ms(cfg.at);
    if (!cfg.on || done === id() || (!test && (get(id()) || t < ms(cfg.from) || t > ms(cfg.to)))) return stop();
    const want = t < at ? "wait" : "greet";
    if (want === "wait" && !cfg.countdown) return stop();
    if (!root) build();
    const box = root!.querySelector<HTMLElement>(".pt-t")!;
    box.hidden = want !== "wait";
    if (want === "wait") {
      const s = Math.ceil((at - t) / 1000), d = (s / 86400) | 0;
      box.innerHTML = `${d ? bn(d) + " দিন বাকি" : "আর বাকি"}<b>${bn(((s / 3600) | 0) % 24)}:${bn(((s / 60) | 0) % 60)}:${bn(s % 60)}</b>`;
    }
    const sig = want + JSON.stringify(cfg);
    if (root!.dataset.sig !== sig) {
      root!.dataset.sig = sig; root!.querySelector(".pt-g")!.textContent = "";
      mode = want; born = t; left = false; until = want === "wait" ? at : t + cfg.dur * 1000;
      if (want === "greet" && !calm) greet();
      if (calm && want === "greet") { box.hidden = false; box.textContent = cfg.greet + " " + (cfg.sub || ""); }
      if (!raf && !calm) frame();
    }
    // সময় শেষ: উড়ে যাবে, তারপর আর দেখাবে না
    if (mode === "greet" && !left && t > until - 5000) { left = true; fly(); }
    if (mode === "greet" && t > until + 1000) { done = id(); if (cfg.once && !test) set(id(), "1"); stop(); }
  }
  async function load() {
    if (test) {
      try { cfg = JSON.parse(get("cr_party_preview")!); } catch {}
      cfg = { ...DEF, ...cfg, on: true };
      const d = new Date(Date.now() + 6 * 3600e3 + 70e3); cfg.at = d.toISOString().slice(0, 16); // প্রায় ১০-৭০ সেকেন্ডের কাউন্টডাউন
      offset = ms(cfg.at) - 10000 - Date.now();
      return;
    }
    try {
      const r = await fetch("/api/party", { cache: "no-store" });
      if (!r.ok) throw 0;
      const j = await r.json();
      offset = j.now - Date.now();
      cfg = { ...DEF, ...j.cfg }; set("cr_party", JSON.stringify(cfg));
    } catch {
      try { cfg = { ...DEF, ...JSON.parse(get("cr_party")!) }; } catch { cfg = DEF; }
    }
  }
  load().then(() => { tick(); setInterval(tick, 1000); if (!test) setInterval(load, 120000); });
})();
