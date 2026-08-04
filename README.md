# Neighbourhood — Café Website

_"Where every cup feels like home."_

A premium, animation-rich frontend for a fictional specialty café, built with React + TypeScript +
Tailwind CSS v4 + Framer Motion. This is a **frontend scaffold**: every page, component, and flow
works end-to-end against realistic mock data, but the backend integrations (Supabase, Razorpay,
Cloudinary, Resend) are stubbed so you can wire in real credentials when you're ready to go live.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

Requires Node 18+.

## Design system

- **Palette** — deep espresso ink, a refined clay/terracotta accent, sage green, warm paper
  background. Defined as CSS variables in `src/index.css` under `@theme` (Tailwind v4's CSS-first
  config — there's no `tailwind.config.js`).
- **Type** — Playfair Display (display), Inter (body), IBM Plex Mono (prices, labels, data —
  a deliberate "roast-date stamp" touch that ties back to the coffee-bag aesthetic).
- **Signature motif** — a hand-drawn line-art coffee cup with looping animated steam
  (`src/components/ui/SignatureArt.tsx`), plus a dotted "neighbourhood map route" divider used
  between sections instead of a generic gradient blob.
- **Dark mode** — class-based (`.dark` on `<html>`), toggled from the navbar and dashboard topbar,
  persisted to `localStorage`.

## Pages

| Route | Description |
|---|---|
| `/` | Home — video hero, animated stats, signature coffee, popular food, AI mood recommender, why-choose-us, testimonials marquee, gallery preview, reservation CTA |
| `/menu` | Full menu — search, category filters, sort, add-to-cart |
| `/story` | Our Story — timeline, mission/vision, team |
| `/gallery` | Masonry photo gallery |
| `/reservations` | Booking form (date/time/guests/request) with confirmation modal |
| `/order` | Cart review → checkout (delivery/pickup, payment method) → live order tracking |
| `/contact` | Map embed, hours, contact form |
| `/login` | Mock auth — log in with any email; include "admin" in the email to reach the dashboard |
| `/dashboard/*` | Admin SaaS dashboard — overview, orders, reservations, menu management, customers, gallery, reviews, analytics, coupons, settings |

## Architecture

```
src/
  components/
    ui/           Button, badges, rating stars, quantity selector, skeletons, signature art
    layout/       Navbar, Footer, loading screen, page transitions
    home/         Hero, stats, signature coffee, popular food, mood recommender, etc.
    menu/         Menu item card
    reservation/  Reservation form + confirmation modal
    order/        Cart drawer, checkout form, order tracking timeline
    dashboard/    Sidebar, topbar, stat cards, data table, status badges, charts
  pages/          One file per route; pages/dashboard/ for nested admin routes
  context/        ThemeContext, CartContext, AuthContext
  hooks/          useCountUp (animated stat numbers)
  data/           Mock data — menu, gallery, testimonials, team, orders, reservations, coupons, reviews
  lib/            aiRecommend.ts — rule-based stand-in for the AI recommendation features
  types/          Shared TypeScript interfaces
```

## What's mocked (and how to make it real)

This scaffold is fully interactive on the frontend, but nothing here talks to a real backend yet.
Everything below is intentionally stubbed so the UI can be exercised without external credentials:

- **Auth** (`src/context/AuthContext.tsx`) — accepts any email/password and treats an email
  containing "admin" as an admin. Replace with Supabase Auth:
  `supabase.auth.signInWithPassword({ email, password })`.
- **Database** — all content in `src/data/*.ts` is static mock data. Replace with Supabase
  Postgres queries (`supabase.from('menu_items').select()`, etc.) and swap the mock arrays for
  fetched data plus loading/error states.
- **Payments** (`src/components/order/CheckoutForm.tsx`) — the payment-method picker is UI only.
  Wire it to Razorpay Checkout from a small Express endpoint that creates an order and verifies
  the signature server-side.
- **Media** — menu, gallery, and team images are placeholder Unsplash URLs. Swap for
  Cloudinary-hosted assets and update `src/data/*.ts`.
- **Email** — the contact form and reservation confirmation only update local UI state. Wire the
  contact form to a Resend API call from a small backend route.
- **AI features** (`src/lib/aiRecommend.ts`) — "AI Coffee Recommendation" and "AI Food Pairing" are
  implemented as a deterministic, rule-based scorer so they work with zero setup. To make them
  genuinely AI-powered, send the user's mood/order history to the Anthropic API and ask for a
  ranked list of menu item ids back as JSON — the scoring function's signature is designed to be
  a drop-in swap.
- **AI Chat Assistant** — not yet built in this pass; the mood recommender on the home page covers
  the "personalized suggestions" requirement for now. A chat widget is a natural next addition
  once a backend endpoint exists to proxy requests to Claude.

## Notes on scope

The original brief also called for a Node/Express backend, Supabase project, Razorpay account,
Resend domain, and Vercel deployment. Those all require real credentials and infrastructure
decisions that only you can make (which Supabase project, which Razorpay keys, custom domain,
etc.), so they're intentionally left as clearly-marked integration points above rather than
guessed at. Happy to build out any one of them next — the Express API layer, the Supabase schema
and RLS policies, or the Razorpay order-creation endpoint — once you tell me which to prioritize.
