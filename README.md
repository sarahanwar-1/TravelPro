# TravelPro — luxury travel website

A fully responsive **HTML + CSS + JavaScript** travel agency concept with an ocean-inspired visual theme. No framework, npm or build step is required.

## Folder structure

```text
travelpro-luxury/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── ocean-hero.svg
    ├── coast.svg
    ├── tropical.svg
    ├── mountain.svg
    └── temple.svg
```

## Preview locally

1. Extract `travelpro-luxury.zip`.
2. Open `travelpro-luxury` in VS Code.
3. Double-click `index.html` or right-click → **Open with Live Server** if you use the Live Server extension.
4. The site works without installation or a web server. The scenic photographs are fetched from Unsplash when you're online; the included SVG artwork provides offline fallback.

## Built-in interactions

| Feature | What works |
| --- | --- |
| Responsive navigation | Mobile menu, anchor scrolling, Escape to close |
| Destination finder | Search by name, country or description; filter by Islands, Culture or Nature |
| Destination and package cards | Click to preselect the destination in the trip inquiry form |
| Reviews | Previous/next carousel with three clearly marked *sample* reviews |
| Travel inquiry | Required-field validation, future departure date, reviewable summary, Copy details button and prepared `mailto:` email draft |
| Travel assistant | Floating chat window with rule-based answers to common questions and quick prompts |
| Accessibility | Labels, keyboard controls, focus indicators, responsive layouts, reduced-motion support |

## Important: booking and AI are demos

**Booking:** This is a front-end *travel inquiry* workflow, not a live reservation or payment system. Sending the inquiry still requires the visitor to send the email in their email application. Nothing is sent automatically or stored on a server; dates and prices are illustrative.

Before sharing this with real customers, set your monitored agency inbox near the top of `script.js`:

```javascript
const AGENCY_EMAIL = 'hello@travelpro.example';
```

Replace `hello@travelpro.example` with your actual address. If you need real-time availability, payment processing, reservation confirmation, or customer records, connect a hosted booking provider or create a secure backend. Never place secret API keys in frontend JavaScript.

**Chat assistant:** The current assistant replies to keywords using local JavaScript; it is *not* powered by an AI model. To offer a real AI chatbot, replace the demo widget with a supported provider's approved embedding snippet, or build a secure server-based AI integration. Do not put provider API secrets into `script.js`.

**Reviews:** All three reviews are labeled sample testimonials and must be replaced with genuine verified customer reviews before marketing a real travel agency.

**Prices:** Destinations, prices, durations and availability are illustrative, not bookable travel offers. Update and verify these before going live.

## Where to change things

- **Agency name, headings, sections, and contact copy** → `index.html`
- **Colors, spacing, fonts, responsive design** → `style.css` → `:root` and media queries
- **Destinations and packages** → `script.js` → `destinations` and `packages` arrays
- **Booking email** → `script.js` → `AGENCY_EMAIL`
- **Chatbot answers** → `script.js` → `getChatResponse()`
- **Reviews** → `script.js` → `sampleReviews`
- **Photography** → change `photo` IDs in `script.js` or background URL in `style.css`. Hero photo and cards use remote Unsplash images, with offline SVG backgrounds in `assets/`.

## Publish on GitHub Pages

If you're creating a new repository named `TravelPro`:

```bash
git init
git add .
git commit -m "Build TravelPro luxury travel website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/TravelPro.git
git push -u origin main
```

Then open your GitHub repository → **Settings → Pages** → select **Deploy from a branch**, **main**, **/(root)**, and Save.

Your site URL will be `https://YOUR-USERNAME.github.io/TravelPro/`.

If the repository already exists, copy the files into its Git-connected folder (the one containing `.git`) and run `git add .`, `git commit`, and `git push origin main`. Do not run `npm install` or `npm run deploy` for this plain HTML project.

## Browser testing

The HTML/CSS/JS was checked in Chromium for desktop (1440px), MacBook (1728px), tablet (768px), phone (390px), and small phone (320px), with no horizontal overflow. Search/filtering, review switching, opening and messaging the demo chatbot, and booking inquiry summary generation were exercised in a local browser. Browser previews used included offline SVG artwork because this environment cannot load external photo services.
