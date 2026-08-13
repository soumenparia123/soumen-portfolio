 # Soumen Paria | Full-Stack Web Developer

Welcome to my digital space! I am a full-stack developer specializing in building premium, dark-themed, and cinematic  web experiences using **React, Vite, Tailwind CSS, and React Three Fiber**.


---

## 1. Before you do anything

Search-and-replace these placeholders with your real information:

| File | What to replace |
|---|---|
| `client/src/data/site.js` | GitHub, LinkedIn, email, resume path |
| `client/src/data/projects.js` | GitHub repo links, live demo links, project screenshots |
| `client/src/data/experience.js` | Real Eduskill internship details, stats numbers |
| `client/public/resume/` | Drop your real `Soumen-Paria-Resume.pdf` here |
| `client/public/projects/` | Drop real project screenshots here (filenames referenced in `projects.js`) |
| `client/public/og-image.jpg` | Add a real Open Graph preview image (1200×630) |

Nothing fake has been pre-filled — GitHub/demo URLs are placeholders and the
Eduskill experience entry, GitHub repo count, and years-learning stat are
all marked `REPLACE_ME` for you to fill in accurately.

---

## 2. Project structure

```
soumen-portfolio/
  client/               React + Vite frontend
    src/
      components/        Reusable UI (navbar, cursor, cards, footer...)
      sections/           Page sections (Hero, About, Skills, Projects...)
      three/              React Three Fiber hero scene
      animations/         Reveal + magnetic-button animation helpers
      hooks/              useIsTouchDevice, useReducedMotion, useActiveSection
      data/               Editable content: skills.js, projects.js, experience.js, site.js
      App.jsx
      main.jsx
      index.css
    public/
      resume/             Put your resume PDF here
      projects/           Put project screenshots here
  server/                Express + MySQL backend (contact form API)
    config/               db.js (MySQL pool), schema.sql
    controllers/          contactController.js
    models/                contactModel.js
    routes/                contactRoutes.js
    middleware/            errorHandler.js, rateLimiter.js
    server.js
    .env.example
```

---

## 3. Install

Requires **Node.js 18+** and a running **MySQL** server (local or hosted).

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

---

## 4. Environment setup

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```
PORT=5000
CLIENT_ORIGIN=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_real_password
DB_NAME=soumen_portfolio
```

`server/.env` is git-ignored — never commit it.

---

## 5. MySQL setup

Create the database and table:

```bash
mysql -u root -p < server/config/schema.sql
```

This creates the `soumen_portfolio` database and a `contact_messages` table
(`id, name, email, subject, message, created_at`).

---

## 6. Development

Run both servers in separate terminals:

```bash
# Terminal 1 — backend (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — frontend (http://localhost:5173)
cd client
npm run dev
```

Vite is already configured to proxy `/api/*` requests to `http://localhost:5000`,
so the contact form works out of the box in development.

---

## 7. Production build

```bash
cd client
npm run build      # outputs client/dist
npm run preview    # optional local preview of the production build
```

```bash
cd server
npm start           # runs the API with NODE_ENV=production and your real .env
```

---

## 8. Deployment

**Frontend (`client/dist`)** — deploy as a static site to Vercel, Netlify, or
similar. Set the build command to `npm run build` and the output directory
to `dist`.

**Backend (`server/`)** — deploy to any Node host (Render, Railway, a VPS,
etc.). Set the same environment variables from `.env.example` in your
host's dashboard, and point `CLIENT_ORIGIN` at your deployed frontend URL.

**Database** — use a managed MySQL instance (PlanetScale, Railway, RDS,
etc.) and update `DB_HOST` / credentials accordingly. Re-run `schema.sql`
against the production database once.

**Connecting the two in production** — either:
- Reverse-proxy `/api` on your frontend host to the backend, or
- Set the frontend to call the backend's full URL directly (update the
  `fetch("/api/contact")` call in `client/src/sections/Contact.jsx` to your
  deployed API origin, or add an environment-based base URL).

---

## 9. Notes on what's real vs. placeholder

- No fake GitHub/LinkedIn/demo URLs, achievements, or company names were
  invented anywhere in this codebase — every such field is either your
  real, stated information or a clearly marked `REPLACE_ME` placeholder.
- Developer stats (`client/src/data/experience.js`) are configurable
  numbers you should keep accurate — update them as your project count,
  repo count, etc. actually change.
