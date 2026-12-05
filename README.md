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
- Sharper picture (cr-v62): `crScale` is now async and picks the canvas size by device (iOS / weak Android 16M px, Android with 4GB+ RAM 24M, 6GB+ 30M, desktop 36M) and tests the canvas before using it; falls back to 16M if the test fails. Max scale 3x.
