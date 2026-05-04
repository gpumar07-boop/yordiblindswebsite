# Yordi Blinds USA Corp – Website

A React + Vite starter project for the Yordi Blinds USA Corp business website.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env
# Then edit .env with your real values

# 3. Start the dev server
npm run dev
```

## Project Structure

```
yordi-blinds/
├── public/
│   ├── images/       → Static images (logos, product photos, etc.)
│   ├── icons/        → Favicon and icon files
│   └── videos/       → Background or promo videos
├── src/
│   ├── assets/       → Imported assets (SVGs, fonts used in JS/CSS)
│   ├── components/   → Reusable UI components
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── Button/
│   │   └── WhatsAppButton/
│   ├── sections/     → Full-page sections used in Home and other pages
│   │   ├── Hero/
│   │   ├── Services/
│   │   ├── Gallery/
│   │   ├── Reviews/
│   │   ├── EstimateForm/
│   │   └── CTA/
│   ├── pages/        → Page-level components (one per route)
│   │   ├── Home/
│   │   ├── About/
│   │   ├── Services/
│   │   ├── Gallery/
│   │   └── Contact/
│   ├── layouts/      → Shared layout wrappers (e.g. MainLayout)
│   ├── data/         → Static data files (services list, reviews, etc.)
│   ├── hooks/        → Custom React hooks
│   ├── utils/        → Helper functions
│   └── styles/       → Global CSS / CSS variables
├── .env.example      → Environment variable template
├── index.html
└── vite.config.js
```

## Build & Deploy

```bash
npm run build    # Outputs to /dist
npm run preview  # Preview the production build locally
```

## TODO Checklist

- [ ] Add logo to `public/images/`
- [ ] Add favicon to `public/icons/`
- [ ] Fill in `.env` values
- [ ] Build out Navbar with real links
- [ ] Build Hero section with headline + CTA
- [ ] Add services data to `src/data/services.js`
- [ ] Build Services section
- [ ] Add gallery photos to `public/images/gallery/`
- [ ] Build Gallery section
- [ ] Add customer reviews to `src/data/reviews.js`
- [ ] Build Reviews section
- [ ] Connect EstimateForm to EmailJS or backend
- [ ] Set up React Router for multi-page navigation
- [ ] Add About, Services, Gallery, Contact pages
- [ ] Polish styles and mobile responsiveness
