# Money Transfers – Overview

An interactive Money Transfers dashboard page built with Nuxt 3 and TailwindCSS, implementing a pixel-perfect design with full responsiveness and dark mode support.

## Live Demo

[View on GitHub Pages](https://Silver8Light.github.io/testtask/)

---

## Tech Stack

| Tool | Purpose |
|---|---|
| **Nuxt 3** | Vue 3 framework, SSG for static deployment |
| **TailwindCSS** | Utility-first styling with custom design tokens |
| **Chart.js + vue-chartjs** | Interactive account balance line chart |
| **TypeScript** | Full type safety across components and composables |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Silver8Light/testtask.git
cd testtask

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:3000`

### Production build

```bash
npm run build
```

### Static generation (GitHub Pages)

```bash
npm run generate
```

Output goes to `.output/public/`

---

## Project Architecture

```
testtask/
├── assets/
│   └── css/
│       └── main.css          # Global styles, Tailwind directives, font import
├── components/
│   ├── AppTopBar.vue          # Fixed top navigation bar with logo and dark mode toggle
│   ├── AppSidebar.vue         # Desktop sidebar + mobile drawer with slide animation
│   ├── SidebarNavItem.vue     # Single desktop sidebar nav item (icon + label pill)
│   ├── SidebarIcon.vue        # Inline SVG icon renderer (currentColor, 10 icons)
│   ├── MobileSidebarItem.vue  # Single mobile sidebar nav item
│   ├── PageTabs.vue           # Overview/Deposit/Withdraw/History tab bar
│   ├── BalanceChart.vue       # Account balance line chart with custom tooltip
│   ├── ConnectedAccounts.vue  # Wire and Plaid bank account cards
│   ├── BankCard.vue           # Single bank account row card
│   ├── RecentTransfers.vue    # Transfers table (desktop) + cards (mobile) with filter
│   ├── StatusBadge.vue        # Pending / Completed / Rejected status pill
│   └── TabPlaceholder.vue     # Reusable coming-soon placeholder for non-Overview tabs
├── composables/
│   └── useMockData.ts         # Static mock data: accounts, transfers, chart values
├── pages/
│   └── index.vue              # Root page — layout orchestrator, dark mode state, tab routing
├── public/
│   └── icons/                 # SVG icons exported from Figma
├── nuxt.config.ts             # Nuxt config: TailwindCSS module, baseURL for GitHub Pages
└── tailwind.config.ts         # Custom colors, breakpoints (bp-600 … bp-1440), dark mode
```

### Key Design Decisions

**Responsive breakpoints** — custom Tailwind screens (`bp-600`, `bp-905`, `bp-1024`, `bp-1240`, `bp-1440`) matching the Figma design grid instead of Tailwind defaults.

**Dark mode** — `darkMode: 'class'` in Tailwind config; toggled via a `ref` in `index.vue` and shared down the tree via `provide/inject` (used by `BalanceChart` to update chart grid colors reactively).

**Inline SVG icons** — sidebar icons are rendered inline via `SidebarIcon.vue` using `currentColor`, enabling CSS-driven color changes for active/hover/dark states without filters or multiple image files.

**Chart tooltip** — custom HTML tooltip built as an external renderer; uses a debounced hide (80ms) so the tooltip slides smoothly between data points instead of flickering.

**Mock data** — all data lives in `useMockData.ts` and is filtered client-side via Vue `computed`. Replacing mock data with real API calls requires only updating this composable.
