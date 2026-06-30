<div align="center">

# ☕ Lounge Coffee

**A small-batch coffee brand website — rich, aromatic, and brewed slow.**

![Lounge Coffee banner](assets/banner.svg)

[![Made with HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](#)
[![Made with CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](#)
[![Made with JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](#)
[![No Framework](https://img.shields.io/badge/Framework-None-lightgrey)](#)
[![License](https://img.shields.io/badge/license-MIT-green)](#license)

live website link :  https://harika7075.github.io/Lounge-Coffee/

[Live Demo](https://yourusername.github.io/lounge-coffee/) · [Features](#features) · [Getting Started](#getting-started) · [Tech Stack](#tech-stack)

</div>

---

## Overview

**Lounge Coffee** is a fully responsive, multi-page e-commerce style website for a fictional small-batch coffee brand. It was built from scratch using only HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies — and demonstrates core front-end concepts including responsive layout (Flexbox & Grid), client-side state management (cart via `localStorage`), scroll-based animation, and an interactive chat assistant.

The visual direction is a hand-drawn "barista's notebook" aesthetic: tilted product cards, dashed borders, a handwriting display typeface, and warm paper tones — designed to feel personal and crafted rather than templated.

<div align="center">
<img src="assets/screenshot-home.png" width="46%" alt="Home page screenshot">
<img src="assets/screenshot-products.png" width="46%" alt="Flavours page screenshot">
</div>

<br>

<div align="center">
<img src="assets/demo.gif" width="80%" alt="Demo of the site in action">
</div>

---

## Features

| Category | Details |
|---|---|
| **Pages** | Home, Flavours, About, Contact, Cart — shared navbar & footer |
| **Shopping Cart** | Add / remove / adjust quantities, live totals, persisted via `localStorage` |
| **AI Barista** | Floating chat widget that recommends flavours via keyword matching — zero cost, no API key required |
| **Page Transitions** | A signature cup glides between pages using the View Transitions API (Chrome/Edge) |
| **Motion** | Scroll-reveal sections, floating bean particles, animated pour effect, scroll progress bar, cursor trail, marquee ticker, animated stat counters |
| **Responsive** | Flexbox + CSS Grid layout, adapts from mobile to desktop |
| **Accessibility** | Respects `prefers-reduced-motion`; semantic HTML structure |

---

## Getting Started

No installation or build step required.

```bash
git clone https://github.com/yourusername/lounge-coffee.git
cd lounge-coffee
```

Then simply open `index.html` in a browser (Chrome or Edge recommended, for the page-transition effect).

### Deploying with GitHub Pages

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select **Deploy from a branch**
4. Set branch to `main`, folder to `/ (root)`, then **Save**
5. Your site goes live at `https://yourusername.github.io/lounge-coffee/`

---

## Tech Stack

- **HTML5** — semantic structure across 5 pages
- **CSS3** — Flexbox, Grid, custom properties, keyframe animation, View Transitions API
- **JavaScript (vanilla)** — cart logic, chat widget, scroll/animation effects
- **Fonts** — [Caveat](https://fonts.google.com/specimen/Caveat) (display) & [Inter](https://fonts.google.com/specimen/Inter) (body), via Google Fonts

---

## Project Structure

```
lounge-coffee/
├── index.html          # Home page
├── products.html       # Flavours / product listing
├── about.html          # Brand story
├── contact.html        # Contact form
├── cart.html           # Shopping cart
├── style.css           # Styling, layout, and animation
├── script.js            # Cart logic (localStorage)
├── ai-chat.js           # Keyword-based chat widget
├── animations.js       # Scroll reveal, particles, counters
├── assets/             # Banner, screenshots, demo gif
└── README.md
```

---

## AI Barista

The chat widget uses lightweight keyword matching rather than a hosted LLM, so it works fully offline at zero cost. Example prompts:

- "I like something sweet"
- "Do you ship fast?"
- "What's strong?"

**Upgrading to a real LLM:** to power this with an actual model instead of keyword rules, you'd need an API key from an LLM provider plus a minimal backend (e.g. a serverless function) to keep that key secret — API keys cannot be safely called directly from browser-side code.

---

## License

This project is open for personal and educational use. Feel free to fork, adapt, and build on it.

---

<div align="center">
<sub>Built with HTML, CSS & JavaScript — no frameworks, no shortcuts.</sub>
</div>
