# Personal Portfolio — Muhammad Najam-ul-Hassan

A responsive personal portfolio website built with plain **HTML, CSS and JavaScript** (no frameworks, no build step).

> Web Application Development — Assignment 1 · BS Software Engineering, Riphah International University

![Desktop](docs/screenshots/home.png)

## Sections

| Section | Content |
|---|---|
| **Home** | Oversized editorial name, short intro with footnote links, "now / building / stack" index and a live maze simulation |
| **About** | Story, education and highlights as an index list (year · item · detail) |
| **Skills** | Segmented proficiency meters, grouped stacks and a terminal card pulling live stats from the GitHub API |
| **Projects** | Every project card runs a **live canvas demo** of what the project does, with filters and a "more projects" index |
| **Contact** | Email, phone, GitHub, LinkedIn with copy buttons and a validated contact form |

## What makes it stand out

- **Live project demos** written from scratch on `<canvas>`:
  - *Maze Brawl*: two bot teams pathfind (BFS) through a generated maze and shoot on line of sight
  - *Drone Nav*: A* search visualised step by step: open set, closed set, final path
  - *Nexus*: GPS radar sweep with hiders and a seeker
  - *LyricWall*: karaoke-synced lyrics over a moving gradient with a depth layer
  - *SmartPlaylist*: AVL tree insertions animating each rotation as the tree rebalances
- **⌘K / Ctrl+K command menu** to jump to sections, copy contact details, switch theme or open projects (keyboard navigable)
- **Live local clock** (Pakistan time) and live GitHub stats
- **Light / dark theme** that follows the OS and is remembered

## UI/UX principles applied

- **Typography-led hierarchy**: Instrument Serif for display, Geist for reading, Geist Mono for metadata
- **Editorial index layout** inspired by minimalist designer portfolios: numbered sections ([1]–[4]), footnote links, year columns
- **Restraint**: one accent colour (signal orange), generous whitespace, thin rules instead of boxes
- **Motion with purpose**: text rises in, sections reveal on scroll, demos pause when off-screen to save battery
- **Feedback**: hover states, toasts on copy, inline form validation
- **Accessibility**: skip link, landmarks, focus rings, ARIA on menus and filters, keyboard command menu, `prefers-reduced-motion` respected (demos render a still frame)
- **Responsive**: fluid `clamp()` type and grids from 320 px phones to wide screens; mobile menu with large serif links

<img src="docs/screenshots/mobile.png" alt="Mobile" width="300">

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
├── js/main.js      # theme, clock, navigation, reveal, filters, form, command menu
└── js/demos.js     # the five live canvas project demos + hero maze
```

## Author

**Muhammad Najam-ul-Hassan** · [GitHub](https://github.com/MNajamulHassan) · M.Najamulhassan99@gmail.com
