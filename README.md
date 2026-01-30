# Web Developer & Designer Portfolio

A modern, animated single-page portfolio for a web developer/designer. Built with vanilla HTML, CSS, and JavaScript — no build tools required.

## Features

- **Hero section** with avatar, orbiting info cards, and parallax interaction
- **About, Work, Skills, and Contact** sections laid out in a clean, responsive grid
- **Scroll-triggered reveal animations** using `IntersectionObserver`
- **Sticky glassmorphism header** with active section highlighting
- **Marquee “wow factor” band** with looping keywords
- **Responsive contact layout** with a demo form and social pills
- **Accessible motion**: respects `prefers-reduced-motion`

## Getting started

1. **Open the project folder**
   - Folder: `c:\Users\ADMIN\Desktop\my portfolio`

2. **Edit core files**
   - `index.html` – structure and content
   - `styles.css` – visual design, layout, and animations
   - `script.js` – interactions (scroll reveal, nav, parallax)

3. **Customize content**
   - Replace `Ryan Doe` with your name
   - Update hero copy, project titles, and descriptions
   - Swap placeholder links in the Work and Contact sections
   - Change `youremail@example.com` to your real email

4. **Preview locally**
   - On Windows, you can double-click `index.html` to open it in your browser.
   - For best results with smooth scrolling and future enhancements, consider using a simple HTTP server (e.g. `npx serve .` from this folder if you have Node.js installed).

## Notes

- The contact form is intentionally not wired to a backend — hook it up to a form service (e.g. Formspree, Netlify Forms, custom API) if you want submissions.
- Animations are subtle enough for everyday use but can be tuned in `styles.css` and `script.js` (durations, delays, thresholds).

