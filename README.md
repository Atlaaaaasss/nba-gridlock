# NBA Gridlock

A fast, replayable NBA trivia game built on one idea: connect knowledge across constraints.

## Project Structure

```
nba-gridlock/
├── src/
│   ├── data/
│   │   └── grids.js          ← ADD YOUR GRIDS HERE
│   ├── components/
│   │   ├── HomeScreen.jsx
│   │   ├── GameScreen.jsx
│   │   └── ResultsScreen.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── favicon.svg
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Adding Grids

Edit `src/data/grids.js`. Each grid needs:
- `id` — unique number
- `title` — display name
- `rows` — array of 3 team/category names
- `columns` — array of 3 condition names
- `cells` — object with keys `"0-0"` through `"2-2"` (row-col)

Each cell has `validAnswers`: an array of `{ name, rarityScore }`.

**rarityScore guide:**
- 1–20: Stars (LeBron, Kobe, MJ level)
- 21–50: Well-known role players / secondary stars
- 51–70: Deep cuts most fans know
- 71–90: Obscure correct answers
- 91–100: Almost nobody knows this

## Deploying to Vercel (Free)

### Step 1: Push to GitHub
1. Go to github.com → New repository → name it `nba-gridlock`
2. Run these commands in the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/nba-gridlock.git
   git push -u origin main
   ```

### Step 2: Deploy on Vercel
1. Go to vercel.com → Sign up with GitHub (free)
2. Click "Add New Project"
3. Import your `nba-gridlock` repository
4. Vercel auto-detects Vite — click **Deploy**
5. Done. You get a free URL like `nba-gridlock.vercel.app`

### Step 3: Custom Domain (Optional, ~$12/year)
- Buy a domain on Namecheap or Cloudflare
- In Vercel → Project Settings → Domains → Add your domain
- Follow the DNS instructions (takes ~10 minutes)

### Updating the site
Every time you push to GitHub, Vercel auto-deploys:
```bash
git add .
git commit -m "Add new grids"
git push
```

## Total Cost
- Hosting: **$0/month** (Vercel free tier)
- Domain (optional): **~$10–12/year**
