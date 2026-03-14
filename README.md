# Portfolio

A minimal, modern personal portfolio built with React + Vite + Tailwind CSS v4.

## Stack

- **React 18** — UI
- **Vite 5** — dev server & build tool
- **Tailwind CSS v4** — styling (via `@tailwindcss/vite` plugin)
- **Inter** — font (Google Fonts)

## Project Structure

```
src/
├── App.jsx                  # Root — manages splash + main layout
├── main.jsx                 # React entry point
├── index.css                # Tailwind import + global styles / animations
└── components/
    ├── SplashScreen.jsx     # Animated intro screen (fades out after ~2s)
    ├── Navbar.jsx           # Fixed top nav with smooth-scroll links
    ├── Hero.jsx             # Landing section — name, tagline, CTA buttons
    ├── Experience.jsx       # Internships / work history
    ├── Projects.jsx         # Project cards with links
    ├── Skills.jsx           # Skills grouped by category
    └── Contact.jsx          # Email CTA + social links
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview production build
npm run preview
```

## Customising Content

All content is plain data at the top of each component file — no CMS or config file needed.

| What to change | File |
|---|---|
| Name, tagline, bio, links | `src/components/Hero.jsx` |
| Internships / jobs | `src/components/Experience.jsx` |
| Projects | `src/components/Projects.jsx` |
| Skills | `src/components/Skills.jsx` |
| Email + social links | `src/components/Contact.jsx` |
| Navbar logo initials | `src/components/Navbar.jsx` |
| Page title | `index.html` |

## Splash Screen

On load, an animated splash screen displays "Hello" in 12 languages with a pulse/blur animation. After **~1.7s** it fades out while the main content simultaneously blurs in from `blur(20px)` to clear over **0.9s**.

To adjust timing, edit the `setTimeout` values in `src/components/SplashScreen.jsx`:

```js
const t1 = setTimeout(() => { ... }, 1700)  // when fade-out starts
const t2 = setTimeout(() => { ... }, 2400)  // when splash unmounts
```

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo
3. Framework will be auto-detected as **Vite**
4. Click **Deploy** — you'll get a live public URL
