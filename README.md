# Class Routine

- `site/`   -> Cloudflare Pages (build command: khali, output directory: `site`)

PRIVATE_templates (ID card template) .gitignore e ache, kokhono commit korben na.
Site update korle `site/sw.js` er VERSION number baran.
index.html ekhon 3 file: `site/index.html`, `site/css/style.css`, `site/js/boot.js`, `site/js/app.js`.

## Exam routine (new)
- Admin > "Exam routine": add exams (group, subject, name, date, start/end time, room, note). Publish like any other section.
- Students: View Routine > "পরীক্ষার রুটিন" tab. A banner shows on a day that has an exam.
- "পুরো রুটিন + পরীক্ষার রুটিন (PDF)" downloads the Main Routine picture (or the generated weekly routine if no Main Routine image is set) + the exam routine in one PDF.
- Worker needs the small update in WORKER_UPDATE.txt.

## Subject important notice (new)
- Admin > Subject notices > "Add subject notice" (its own page, separate from Notices): pick the subject, tap the groups (none = all groups), optionally a from/until date and a short card text, then the notice title/text/file that opens when a student taps the card.
- Students: that subject's class card is highlighted in red with the notice text (daily + weekly view). Tapping it opens the full notice.
- The highlight and notice text also appear in the saved/shared picture (daily and weekly).
- Uses 5 extra fields on notices: code, hg, hlFrom, hlTo, hlTxt. No new section is needed: subject notices are the same `notices` rows that have a subject (code); the Notices page lists the others. No Worker change. Subject notices are not shown in the students' main Notices list/count/search; they appear only on the highlighted class card (tap opens the full notice). Bump `sw.js` VERSION when deploying (app.js changed). (If your Worker removes unknown fields from notices, allow these 5.)

## Exam routine: group dropdown + image download from admin (new)
- Admin > "Exam routine": a new **Group** dropdown at the top: All groups, **A1 & B1**, **A2 & B2**, A1, B1, A2, B2. It filters the list below and chooses what goes in the image.
- **Download image** button (next to the dropdown) saves the exam routine as a PNG for the selected group. "A1 & B1" or "A2 & B2" puts both groups together in one image (exams for all groups are included too; each card shows its group). Choose the image language (বাংলা / English).
- Only `site/admin.html` changed. No Worker change, no `sw.js` bump needed.
- The admin exam picture now uses the SAME design as the student site (header card, group box, subject icon, glow, "N days left" badge, gradient frame). The exam date is bigger in both the student card (css/style.css) and the picture. Student side changed: `site/css/style.css` + `site/sw.js` (VERSION cr-v41).

## Exam routine: multi-group + date box (new)
- Admin > Exam routine > Add/Edit: **Groups** are now tap-chips (A1, B1, A2, B2). Pick any mix at once, or "All groups". Saved as e.g. `A1,B1,A2,B2` (Worker: see WORKER_UPDATE.txt, slice 4 -> 40).
- Image: the Group box on the header now grows to fit "A1 & B1" / "A2 & B2" (text no longer overflows).
- Every exam card (student site + both pictures) has a separate big date box at the far left: day number on top, month name below.
- Changed: `site/admin.html`, `site/js/app.js`, `site/css/style.css`, `site/sw.js` (VERSION cr-v42), WORKER_UPDATE.txt.


## Class roll (optional) + name greeting (new)
- First visit: a small dialog asks for the class roll (+ group). The student can skip ("এখন না") and it asks again on every refresh until a roll is saved (chat-style helper that types its lines, live "ওহ, আপনিই তো Rahim!" reaction, confetti welcome).
- With a roll saved, the site uses the student's first name: welcome banner + "Welcome back" popup (with a check-in line), a line at the top of the routine / notices / homework popups, search placeholder, feedback form (roll + group auto-filled), student list ("আপনি" badge).
- **Coming soon** section, 3rd button: "Remove Roll" (clears the saved roll, i.e. the cache) / "Add Roll" (to add it later).
- Stored only in the browser: localStorage `cr_me` (+ `cr_me_skip`). Name is looked up from the student list each time.
- New file `site/js/user.js` (loaded after app.js), small additions in `css/style.css`, `index.html`; `sw.js` VERSION cr-v59 and caches user.js. No Worker change.
- The roll sheet opens ~1s after load, does NOT lock the page (no dim, no body lock). app.js `autoPop` (Install popup) waits while `window.__meAsking` is true. Latin names are shown as "Rahim" (first letter capital). sw.js VERSION cr-v59 (app.js changed too).
- Roll example is `2685xxx` (roll dialog + feedback form). If the typed roll is not in the chosen group but matches exactly one student, the group chip switches to that student's group by itself. sw.js VERSION cr-v59.

