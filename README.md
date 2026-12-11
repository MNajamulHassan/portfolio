# Personal Portfolio — Muhammad Najam-ul-Hassan

A responsive personal portfolio website built with plain **HTML, CSS and JavaScript** (no frameworks, no build step).

> Web Application Development — Assignment 1 · BS Software Engineering, Riphah International University

## Sections

| Section | Content |
|---|---|
| **Home** | Hero with animated role typing, call-to-action buttons and count-up stats |
| **About Me** | Introduction, quick facts and an education timeline |
| **Skills** | Animated proficiency bars and grouped skill chips |
| **Projects** | Filterable project cards (Games / Mobile / Systems) linking to GitHub |
| **Contact** | Email, phone, GitHub, LinkedIn, copy-to-clipboard and a validated contact form |

## Features

- **Responsive** layout from 320 px phones to wide desktops (CSS Grid + Flexbox, fluid `clamp()` type)
- **Dark / light theme** toggle, remembered with `localStorage` and defaulting to the OS preference
- **Sticky navigation** that highlights the section in view (IntersectionObserver) and collapses into a hamburger menu on mobile
- **Scroll-reveal animations**, animated skill bars and stat counters
- **Project filtering** with accessible toggle buttons (`aria-pressed`)
- **Contact form validation** with inline error messages; a valid form opens the visitor's email app pre-filled
- **Accessibility**: skip link, semantic landmarks, visible focus rings, ARIA labels, Escape closes the menu, honours `prefers-reduced-motion`
- No external images — project artwork is drawn with CSS gradients

## UI/UX principles applied

- **Visual hierarchy**: one display typeface (Space Grotesk) with a monospace accent (JetBrains Mono); large headings, muted body copy
- **Consistency**: a single accent colour, shared radius, spacing and card styles across sections
- **Feedback**: hover states on every interactive element, toasts for copy actions, inline form errors
- **Contrast**: colours chosen for WCAG AA legibility in both themes
- **Progressive disclosure**: project filters keep the grid scannable

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
├── index.html      # markup for all sections
├── css/style.css   # design tokens, layout, components, responsive rules
└── js/main.js      # theme, navigation, animations, filters, form validation
```

## Author

**Muhammad Najam-ul-Hassan** · [GitHub](https://github.com/MNajamulHassan) · M.Najamulhassan99@gmail.com
