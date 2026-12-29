# Bistro — Modern Restaurant Landing Page

A responsive, theme-aware restaurant landing page built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui** (`base-lyra` style powered by Base UI). It features a warm crimson-and-cream culinary palette, smooth section scroll-spy navigation, light/dark mode support, autoplay and interactive carousels, and a clean data-driven component architecture.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Page Sections Breakdown](#page-sections-breakdown)
- [Tech Stack](#tech-stack)
- [Design System & Typography](#design-system--typography)
- [Project Structure](#project-structure)
- [Data & Type Architecture](#data--type-architecture)
- [UI Components (`components/ui`)](#ui-components-componentsui)
- [Static Assets](#static-assets)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Future Enhancements](#future-enhancements)
- [Portfolio Project Details Content](#portfolio-project-details-content)

---

## Overview

**Bistro** is a single-page restaurant showcase designed to present a dining brand's signature dishes, story, guest feedback, newly launched menu items, contact details, and promotional offers in a polished, mobile-first layout. All content (navigation links, dishes, menu additions, testimonials, contact info, and footer links/icons) is decoupled from UI components inside typed `data/` and `types/` modules, making the site easy to customize and scale.

---

## Features

- **Responsive Sticky Header with Scroll-Spy**: Uses `IntersectionObserver` to highlight the active section link (`#about`, `#testimonials`, `#contact`, `#offers`) as the user scrolls.
- **Mobile Navigation Drawer/Menu**: Collapsible dropdown menu built with Base UI/shadcn `DropdownMenu` for tablet and mobile viewports.
- **Light / Dark Theme Switching**: Powered by `next-themes` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`) with a dedicated `ThemeToggle` button and custom light/dark CSS color tokens.
- **Autoplay Hero Carousel**: Smooth image showcase using `embla-carousel-react` + `embla-carousel-autoplay` (3-second delay, pauses on interaction).
- **Interactive Testimonials Carousel**: Multi-column responsive review slider with star ratings and desktop Previous/Next navigation controls.
- **Custom Culinary Design System**: Tailwind CSS v4 `@theme inline` tokens with warm rose-tinted light surfaces, deep crimson primary accents, and `lab()` dark-mode tokens.
- **Data-Driven Architecture**: Strongly typed TypeScript models (`types/`) paired with structured data modules (`data/`).
- **Image Optimization**: Uses `next/image` with compressed `.webp` assets across all sections.
- **Dual Icon Libraries**: Combines `lucide-react` for UI/interface icons and `@tabler/icons-react` for social media brand icons.
- **Smooth Scrolling**: Native smooth anchor navigation enabled globally via `scroll-behavior: smooth`.

---

## Page Sections Breakdown

The homepage (`app/page.tsx`) composes the following 9 sections in order:

1. **Header (`components/Header.tsx`)**
   - Sticky top bar (`h-16`) with inline SVG Bistro logo mark and wordmark.
   - Desktop navigation links (`About Us`, `Testimonials`, `Contact Us`, `Offers`) with active scroll-spy pill styling.
   - `ThemeToggle` (Sun / MoonStar icon toggle) and `Book table` CTA button.
   - Responsive mobile hamburger dropdown menu (`lg:hidden`).

2. **Hero (`components/Hero.tsx`)**
   - Split 5-column responsive layout (text content `lg:col-span-3`, image carousel `lg:col-span-2`).
   - Headline: *"Savor the taste of perfection"* with supporting copy.
   - Dual CTAs: **Order Now** (primary pill button with animated hover arrow) and **Book Table** (tinted secondary pill button).
   - Auto-rotating dish carousel (`dish-01.webp`, `dish-02.webp`, `dish-05.webp`).

3. **Popular Dishes (`components/Popular-Dishes.tsx` & `components/FoodCard.tsx`)**
   - Section heading *"Favorite Meals"* with an outline `Badge`.
   - 4-column responsive grid (`md:grid-cols-2 lg:grid-cols-4`) rendering sharp-cornered cards with image, title, `Separator`, dish category label with emoji, and description.
   - Items: *Grilled Herb Chicken*, *Classic Margherita Pizza*, *Spicy Shrimp Linguine*, *Chocolate Lava Cake*.

4. **About Us (`components/About.tsx`, `#about`)**
   - Full-width muted surface band with heading *"Our story & achievements"* and *"Order Now"* CTA.
   - Feature image (`about-us.webp`) overlaid with a floating 4-stat KPI bar (responsive: 4 columns desktop, 2 columns tablet, 1 column mobile):
     - **20+** Years of Culinary Expertise (`Sparkles`)
     - **70+** Signature Dishes Perfected (`ChefHat`)
     - **500+** Happy Guests Every Month (`Users`)
     - **25** Prestigious Culinary Awards (`Trophy`)

5. **Testimonials (`components/Testimonials.tsx`, `#testimonials`)**
   - Split layout with heading *"Customers Feedback"* on the left and an Embla `Carousel` on the right (`basis-full lg:basis-1/2`, `align: "start"`).
   - Displays 5 guest reviews with circular avatars, reviewer names, 5-star ratings (filled yellow for active stars), and review quotes.
   - Desktop `CarouselPrevious` and `CarouselNext` arrow controls.

6. **Fresh Menu Items (`components/MenuItems.tsx` & `components/MenuCard.tsx`)**
   - Section heading *"Fresh menu items"* showcasing 3 recent culinary additions in a responsive 3-column grid (`md:grid-cols-2 lg:grid-cols-3`; last card spans full width on medium screens).
   - Each card includes an image, title, description, and *"Full menu"* CTA button with hover arrow animation.
   - Items: *Lemon Herb Grilled Salmon*, *Spicy Mango Chicken*, *Vegetarian Tempeh Stir Fry*.

7. **Contact Us (`components/ContactUs.tsx`, `#contact`)**
   - Muted surface section with heading *"Get in touch with us"*.
   - Split 2-column layout featuring a restaurant image (`contact-us-01.webp`) alongside a 2×2 grid of info cards with `Avatar` icon containers:
     - **Open Hours**: Monday–Friday, 8:00 am to 5:00 pm (`Clock`)
     - **Our Address**: 802 Preston Rd, Maine, 96812, USA (`MapPin`)
     - **Email**: `info@seliziakitchen.com` (`Mail`)
     - **Phone**: `+1 (123) 456-7890` (`Phone`)

8. **Offers (`components/Offers.tsx`, `#offers`)**
   - Section heading *"Explore our Offerings"*.
   - 4-column asymmetric bento grid with hover zoom transitions (`hover:scale-105`) and decorative `Kaushan Script` promotional overlays:
     - **Lunch Deal – $9.99** (`offers-image-01.webp`, spans 2×2) + *"Book your table"* button
     - **BOGO Special** (`offers-image-02.webp`, spans 2×1) + *"Claim Offer"* button
     - **Family Meal – $29.99** (`offers-image-03.webp`, spans 2×1, capped height) + *"Book your table"* button

9. **Footer (`components/Footer.tsx`)**
   - Muted surface footer with Bistro SVG logo, navigation links, and 4 social media icons (Facebook, Instagram, Twitter, YouTube) from `@tabler/icons-react`.
   - Separated copyright row: `©2026 Bistro, Made with ❤️ for better web.`

---

## Tech Stack

| Category | Technology | Version |
| :--- | :--- | :--- |
| Framework | Next.js (App Router) | `16.2.12` |
| UI Library | React / React DOM | `19.2.4` |
| Language | TypeScript | `^5` |
| Styling | Tailwind CSS + PostCSS | `^4` |
| Animations | `tw-animate-css` | `^1.4.0` |
| Component System | shadcn/ui (`base-lyra` style) | `^4.16.1` |
| Headless Primitives | `@base-ui/react` | `^1.6.0` |
| Class Utilities | `class-variance-authority`, `clsx`, `tailwind-merge` | `^0.7.1`, `^2.1.1`, `^3.6.0` |
| Carousels | `embla-carousel-react`, `embla-carousel-autoplay` | `^8.6.0` |
| Theming | `next-themes` | `^0.4.6` |
| Icons | `lucide-react`, `@tabler/icons-react` | `^1.28.0`, `^3.46.0` |
| Fonts | `next/font/google` (`Outfit`, `Inter`, `Kaushan Script`) | Built-in |
| Linting | ESLint (`eslint-config-next`) | `^9` / `16.2.12` |

---

## Design System & Typography

- **Light Mode Palette (`:root`)**:
  - Background: `#fff6f5` (warm rose-white)
  - Foreground: `#3a0608` (deep burgundy)
  - Card: `#fceae8` / Muted: `#f8e6e4`
  - Primary: `#d40c1a` (vibrant crimson)
  - Secondary: `#006db4` (accent blue)
  - Accent: `#eac8c0` / Border: `#f2d7d4`
- **Dark Mode Palette (`.dark`)**:
  - Defined with perceptual `lab()` color tokens in `app/globals.css` using `@custom-variant dark (&:where(.dark, .dark *));`.
- **Fonts (`app/layout.tsx`)**:
  - **Outfit** (`400`, `500`, `600`, `700`) — applied globally on `<html>` for crisp, modern headings and body text.
  - **Kaushan Script** (`400`) — exported and used in the `Offers` section for expressive promotional callouts.
  - **Inter** — loaded as `--font-sans` CSS variable.

---

## Project Structure

```text
Bistro-App/
├── app/
│   ├── favicon.ico
│   ├── globals.css          # Tailwind v4 imports, @theme inline, light/dark tokens
│   ├── layout.tsx           # Root layout, Google Fonts, ThemeProvider, metadata
│   └── page.tsx             # Main landing page assembling all 9 sections
├── components/
│   ├── ui/                  # shadcn/ui (base-lyra / Base UI) primitives
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── carousel.tsx
│   │   ├── dropdown-menu.tsx
│   │   └── separator.tsx
│   ├── About.tsx            # Brand story + 4 KPI stat cards overlay
│   ├── ContactUs.tsx        # Split layout with image + 2×2 contact cards
│   ├── FoodCard.tsx         # Reusable card for Popular Dishes
│   ├── Footer.tsx           # Logo, nav links, social icons, copyright
│   ├── Header.tsx           # Sticky navbar, scroll-spy, theme toggle, mobile menu
│   ├── Hero.tsx             # Hero copy, CTAs, autoplay dish carousel
│   ├── MenuCard.tsx         # Reusable card for Fresh Menu Items
│   ├── MenuItems.tsx        # New menu additions grid section
│   ├── Offers.tsx           # Asymmetric bento grid of promotional deals
│   ├── Popular-Dishes.tsx   # Favorite Meals 4-column showcase
│   ├── Testimonials.tsx     # Customer reviews carousel with star ratings
│   ├── theme-provider.tsx   # next-themes wrapper
│   └── theme-toggle.tsx     # Light/Dark mode switch button
├── data/
│   ├── contact.ts           # Open hours, address, email, phone cards
│   ├── food-card.ts         # Popular dishes data (4 items)
│   ├── footer.ts            # Footer nav links & Tabler social icon links
│   ├── header.ts            # Top navbar anchor links (4 items)
│   ├── menu-items.ts        # Fresh menu additions data (3 items)
│   └── testimonial.ts       # Customer reviews data (5 items)
├── lib/
│   └── utils.ts             # `cn()` Tailwind class-merging helper
├── public/
│   └── images/              # 17 optimized .webp food, avatar, and section images
├── types/
│   ├── contact.ts           # ContactCard type
│   ├── food-card.ts         # FoodCard type
│   ├── footer.ts            # FooterLink & FooterIcons types
│   ├── header.ts            # NavLink type
│   ├── menu-card.ts         # MenuCard type
│   └── testimonial.ts       # Testimonial type
├── components.json          # shadcn/ui configuration (base-lyra, lucide)
├── eslint.config.mjs        # ESLint configuration
├── next.config.ts           # Next.js configuration
├── postcss.config.mjs       # PostCSS configuration (@tailwindcss/postcss)
└── tsconfig.json            # TypeScript configuration (`@/*` path alias)
```

---

## Data & Type Architecture

Each content section reads from a dedicated module in `data/` validated by a matching type in `types/`:

| Data File | Type File | Exported Array | Count |
| :--- | :--- | :--- | :--- |
| `data/header.ts` | `types/header.ts` | `navlinks` | 4 links (`#about`, `#testimonials`, `#contact`, `#offers`) |
| `data/food-card.ts` | `types/food-card.ts` | `foodcards` | 4 popular dishes |
| `data/menu-items.ts` | `types/menu-card.ts` | `menuCards` | 3 fresh menu items |
| `data/testimonial.ts` | `types/testimonial.ts` | `testimonials` | 5 customer reviews (4–5 stars) |
| `data/contact.ts` | `types/contact.ts` | `contactCards` | 4 info cards (hours, address, email, phone) |
| `data/footer.ts` | `types/footer.ts` | `footerlinks`, `footericons` | 4 nav links + 4 social icons |

---

## UI Components (`components/ui`)

Installed and configured via `components.json` (`base-lyra` style using `@base-ui/react` and `lucide-react`):

- `avatar.tsx` — Icon containers in Contact Us info cards.
- `badge.tsx` — Section eyebrow labels (`Popular Dishes`, `About Us`, `Testimonials`, `New Items`, `Contact Us`, `Offers`).
- `button.tsx` — Primary/secondary/ghost/outline buttons across CTAs, header, theme toggle, and cards.
- `card.tsx` — Container for Food, Menu, Testimonial, and Contact cards.
- `carousel.tsx` — Embla Carousel wrapper used in Hero and Testimonials.
- `dropdown-menu.tsx` — Responsive mobile navigation menu in Header.
- `separator.tsx` — Visual dividers in `FoodCard` and `Footer`.

---

## Static Assets

All photography is stored under `public/images/` in `.webp` format:

- **Hero carousel**: `dish-01.webp`, `dish-02.webp`, `dish-05.webp`
- **Popular dishes**: `grilled-herb-chicken.webp`, `classic-margherita-pizza.webp`, `spicy-shrimp-linguine.webp`, `chocolate-lava-cake.webp`
- **Fresh menu items**: `new-items-01.webp`, `new-items-02.webp`, `new-items-03.webp`
- **About & Contact**: `about-us.webp`, `contact-us-01.webp`
- **Offers bento grid**: `offers-image-01.webp`, `offers-image-02.webp`, `offers-image-03.webp`
- **Testimonial avatars**: `avatar-01.webp`, `avatar-02.webp`, `avatar-03.webp`

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open in your browser:**
   Visit [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with hot reload. |
| `npm run build` | Builds the application for production. |
| `npm run start` | Runs the compiled production server. |
| `npm run lint` | Runs ESLint checks across the codebase. |

---

## Deployment

This project is ready to deploy on [Vercel](https://vercel.com/new) with zero extra configuration:

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel and select `Bistro-App` as the root directory.
3. Keep the default build command (`npm run build`) and deploy.

---

## Future Enhancements

- Connect **"Book Table"**, **"Order Now"**, **"Claim Offer"**, and **"Full menu"** buttons to interactive modals/pages (reservation form, full menu catalog with category filters, shopping cart).
- Update mobile `DropdownMenuItem` click handler in `Header.tsx` to smoothly scroll to each item's own `navlink.path` instead of hardcoding `#about`.
- Update SEO metadata (`description` in `app/layout.tsx`) and align brand email (`info@seliziakitchen.com`) / copy strings with the **Bistro** brand.
- Add form validation and email/API integration for table reservations and contact inquiries.
- Add micro-animations on scroll (e.g., staggered card reveals) and skeleton loading states for images.

---

## Portfolio Project Details Content

Use the structured content below directly on your portfolio's **Project Details Page**:

### Basic Metadata
- **Project Title:** Bistro — Modern Restaurant Landing Page
- **Tagline / Subtitle:** A sleek, theme-aware culinary showcase built with Next.js 16, Tailwind CSS v4, and shadcn/ui.
- **Category:** Frontend Web Development / UI Engineering / Landing Page
- **Role:** Frontend Developer & UI Implementer
- **Tech Stack Tags:** `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `shadcn/ui`, `Base UI`, `Embla Carousel`, `next-themes`, `Lucide Icons`, `Tabler Icons`
- **Live Demo:** `<Add your deployed Vercel URL>`
- **Source Code:** `<Add your GitHub repository URL>`

### Short Summary (for Portfolio Card)
> A responsive, dark-mode-ready restaurant landing page featuring an autoplay hero carousel, scroll-spy navigation, customer review slider, bento-style promotional offers, and a clean type-safe data architecture built with Next.js 16, Tailwind CSS v4, and shadcn/ui.

### Full Project Overview
> **Bistro** is a modern, single-page restaurant website crafted to deliver an inviting digital dining experience across desktop, tablet, and mobile devices. Built on the Next.js 16 App Router with React 19 and TypeScript, the application blends a warm crimson-and-cream color system with crisp typography (**Outfit** for UI and headings, **Kaushan Script** for promotional offer accents) and full light/dark mode support.
>
> Rather than hardcoding markup and copy together, every section is driven by modular TypeScript data files and interfaces. From popular dishes and seasonal menu additions to verified-style guest reviews and contact details, the codebase is structured for effortless content updates and future backend integration.

### Objective / Problem & Solution
- **Problem:** Restaurant websites often suffer from cluttered layouts, slow unoptimized imagery, inconsistent mobile navigation, and hard-to-maintain static HTML.
- **Solution:** Built a fast, component-driven landing page with Next.js Image optimization (`.webp` assets), responsive CSS grid layouts, an intuitive mobile dropdown menu, live section scroll-spy highlighting, and a decoupled `data/` + `types/` architecture that makes updating menus, deals, or reviews trivial.

### Key Highlights & Features
- **Scroll-Spy Sticky Header:** Tracks the user's current viewport section with `IntersectionObserver` and dynamically highlights the active navigation pill.
- **Seamless Light & Dark Modes:** Powered by `next-themes` with custom Tailwind v4 CSS variables and perceptual `lab()` dark-mode tokens.
- **Dual Carousel Experiences:** Features an autoplay dish showcase in the Hero section (with interaction pause) and an arrow-navigable Testimonials slider.
- **Asymmetric Offers Bento Grid:** Showcases Lunch Deals, BOGO Specials, and Family Meals with hover zoom transitions and expressive script typography.
- **Floating Achievements Bar:** Highlights key restaurant milestones (`20+` years, `70+` dishes, `500+` monthly guests, `25` awards) overlaid cleanly on the About Us imagery.
- **Type-Safe Modularity:** Dedicated `types/` definitions and `data/` modules keep presentation components clean, reusable, and easy to scale.

### Engineering & Architecture Details
- **Component Library:** Adopted **shadcn/ui** (`base-lyra` style on `@base-ui/react`) with reusable primitives (`Avatar`, `Badge`, `Button`, `Card`, `Carousel`, `DropdownMenu`, `Separator`).
- **Styling Strategy:** Leveraged **Tailwind CSS v4** with `@theme inline` custom properties and a custom dark variant selector for consistent token usage across themes.
- **Performance:** Served all 17 photographic assets in `.webp` format through `next/image` and optimized font loading with `next/font/google`.
- **Responsive Design:** Designed mobile-first breakpoints (`max-sm`, `sm`, `md`, `lg`) covering 1- to 4-column grids, adaptive hero stacking, and a compact mobile navigation menu.

### Planned Next Steps (Case Study Roadmap)
- Add an interactive **Table Reservation modal/flow** with date, time, and party size selection.
- Build a dedicated **Full Menu page** with category filtering (Starters, Mains, Desserts, Drinks) and cart state.
- Connect the **Contact & Offer** actions to live API endpoints/email notifications.
- Polish mobile anchor scrolling so every dropdown item routes directly to its matching section ID.