## Weekly/daily/exam picture: download + share fix (new)
- Problem: the weekly picture was drawn on a very big canvas (up to ~36M px on Android), which weak phones/browsers tear, blank out or recompress badly (looked broken, worse when zoomed).
- Fix: new `crScale(W,H)` in `site/js/app.js` keeps the canvas at <= 16M px and each side <= 8192px (same for daily + exam pictures). `sw.js` VERSION cr-v61.
- cr-v63: the bigger-canvas idea (cr-v62) made pictures worse, so it was reverted. Canvas stays <= 16M px, max scale 2x.

## Funny greetings when a name is added (new)
- After a student adds their roll (name), the site now says lots of funny Bangla lines: live reaction in the roll dialog (random funny line per student, funny "not found" lines), the win screen after saving (funny intro + a joke), the banner check-in line, the Welcome back popup, the routine / notices / homework popup lines, and the "Remove Roll" goodbye toast.
- Funny lines live in the pools `FUN`, `HIT`, `MISS`, `WIN`, `DROP`, `BYE` near the top of `site/js/user.js` (use `{n}` for the first name). Add more lines there anytime.
- Only `site/js/user.js` changed (+ `sw.js` VERSION cr-v64). No Worker change.
- Reading time: after a name is saved, the welcome popup no longer closes by itself. It stays until the student taps "ঠিক আছে, পড়ে ফেলেছি 👍" (or X / outside / Esc). sw.js VERSION is NOT bumped for this (kept at cr-v63). Toasts (e.g. after Remove Roll) now stay longer, scaled to the text length (3.5s up to 10s).

## Cleanup (v80)
- Removed the old duplicate copies at the project root (`index.html`, `admin.html`, `sw.js`, `css/`, `js/`). Only `site/` is deployed (see `wrangler.jsonc`), so edit files inside `site/` only.
- Removed unused files: `site/tile.png`, `site/IdSerif_700.woff2`, `WORKER_UPDATE.txt` (the exam changes are already in the Worker), `worker-with-phones.js`.
- `worker.js` is the one full Worker file (includes /api/rolls, /api/rolllog, /api/phones, /api/phones/all, /api/phones/del). Paste it into the Cloudflare Worker.
- Admin > Student list: admin can remove a number a student added (Remove button; needs `/api/phones/del`). The contact box on the site accepts digits only.


## Student photo upload + photo-load fix (v89)
- Memories page: **"আপনার ছবি যোগ করুন"** button (student picks photo, group, roll, optional title/caption). Photo is shrunk on the phone and sent to `/api/mem/submit`; it waits for admin approval (`/api/memsub`, `/api/memsub/act`). NOTE: admin.html has no screen for these yet.
- GPA calculator: result box is now compact; warnings sit below it.
- Photos that fail to load are retried once with CORS (no cache). If it still fails, the tile shows the real reason, e.g. `ছবি লোড হয়নি (404)`.
- `sw.js` (cr-v89): /api/file/ answers are fetched with CORS and only 200 answers are cached (an <img> request is opaque, so a failed answer used to be cached forever).
- `worker.js`: R2 `get` only gets `range` when the request has a Range header; file responses send `Cross-Origin-Resource-Policy: cross-origin`. Paste worker.js into the Cloudflare Worker and deploy.

## Photo upload redesign (v91)
- Upload form uses the feedback-form look (group chips, roll box, live name check `✓ Name`, Send button in the footer). Roll -> name comes from the student list; group switches by itself if the roll belongs to one student only.
- Success popup with animated tick + confetti. Empty sub-title pill under popup titles is hidden.
- The student's roll and group are saved with the approved photo (`roll`, `grp` in memories; worker.js `/api/memsub/act`) and shown on the tile and in the viewer. The name is NOT shown. boot.js maps them (`r`, `gp`). Deploy worker.js for this.
