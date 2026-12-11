# ✦ Najam-ul-Hassan: software engineer portfolio

**A portfolio site where every project demos itself.** Each project card runs a live simulation of what the project does: bots fighting in a maze, an A* search finding a drone route, an AVL tree rebalancing. It's written from scratch in plain HTML, CSS and JavaScript, with no framework and no build step.

<p align="center">
  <a href="https://mnajamulhassan.github.io/portfolio/"><img alt="Visit the live site" src="https://img.shields.io/badge/%E2%86%97%20Live%20site-mnajamulhassan.github.io-FF4D1A?style=for-the-badge&labelColor=111111"></a>
  &nbsp;
  <img alt="HTML, CSS, JS" src="https://img.shields.io/badge/stack-HTML%20·%20CSS%20·%20JS-F3F1EC?style=for-the-badge&labelColor=111111">
  &nbsp;
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-F3F1EC?style=for-the-badge&labelColor=111111">
  &nbsp;
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-FF4D1A?style=for-the-badge&labelColor=111111"></a>
</p>

![Portfolio home: a compact serif name and intro, with selected work starting above the fold](docs/screenshots/home.png)

<table>
<tr>
<td><img src="docs/screenshots/projects.png" alt="Selected work: outlined project cards with the Manhunt and lyricwall trailers"></td>
<td><img src="docs/screenshots/alt-dark.png" alt="Alternate dark version: wide uppercase headline and a Selected work list with large screenshots"></td>
<td width="22%"><img src="docs/screenshots/mobile.png" alt="Mobile layout"></td>
</tr>
<tr align="center"><td><b>Project trailers</b></td><td><b>Alternate dark version</b> · <code>/alt</code></td><td><b>Mobile</b></td></tr>
</table>

## Why it stands out

| | |
|---|---|
| 🎬 **Projects you can see** | Short trailers for Maze Brawl, Manhunt and lyricwall built from the real apps, live `<canvas>` simulations for Drone Nav and SmartPlaylist, and real screenshots for the rest |
| ⌨️ **⌘K / Ctrl+K command menu** | Jump to a section, copy the email, switch theme or open a repo without touching the mouse |
| 📰 **Editorial design** | Instrument Serif display type, projects first, each in a quiet outlined card with its stack and year |
| 🌗 **Light and dark themes** | Follow the OS and are remembered; the canvas demos recolour live |
| 🕑 **Local clock** | Shows the time in Islamabad |
| 📱 **Responsive from 320 px** | Fluid `clamp()` type and grids, plus a full-screen mobile menu |
| ♿ **Accessible** | Skip link, landmarks, visible focus, ARIA on menus and filters, `prefers-reduced-motion` |

## 🎮 Demos and trailers

| Project | What the demo shows |
|---|---|
| **Maze Brawl** | 20-second trailer cut from real recorded gameplay: crossplay on PC and phone, playable in the browser |
| **Drone Nav** | A* search stepping through a grid: open set, closed set, then the final path |
| **Manhunt** | Trailer built from the app's own Flutter screens, plus a live-map scene |
| **lyricwall** | Trailer built on lyricwall's own depth map: scattered lyrics slipping behind the scene, with mouse parallax |
| **SmartPlaylist** | AVL tree insertions, animating each rotation as the tree rebalances |

Trailers live in [`img/work/video/`](img/work/video). The canvas demos live in [`js/demos.js`](js/demos.js) and share one runner. It uses `ResizeObserver` for crisp HiDPI canvases and `IntersectionObserver` to animate only what you can see.

## 🚀 Run locally

There's nothing to install. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000   # → http://localhost:8000
```

## 🗂️ Structure

```
├── index.html      # Home, Selected work (first), gallery, About, Contact
├── css/style.css   # design tokens, layout, components, light/dark, breakpoints
├── js/main.js      # theme, clock, nav spy, reveal, filters, form, ⌘K menu
└── js/demos.js     # the two canvas simulations and their runner
└── alt/index.html  # alternate dark, single-file version of the same portfolio
```

## 🎨 Design notes

- **Type:** Instrument Serif (display), Geist (text), Geist Mono (metadata).
- **Colour:** warm paper `#F3F1EC`, ink `#111`, and one signal accent `#FF4D1A`.
- **Motion with purpose:** text rises in and sections reveal on scroll. Nothing loops in the background.
- **Inspired by** minimalist editorial portfolios and Framer's free templates; every line is written from scratch.

<sub>Built for Web Application Development, Assignment 1 · BS Software Engineering, Riphah International University</sub>

## Contact

**Muhammad Najam-ul-Hassan** · [GitHub](https://github.com/MNajamulHassan) · M.Najamulhassan99@gmail.com

MIT © Muhammad Najam-ul-Hassan. If you like the demos, a ⭐ is appreciated.
