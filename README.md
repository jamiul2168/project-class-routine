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
