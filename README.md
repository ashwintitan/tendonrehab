# AshwinNoMoreHurt — Knee Rehab Tracker

Single-page, mobile-first rehab checklist app for patellar tendonitis.  
Stores progress locally in the browser (localStorage). Light, single-column layout.

## What's included
- `index.html` — app UI
- `styles.css` — minimal styles
- `app.js` — app logic, localStorage, shift-day feature
- `img/` — three SVG placeholder silhouettes
- `README.md` — this file

## How the app handles "shift"
When you shift a day, the app rotates the workouts from that day forward within the week. Progress checkboxes move with the exercises so completion state follows the exercise after the shift.

---

## Simple steps to deploy on GitHub Pages (beginner-friendly)

1. Create a GitHub account at https://github.com if you don't have one.
2. Open GitHub and click **New repository**.
   - Name it `ashwin-no-more-hurt` (or whatever you like).
   - Public repository is fine for GitHub Pages.
   - Check "Add a README" (optional).
3. On your computer, unzip `AshwinNoMoreHurt.zip` and open a terminal in that folder.
   - If you don't have Git installed, install it from https://git-scm.com.
4. Run these commands (replace `<your-repo-url>` with the repo URL shown on GitHub):
```bash
git init
git add .
git commit -m "Initial commit — AshwinNoMoreHurt"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
5. Enable GitHub Pages:
   - Go to your repository on github.com → **Settings** → **Pages** (left sidebar).
   - Under "Source", select the branch `main` and folder `/ (root)`, then click **Save**.
   - GitHub will publish your site at `https://<your-username>.github.io/<repo-name>/` (wait a minute).
6. Visit the published URL and your app should load.

---

## Clinical sources (summary)
The app includes brief clinical notes. Key evidence-based points:
1. Eccentric and isometric exercises plus progressive loading are commonly recommended for patellar tendinopathy. (Mayo Clinic, PubMed, NHS).  
2. Strengthening quadriceps and hip abductors reduces load on the patellar tendon. (NHS, Cleveland Clinic).  
3. Start gently — expect some soreness but stop if severe pain occurs and get professional advice. (Mayo Clinic, NHS).  
4. Stretching and graded strengthening form part of routine rehab plans. (Cleveland Clinic, NHS).  
5. Heavy, slow resistance exercise and progressive dosing are used to build tendon capacity over time. (BMJ blog summarizing research).  

Please consult a physiotherapist or physician to personalise load, frequency, and progression.

## License
This project is provided as-is for personal use.

