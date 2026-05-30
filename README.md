# The Atlas Project — Comparative Government Website

An interactive AP Comparative Government website built with **Next.js**. The
homepage is a spinnable 3D globe; clicking a country marker opens a full page
covering its political system, culture, public policy, data analysis, an
argument essay, and a reflection. A synthesis page compares all six countries.

Countries: China · Iran · Mexico · Nigeria · Russia · United Kingdom.

---

## Tech

- **Next.js 14** (App Router)
- **three.js** for the 3D globe
- **Chart.js** for the data-analysis charts
- No backend, no database, **no environment variables required**.

---

## Run it locally (optional)

You only need this if you want to preview on your own machine. You can also
skip straight to deployment below.

```bash
npm install
npm run dev
```

Then open http://localhost:3000

---

## Deploy free on Vercel (GitHub workflow)

This puts the site online at a free `https://<your-project>.vercel.app` link.

### 1. Put the code on GitHub

1. Create a new repository at https://github.com/new (e.g. `atlas-project`).
   Leave it empty (no README/.gitignore — this project already has them).
2. In a terminal, from inside this project folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Atlas comparative government site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/atlas-project.git
   git push -u origin main
   ```

### 2. Import into Vercel

1. Go to https://vercel.com and sign in **with your GitHub account** (this lets
   Vercel see your repos).
2. Click **Add New… → Project**.
3. Find `atlas-project` in the list and click **Import**.
4. Vercel auto-detects Next.js. **Leave all build settings at their defaults**
   (Framework: Next.js, Build Command: `next build`, Output: `.next`).
5. Click **Deploy**.

After ~1–2 minutes you'll get a live URL like
`https://atlas-project-xxxx.vercel.app`. Share that with your students.

### 3. Updating the site later

Any time you push to the `main` branch on GitHub, Vercel automatically
rebuilds and redeploys. No manual step.

```bash
git add .
git commit -m "Update content"
git push
```

---

## Environment variables

**None are needed today.** See `.env.example` for the pattern to follow if you
later add a feature that requires a secret. In Vercel, env vars live under
**Project → Settings → Environment Variables**.

---

## Customizing for your class

All content lives in **`app/page.js`** inside a `COUNTRIES` data object near the
top of the `useEffect`. To adapt the example:

- **Student names / class period:** edit the team line in the JSX at the bottom
  of `app/page.js` (search for `[Student Name]` and `[Class Period]`).
- **Data:** every statistic is intentionally labeled **ILLUSTRATIVE**. Students
  should replace these with verified, cited figures from sources such as the
  World Bank, UNDP (HDI), Freedom House, Transparency International (CPI), and
  V-Dem.
- **Colors / fonts:** defined as CSS variables at the top of `app/globals.css`.

---

## Project structure

```
atlas-project/
├── app/
│   ├── layout.js      # fonts + page metadata
│   ├── page.js        # the whole interactive site (data + globe + charts)
│   └── globals.css    # all styling
├── package.json
├── next.config.mjs
├── .env.example
└── .gitignore
```
