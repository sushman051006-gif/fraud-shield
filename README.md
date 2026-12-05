# Fraud Shield: Approach Scanner

> **"Spot it. Stop it. Before it costs anything."**

Built for **PromptWars x Quad Bengaluru** (Hack2Skill, Google for Developers, Quad AI) — Challenge: **Fraud Shield — Fighting AI-Powered Scams** (Selected Stage: **The Approach**).

---

## 1. Project Overview

**Fraud Shield: Approach Scanner** is a mobile-first, privacy-first cybersecurity web application built with **React + Vite**. It helps Indian users evaluate suspicious calls, SMS messages, WhatsApp forwards, video calls, emails, and websites before scammers manipulate them into sharing OTPs or transferring money.

It answers one fundamental question calmly and clearly:
**"Who is contacting me, and can I trust them?"**

---

## 2. Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── EmergencyActions.jsx
│   │   ├── Footer.jsx
│   │   ├── GuidedScanner.jsx
│   │   ├── Hero.jsx
│   │   ├── MessageHighlighter.jsx
│   │   ├── MessageScanner.jsx
│   │   ├── Navbar.jsx
│   │   ├── ResultsDashboard.jsx
│   │   ├── RiskGauge.jsx
│   │   ├── SafetyRecommendations.jsx
│   │   ├── ScamAwareness.jsx
│   │   ├── ScamTicker.jsx
│   │   └── ShieldAnimation.jsx
│   ├── data/
│   │   ├── officialDomains.js
│   │   └── scamExamples.js
│   ├── engine/
│   │   ├── emailAnalyzer.js
│   │   ├── entityExtractor.js
│   │   ├── phoneAnalyzer.js
│   │   ├── riskCalculator.js
│   │   ├── scamDetector.js
│   │   ├── smsAnalyzer.js
│   │   ├── textAnalyzer.js
│   │   └── urlAnalyzer.js
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   └── responsive.css
│   ├── utils/
│   │   ├── reportGenerator.js
│   │   ├── speechService.js
│   │   └── whatsappService.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── standalone.html          # Zero-build single-file fallback for offline demos
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

## 3. Features Implemented

- **Smart Message Scanner**: Paste any SMS, WhatsApp forward, email, call transcript, or link with clipboard paste, character counter, input validation, and 6 one-tap demo examples.
- **Guided Contact Checker**: 3-step wizard supporting all 6 channels (`Phone Call`, `SMS`, `WhatsApp`, `Video Call`, `Email`, `Website or Advertisement`), all 7 claimed identities, dynamic inputs, and 3 quick-check behavioral flags.
- **Deterministic Rule Engine**: Modular analyzers for phone numbers, URLs, emails, SMS sender IDs, and Indian scam patterns with `(ruleId, entityKey)` deduplication.
- **Interactive Message Highlighting**: Safely highlights threats/links (red) and contact/payment bait (orange) using React elements (never `dangerouslySetInnerHTML`).
- **Animated Semicircular Risk Gauge**: SVG gauge with green/orange/red zones, animated needle, score counter (0–100), and `prefers-reduced-motion` support.
- **One-Tap Safety Actions**: Read Aloud (Web Speech API + Stop button), Ask Family on WhatsApp (`wa.me` without raw sensitive text), Copy Report for 1930 (Clipboard API + review textarea), Call 1930 (`tel:1930`), and Report Cybercrime (`https://cybercrime.gov.in`).
- **Dark & Light Themes**, 18px base typography, 44px+ touch targets, and 360px–1440px+ responsive layouts.

---

## 4. Risk-Scoring Methodology

1. Each unique `(ruleId, entityKey)` finding contributes its deterministic weight once (preventing duplicate entities or repeated phrases from inflating scores).
2. Informational findings contribute **0 points** (e.g., standard Indian mobile format, registered DLT SMS header `VM-SBIINB`).
3. If **3 or more** distinct warning rules trigger, a **+15 convergence bonus** is added.
4. Total score is capped at **100**:
   - **0–29 (GREEN)**: *"No obvious warning signs"*
   - **30–59 (ORANGE)**: *"Suspicious. Do not trust yet"*
   - **60–100 (RED)**: *"Very likely a scam approach"*

*Note: Scores are heuristic risk indicators, not verified probabilities of fraud or guarantees of authenticity.*

---

## 5. How to Run Locally

### Option A: React + Vite Development Server (Requires Node.js 18+)
```bash
npm install
npm run dev
```
Then open `http://localhost:5173`.

To create a production build:
```bash
npm run build
npm run preview
```

### Option B: Zero-Build Standalone Demo
If Node.js is not installed on your demo machine, open `standalone.html` directly in Chrome or Edge.

---

## 6. Deployment Instructions

### Netlify
1. Connect your Git repository to Netlify (or run `npm run build` and drag `dist/` to [app.netlify.com/drop](https://app.netlify.com/drop)).
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel
1. Import the repository in Vercel or run `vercel --prod`.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`

---

## 7. Security & Privacy

- All scanning, entity extraction, and scoring run 100% locally in the browser.
- No raw user input is injected into HTML (`dangerouslySetInnerHTML` is never used).
- Suspicious URLs are displayed as non-clickable chips and are never fetched or opened automatically.
- No accounts, no tracking cookies, and no `localStorage` persistence of scanned messages.

---

## 8. 60-Second Hackathon Demo Script

- **0–10s**: Introduce the problem (*"Not every stranger is who they claim to be"*) and show the Hero section and Scam Example Ticker.
- **10–25s**: Click **1. Digital Arrest**, click **Scan Message**, show the 4-stage local scan animation and the animated **RED** semicircular risk gauge.
- **25–40s**: Click highlighted scam phrases (`digital arrest`, `Do not disconnect`, `+84 912 345 678`) to show interactive explanations and the sorted Explainable Findings cards.
- **40–50s**: Click **Read Aloud** to demonstrate accessible voice guidance for elderly or panicked users.
- **50–60s**: Show **Ask Family on WhatsApp**, **Copy Report for 1930**, and **Call 1930 / Report Cybercrime**.
- **Closing line**: *"Fraud Shield stops scams where they begin — before trust becomes a trap."*
