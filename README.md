# A India Print House — Custom Playing Cards Website

A polished, responsive multi-page React website for **A India Print House**, a New Delhi–based manufacturer of customized playing cards, corporate promotional decks, educational flashcards, souvenir editions, and specialty card games.

Inspired by `www.aiphplayingcards.in` for brand context, product direction, and client showcase categories.

## Technology Stack

- **React 19 (JavaScript)** — Component-based UI with clean state management
- **React Router DOM (`react-router-dom`)** — Multi-page client-side routing (`/`, `/about`, `/categories`, `/categories/:categoryId`, `/work`, `/contact`, and `404` fallback)
- **Vite** — Fast development server and optimized production bundler
- **Custom CSS + Design Tokens** — Modular component stylesheets (`src/styles/tokens.css`, `src/styles/global.css`) with responsive grids across mobile (`375px`), tablet (`768px`), and desktop (`1440px`)
- **Lucide React** — Crisp UI iconography alongside custom SVG card suit icons and brand logo

## Pages & Implemented Features

- **Header Dropdown & Mobile Accordion**: The `Categories` item in the header opens a dropdown menu (and expandable mobile accordion) with direct links to all 6 category pages plus `View all`.
- **Home (`/`)**: Editorial hero with calls to action, brand introduction, 6 product category cards, 3 featured sample deck previews, 4 "Why Choose Us" manufacturing pillars, and enquiry CTA banner.
- **About (`/about`)**: Multi-generational New Delhi heritage overview, 4-step production workflow, and key manufacturing strengths.
- **Categories (`/categories`) & Category Detail Pages (`/categories/:categoryId`)**: Overview of all 6 custom deck categories plus dedicated detail pages (`/categories/premium`, `/categories/promotional`, `/categories/corporate`, `/categories/educational`, `/categories/souvenir`, `/categories/poker`) with customization options, common applications, category switcher, and direct enquiry pre-fill links.
- **Featured Work (`/work`)**: Interactive category filter (*All*, *Corporate & Branded*, *Promotional*, *Souvenir & Collector*) across 6 sample decks (*YouTube*, *Royal Enfield*, *Adobe*, *Netflix*, *CRED*, *MakeMyTrip*), with direct enquiry pre-fill links.
- **Contact & Enquiry (`/contact`)**: New Delhi workshop contact details, clickable email/phone links, query-parameter pre-selection when arriving from Categories or Featured Work, client-side validation (name, phone, email, category, message), and accessible confirmation state.
- **Responsive & Accessible UX**: Sticky header with active route state, accessible mobile drawer menu, keyboard focus outlines, skip-to-content link, dynamic per-page titles/meta descriptions, and zero horizontal overflow across `375px`, `768px`, and `1440px` widths.

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

## Deployment Notes

`vercel.json` and `public/_redirects` are included so client-side routes (`/about`, `/categories`, `/work`, `/contact`) rewrite cleanly to `index.html` on Vercel or Netlify.

## Static / Simulated Scope

- **Enquiry Form Submission**: Form validation and submission confirmation run entirely on the client side as a frontend demonstration; no backend API or email dispatch service is connected.
- **Showcase Imagery**: Product photography and sample brand deck visuals in `src/assets/` are illustrative studio mockups matched to each category and featured brand theme.
- **No Pricing / E-Commerce Claims**: No fabricated prices, specifications, shopping cart, or payment flows are included.
