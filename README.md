# 🌿 MoodMap — Mental Health Mood Tracker

A high-fidelity, clean web app for tracking mental health and mood, built with HTML, CSS, Bootstrap & JavaScript.

---

## 📁 Folder Structure

```
moodmap/
├── index.html              ← Main entry point (open this in a browser)
├── css/
│   ├── variables.css       ← CSS custom properties, colors, global styles
│   ├── components.css      ← Reusable UI: buttons, cards, forms, sidebar, nav
│   └── pages.css           ← Page-specific styles for all views
├── js/
│   ├── core.js             ← App state, auth, router, storage helpers, utilities
│   └── pages.js            ← All page renderers (Dashboard, Vent Wall, Journal, etc.)
└── README.md
```

---

## 🎨 Color Palette

Derived from the two green palettes provided:

| Token | Hex | Use |
|---|---|---|
| `--sage-50` | `#E7F5DC` | Light backgrounds, cards |
| `--sage-200` | `#B6C99B` | Borders, subtle accents |
| `--forest-600` | `#235347` | Primary buttons, active nav |
| `--forest-800` | `#0B2B26` | Sidebar, headings |
| `--forest-50` | `#DAF1DE` | Text on dark backgrounds |

---

## ✨ Features

| Feature | Status |
|---|---|
| Login & Register (with validation) | ✅ |
| User Profile (edit name, bio, avatar) | ✅ |
| Anonymous / Public toggle | ✅ |
| Vent It Out Wall (24h expiry, hearts, comments) | ✅ |
| Vent Archive (saved to profile after 24h) | ✅ |
| Journal (create, edit, delete, mood tag) | ✅ |
| Follow / Follower system (separate page) | ✅ |
| Community / Clubs (create, join, post) | ✅ |
| Daily Mood Check-In (4 moods + message) | ✅ |
| Quick Stress Assessment (7 questions + meter) | ✅ |
| Activity Timer (stretch, walk, breathe, relax) | ✅ |
| Self Assessment (GAD-7 + PHQ-9 combined) | ✅ |
| Mild/Moderate: Self-care tips | ✅ |
| Severe: Hotlines (SPMC, In Touch, Hopeline) | ✅ |
| Weekly & Monthly Reports (bar charts) | ✅ |
| Mood Streak tracker | ✅ |
| Fully responsive (mobile-friendly) | ✅ |

---

## 🚀 How to Run

1. **Unzip** the folder
2. **Open `index.html`** in any modern browser (Chrome, Firefox, Edge, Safari)
3. No server required — it's fully client-side

> ⚠️ Uses `localStorage` for data persistence. Data stays per browser/device.

---

## 📞 Crisis Hotlines (Built-in)

When a user's self-assessment result is **SEVERE**, the app displays:

- 🏥 **SPMC IPBM** – Davao Mental Health Hospital: `0962-954-3135`
- 💙 **In Touch: Crisis Line**: `0919-056-0709`
- 💚 **Hopeline Philippines**: `0917-558-4673`

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, animations
- **Bootstrap 5.3** — grid utilities, responsive helpers
- **Bootstrap Icons** — icon set
- **Chart.js 4** — mood & stress bar/line charts
- **Vanilla JavaScript** — SPA routing, state management, localStorage

---

*Built with care for mental wellness. 🌿*
