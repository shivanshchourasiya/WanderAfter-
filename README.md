# WANDER — Find your next great escape

An editorial travel magazine and interactive trip-planning web application built with HTML, CSS, JavaScript, and GSAP (ScrollTrigger).

## Features

- **Preloader & Scroll Progress**: Animated `WANDER` preloader curtain, top scroll-progress bar, and custom blend-mode cursor on pointer devices.
- **Hero Showcase & Quick Search**: Full-viewport hero with rotating destination photography (`Amalfi Coast`, `Bali`, `Swiss Alps`, `Kyoto`), drifting dust particles, mouse parallax, and a quick-search bar that filters the destination finder.
- **Featured Destination (`Kyoto`)**: Editorial spotlight with lacquer seal (`京都`), parallax cover photography, key travel facts, and curated Kyoto highlights.
- **Destination Grid**: Asymmetric editorial destination showcase (`Bali`, `Amalfi Coast`, `Kyoto`, `Swiss Alps`, `Cappadocia`, `Santorini`) with 3D hover tilt and direct click-to-filter integration.
- **Interactive Experiences Viewer**: Five travel categories (`Adventure & Outdoors`, `Culture & Heritage`, `Beach & Island Escapes`, `Food & Culinary Journeys`, `Nature & Slow Travel`) with a sticky cross-fading visual preview.
- **Pinned Story & Velocity Marquee**: Scroll-pinned editorial story section with word-by-word text reveal and an infinite scroll-velocity-reactive marquee.
- **Trending Rail**: Horizontal scroll-snap destination carousel (`Lofoten`, `Dolomites`, `Merzouga`, `Raja Ampat`, `Patagonia`) with navigation buttons and heart-save toggles.
- **Journal**: Three-card editorial story layout with scroll-triggered image wipes.
- **Destination Finder (`Plan`)**: Searchable, filterable catalog covering curated destinations and embedded country snapshots across 8 regions, filterable by month, region, and travel style (`All`, `Adventure`, `Culture`, `Beach`, `Culinary`, `Slow travel`) with paginated loading (12 per page).
- **Saved Journeys**: Save or remove destinations from Trending, Finder cards, or the Budget Estimator, with live navbar counter updates and toast notifications.
- **Budget Estimator**: Interactive cost calculator estimating stays/food, experiences, and flights in indicative USD based on destination, duration (`3–21` days), travellers (`1–8`), and comfort tier (`Essential`, `Comfortable`, `Luxury`).
- **Stats, Traveller Voices, FAQ & Newsletter**: Animated milestone counters, auto-rotating testimonial slider, accordion FAQ, and email validation for the newsletter signup.
- **Theme & Accessibility Support**: Automatic dark mode via `prefers-color-scheme: dark` (and `[data-theme="dark"]`) plus reduced-motion handling via `prefers-reduced-motion: reduce`.

## Project Structure

```text
wanderafter/
├── index.html          # Main HTML document
├── css/
│   └── styles.css      # Complete styling, responsive layouts, and theme variables
├── js/
│   └── main.js         # GSAP animations, destination dataset, filters, estimator, and UI logic
├── package.json        # Project metadata and local server scripts
├── .gitignore          # Standard ignore rules
└── README.md           # Project documentation
```

## External Dependencies

Loaded via CDN in `index.html`:

- **GSAP 3.12.5** & **ScrollTrigger** (`cdnjs.cloudflare.com`)
- **Google Fonts**: `Cormorant Garamond`, `Inter`, and `Noto Serif JP`

## Running Locally

Because this is a static web application with no build step required, you can run it in any of the following ways:

1. **Open directly in a browser**:
   Double-click `index.html` or open it in your browser.

2. **Serve via Node.js**:
   ```bash
   npm start
   ```
   *(Runs `npx serve .` and opens a local static server.)*

3. **Serve via Python**:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
