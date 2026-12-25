# WAA -- Web3 Acceleration Association

The official website for the Web3 Acceleration Association at Texas Tech University. A production-grade Next.js application featuring live on-chain data, animated UI, merch store with Stripe checkout, and Web3 wallet integration.

**Live:** [waatech.xyz](https://waatech.xyz)

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Routes](#routes)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Analytics](#analytics)
- [License](#license)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, React 19) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4, CSS custom properties |
| Animations | Framer Motion 12 |
| Smooth Scroll | Lenis |
| Web3 | wagmi, viem (Base chain) |
| Payments | Stripe (React Stripe.js) |
| State | Zustand (cart), React Context (membership) |
| Data Fetching | TanStack React Query |
| UI Primitives | Radix UI (Accordion, Slot, Separator) |
| Icons | Lucide React |
| Typography | Inter (sans), Fraunces (serif), JetBrains Mono (mono) |
| Analytics | Vercel Analytics, Vercel Speed Insights |
| Hosting | Vercel |

---

## Project Structure

```
src/
  app/
    page.tsx              # Homepage
    layout.tsx            # Root layout (fonts, providers, global UI)
    template.tsx          # Page transition wrapper
    error.tsx             # Error boundary
    loading.tsx           # Global loading state
    not-found.tsx         # 404 page
    manifest.ts           # PWA manifest
    robots.ts             # Crawl directives
    sitemap.ts            # XML sitemap
    globals.css           # Global styles, CSS variables, a11y
    about/                # About page with timeline
    team/                 # Team page with scrolling profiles
    projects/             # Projects showcase (10 projects)
    events/               # Events calendar (Luma embed)
    learn/                # Web3 learning resources
    join/                 # Membership join page
    merch/                # Merch store
      success/            # Post-purchase confirmation
      cancel/             # Cancelled checkout
    api/
      membership/         # NFT ownership check (Base chain)
      poap/               # POAP event data
      redemption/         # Welcome package redemption tracking

  components/
    Navbar.tsx            # Responsive nav with active page indicator
    Footer.tsx            # Site footer with social links
    ScrollProgress.tsx    # Spring-physics scroll progress bar
    SmoothScroll.tsx      # Lenis smooth scroll wrapper
    GridBackground.tsx    # Subtle grid overlay
    ParticleNetwork.tsx   # Canvas particle animation (desktop only)
    PageTransition.tsx    # Framer Motion page transitions
    TeamGrid.tsx          # Horizontal scrolling team member grid
    FloatingProfiles.tsx  # Animated floating profile bubbles
    TextAnimations.tsx    # MagneticText, reveal effects
    AsciiAnimations.tsx   # ASCII art cube animation
    Web3Provider.tsx      # wagmi + RainbowKit provider
    MicroInteractions.tsx # Hover/click micro-interactions

    sections/
      Hero.tsx            # Landing hero with CTA
      PartnersMarquee.tsx # Infinite scrolling partner logos
      FeatureGrid.tsx     # Feature cards (MBC, Web3 Unfolded, etc.)
      ActivitiesTabs.tsx  # Tabbed activities with mascot + stats
      StatsBand.tsx       # Animated counter stats band
      NFTWidget.tsx       # Live on-chain NFT membership widget
      CommunityCards.tsx  # Discord, meetings, X community cards
      CTASection.tsx      # Final call-to-action section

    merch/
      Cart.tsx            # Slide-out cart panel
      CartButton.tsx      # Navbar cart icon with count
      ProductCard.tsx     # Product display card
      WalletConnect.tsx   # Wallet connection for membership perks
      WelcomePackageCard.tsx  # NFT holder welcome package

    events/
      POAPCard.tsx        # POAP attendance proof card

    EasterEggs/
      KonamiMatrix.tsx    # Konami code triggers matrix effect
      ColorIsBlue.tsx     # "color is blue" console command
      BullishForm.tsx     # "bullish" triggers project submission
      ConsoleSignature.tsx # ASCII art in browser console

    ui/
      accordion.tsx       # Radix accordion
      badge.tsx           # Badge component
      button.tsx          # Button variants
      card.tsx            # Card component

  context/
    MembershipContext.tsx  # NFT membership state provider

  store/
    cartStore.ts          # Zustand cart state

  data/
    partners.ts           # Partner logo data
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The dev server runs at `http://localhost:3000`.

### Linting

```bash
npm run lint
```

---

## Routes

| Path | Description |
|---|---|
| `/` | Homepage with hero, partners, features, activities, stats, NFT widget, community, CTA |
| `/about` | Organization history, mission, timeline |
| `/team` | Team members with scrolling profile cards |
| `/projects` | 10 student-built projects with images and links |
| `/events` | Embedded Luma calendar for upcoming events |
| `/learn` | Web3 educational resources and curriculum |
| `/join` | Membership registration |
| `/merch` | Merchandise store with Stripe checkout |
| `/merch/success` | Post-purchase confirmation |
| `/merch/cancel` | Cancelled checkout redirect |

### API Routes

| Endpoint | Method | Description |
|---|---|---|
| `/api/membership` | GET | Checks if a wallet address holds the WAA NFT on Base |
| `/api/redemption` | GET/POST | Tracks welcome package redemption status |

---

## Key Features

### Live On-Chain Data

The NFT Widget (`NFTWidget.tsx`) pulls real-time data from the WAA Membership NFT contract on Base chain via the Blockscout API. No API key required. Displays holder count, transfer history, membership cards with Arweave-hosted artwork, and an expandable recent transfers panel.

Contract: `0x9b931844FbaA55Bd8E709909468DA0aD2be26052` (ERC-1155 on Base, minted via Manifold.xyz)

### Merch Store

Full e-commerce flow using Stripe. NFT holders get access to a free welcome package. The cart persists via Zustand and the membership gate is powered by on-chain ownership checks through the `/api/membership` route.

### Animations and Performance

- Framer Motion scroll-triggered animations with `useScroll`, `useTransform`, `useSpring`
- Lenis smooth scrolling with `autoRaf`
- Spring-physics scroll progress bar
- Particle network canvas (automatically disabled on mobile and when `prefers-reduced-motion` is set)
- Page transitions with opacity and translateY (no GPU-heavy blur filters)
- MagneticText uses a single shared mousemove listener (ref-counted) instead of per-character listeners
- Easter egg components are lazy-loaded via `next/dynamic` to keep initial bundle small

### Accessibility

- `prefers-reduced-motion` media query disables all CSS animations and transitions
- Skip-to-content link for keyboard navigation
- `focus-visible` outlines for keyboard users
- Semantic HTML throughout
- `aria-hidden` on decorative elements

### SEO and PWA

- `robots.ts` with crawl directives and sitemap reference
- `sitemap.ts` covering all public routes with priority and change frequency
- `manifest.ts` for PWA installation (standalone mode)
- OpenGraph and Twitter card metadata on all pages
- Compressed favicon (2KB ico), apple-touch-icon, 192px and 512px PWA icons

### Security Headers

Configured in `next.config.ts`:

- `Strict-Transport-Security` (HSTS with 2-year max-age)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-DNS-Prefetch-Control: on`

### Image Optimization

- All images served through `next/image` with automatic AVIF/WebP conversion
- `fill` mode with explicit `sizes` props for proper srcset generation
- Lazy loading by default
- `content-visibility: auto` on images for rendering performance
- Remote patterns configured for Arweave and POAP asset hosts

---

## Architecture

### Providers (root layout)

```
html
  body
    ScrollProgress
    Web3Provider (wagmi)
      MembershipProvider (NFT ownership context)
        ConsoleSignature
        KonamiMatrix (lazy)
        ColorIsBlue (lazy)
        BullishForm (lazy)
        GridBackground
        SmoothScroll (Lenis)
          main content
        Cart
        Analytics
        SpeedInsights
```

### Data Flow

- **Membership:** `MembershipProvider` checks NFT ownership via `/api/membership` on wallet connect. Result is available globally through `useMembership()` hook.
- **Cart:** Zustand store (`cartStore.ts`) manages cart items. Checkout creates a Stripe session server-side.
- **On-chain data:** `NFTWidget` fetches directly from Blockscout API (client-side, no backend proxy needed).
- **POAP data:** Static list in `src/data/poap-events.ts`; cards show the optional `image` URL, or the event's first letter when there is none.

### Design System

Two colors, no theme switching:

| Token | Value | Usage |
|---|---|---|
| `--light-1` | `#f9f9f9` | Background |
| `--dark-1` | `#191919` | Text, borders, dark sections |

Three font families loaded via `next/font/google`:

| Variable | Font | Usage |
|---|---|---|
| `--font-sans` | Inter | Body text |
| `--font-serif` | Fraunces | Headings, display |
| `--font-mono` | JetBrains Mono | Labels, code, stats |

---

## Environment Variables

Required for full functionality:

| Variable | Purpose |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe server-side API key |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe client-side key |
| `KV_REST_API_URL` | Vercel KV (Redis) URL for redemption tracking |
| `KV_REST_API_TOKEN` | Vercel KV auth token |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect project ID for wallet modal |

The NFT widget and membership check use the public Blockscout API and do not require keys.

---

## Deployment

### Vercel (recommended)

1. Push to GitHub.
2. Import the repository in the Vercel dashboard.
3. Framework preset: **Next.js**. No custom build settings needed.
4. Add the environment variables listed above.
5. Deploy. Vercel handles builds, CDN, and serverless functions automatically.

Custom domain configuration is done in the Vercel project settings under Domains.

### Other platforms

```bash
npm run build
npm start
```

Requires Node.js 18+ and a hosting environment that supports Next.js server-side rendering and API routes.

---

## Analytics

Vercel Analytics and Speed Insights are pre-configured in the root layout. To activate:

1. Go to the project settings on [vercel.com](https://vercel.com).
2. Open the Analytics tab and enable it.
3. Open the Speed Insights tab and enable it.
4. Data starts appearing on the next deployment.

---

## Running the checks

```bash
npm install
npm test
pip install z3-solver
python verify/invariants.py
```

`verify/invariants.py` uses the Z3 solver to check the core logic.

## License

All rights reserved. WAA -- Web3 Acceleration Association, Texas Tech University.
