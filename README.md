# 35IELTS – Premium Preparation Tracker

A production-ready, highly interactive IELTS preparation tracking application built with **React** and **Tailwind CSS v4**. Designed with a modern, SaaS-grade UI system focusing on dark mode aesthetics, glassmorphism, and seamless user experience.

![Dashboard Preview](https://img.shields.io/badge/UI-SaaS_Grade-red.svg)
![React](https://img.shields.io/badge/React-18-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5-purple.svg)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg)

## 🚀 Vision & Architecture

35IELTS is designed to solve the primary problem faced by language test candidates: tracking nuanced personal progress across multiple scoring rubrics. The architecture emphasizes **client-side snappiness** and **offline-first persistence** through modern React patterns.

### Technical Highlights

* **State Management Strategy:** Built using native `Context API` (`TrackerContext`, `ThemeContext`) for zero-dependency global state projection.
* **Persistent Storage:** Browser `localStorage` integration ensures all mock test inputs and target bands persist seamlessly without backend overhead.
* **Algorithmic Grading:** Converts raw user input (x / 40 correct on Reading/Listening) to official IELTS estimated band scores in real-time.
* **Custom UI Components:** Avoided heavy component libraries. Hand-crafted UI including **SVG-based dynamic progress gauges**, animated dropdowns, and responsive glass-pane layouts.
* **Inverted Index Search:** Implemented a robust client-side search indexing the nested JSON educational data (`ieltsModules.js`) on the fly. 

## 🛠️ Tech Stack & Tooling

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core** | React 18, Vite | Component rendering, rapid HMR |
| **Styling** | Tailwind CSS v4, DaisyUI | Utility-first styling, base component behaviors |
| **Routing** | React Router v7 | Seamless SPA navigation |
| **Data Layer** | JSON, LocalStorage | Local educational models & user data persistence |

## 🌟 Key Features

1. **Intelligent Score Tracking:** 
   * **Listening & Reading:** Logs mock test results (total/correct) and computes rolling accuracy against official band score thresholds.
   * **Writing & Speaking:** Single-input exact logging with historical trend persistence and progress-to-target mapping.
2. **SaaS Dashboard Interface:** Hand-calibrated dark and light modes, soft glows, gradient accents, and a custom scrolling progress visualization layout. 
3. **Comprehensive Data Module:** The `ieltsModules.js` acts as an expansive, read-only educational database. It carries every question type across 4 modules (e.g., all 11 Reading question variants) with rules, tips, and step-by-step methods.
4. **Instant Action Search:** Functional topbar search scans over deeply nested object arrays to show real-time, interactive dropdown matches.

## 🏗️ Structure Overview

```text
src/
├── assets/          # Static media (guru brand images)
├── components/      # Reusable UI (Sidebar, Topbar, Gauges, Questions)
├── context/         # 🧠 Global State (TrackerProvider, ThemeProvider)
├── data/            # Local JSON databases (ieltsModules.js)
├── pages/           # View layer (Home, Tracker, ModuleDetail, etc.)
├── App.jsx          # Route declarations & Context wrappers
└── index.css        # Core design tokens & glassmorphism utilities
```

## ⚙️ Running Locally

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Start the Vite development sever:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` (or the port specified by Vite).

## 💡 Developer's Note

This repository demonstrates rigorous structural organization, an eye for elite front-end design, and mastery over native React state architecture. Code is highly modularized, with clear boundaries between UI presentation layers, domain-specific logic, and data orchestration. 
