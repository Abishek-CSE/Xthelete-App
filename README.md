# Xthlete — Redesigned Sports Platform (React + Vite + Tailwind CSS)

A modern, responsive redesign of [xthlete.in](https://xthlete.in/) built with **React 18**, **Vite 6**, **React Router 6**, **Tailwind CSS 3**, and **Lucide Icons**.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Folder Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.js
├── tailwind.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── AppContext.jsx         # Auth modal, toast notifications & registrations state
    ├── hooks/
    │   ├── useReveal.js
    │   └── useScrollPosition.js
    ├── utils/
    │   └── formatters.js          # INR formatting, dates, slot percentages
    ├── data/
    │   ├── sports.js              # 12 sports, stats, partner academies & moments
    │   ├── tournaments.js         # Verified tournaments catalog & filter lists
    │   ├── rankings.js            # Athlete leaderboards & profiles
    │   ├── news.js                # Sports Desk articles
    │   └── testimonials.js        # Wall of Love & FAQ items
    ├── components/
    │   ├── layout/                # Navbar, MobileMenu, Footer, FloatingWidgets, AuthModal
    │   ├── ui/                    # Button, Badge, Container, SectionHeading, Modal, Toast, SafeImage
    │   ├── shared/                # BrandLogo, ScrollToTop
    │   ├── home/                  # Hero, Marquee, Sports, Featured, Pillars, Ecosystem, Rankings, Moments, Testimonials, FAQ
    │   ├── tournaments/           # TournamentCard, RegistrationModal
    │   └── rankings/              # AthleteProfileModal
    └── pages/
        ├── HomePage.jsx
        ├── TournamentsPage.jsx    # /tournaments (defaults to All Sports)
        ├── RankingsPage.jsx       # /rankings & /xthletes
        ├── OrganizersPage.jsx     # /organizers (Host + Brand Sponsorships, no login wall)
        ├── NewsPage.jsx           # /news (Sports Desk)
        ├── ScoreCardPage.jsx      # /scorecard (Live Badminton, Table Tennis & Tennis scorer)
        ├── AboutPage.jsx          # /about & /founders
        ├── ContactPage.jsx        # /contact (Direct channels + inquiry form)
        └── NotFoundPage.jsx
```

## Key UX & Design Improvements Over the Live Site

- **Cohesive Visual System:** Unified Obsidian (`#090B0E`), Electric Volt (`#C6F135`), and Ember (`#FF6B2C`) palette replacing inconsistent multi-page colors.
- **Zero Empty Core Pages:** Tournaments defaults to **All Sports**, Rankings displays full interactive leaderboards with athlete profile modals, and Sports Desk ships populated articles.
- **Clean Data Hygiene:** Proper `₹` INR prize-pool formatting, accurate sport categorization, clean category labels (no `Tba`/`Tbh`), and clear status badges (`Live`, `Open`, `Closing Soon`, `Completed`).
- **Fixed Contact & Social Links:** Direct email (`xthlete.in@gmail.com`), phone/WhatsApp (`+91 91503 97122` with country code `91`), and Vellore location right on `/contact` and in the footer.
- **No Blocking Login Wall:** Brand sponsorships and tournament hosting inquiries are immediately accessible on `/organizers`.
- **Unclipped Floating Widgets:** Properly inset WhatsApp button and Live Events pill across phone, tablet, and desktop viewports.
- **Interactive Score Card:** Built-in court-side scoreboard for Badminton, Table Tennis, and Tennis with undo, sets, and match-winner detection.
