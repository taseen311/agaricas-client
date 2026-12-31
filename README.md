# Agaricas Cloud Kitchen (CaterPro Platform)

**Agaricas Cloud Kitchen** is a full-stack online catering service management platform built for events such as weddings, corporate meetings, birthdays, outdoor events, and family gatherings. It connects **Customers**, **Catering Managers**, and **Administrators** through role-based dashboards, transparent fixed-price packages, a **Pay After Service Completion** payment workflow powered by SSLCOMMERZ, and an AI Catering Assistant powered by Gemini.

> **Live Client URL:** https://agaricas-clientagaricas-cloud-kitch.vercel.app/  
> **Live Server URL:** https://agaricas-server.vercel.app/  
> **Client Repository:** _Add client GitHub URL here_  
> **Server Repository:** _Add server GitHub URL here_

---

## Key Features

- **Role-Based Authentication & Authorization (RBAC)**
  - Powered by **Better Auth** with the **MongoDB Adapter** and **JWT Plugin**
  - Email/Password registration & login + Google OAuth sign-in
  - Express backend verifies JWTs via Better Auth JWKS (`jose`)
  - Protected dashboards for **Customer**, **Catering Manager**, and **Admin**
- **Advanced Package Discovery (`/packages`)**
  - Server-side search, category filtering, min/max price range filtering, sorting (Low→High / High→Low), and pagination
  - Detailed package view (`/packages/[id]`) with included menu items and live guest-count estimate
- **End-to-End Booking Workflow**
  - Server-side total calculation (`pricePerPerson × guests`) — prevents client-side price manipulation
  - Strict status transitions: `pending → confirmed → preparing → in_progress → completed` (or `rejected` / customer `cancelled`)
- **Pay After Service Completion (SSLCOMMERZ)**
  - Customers pay only after a booking is marked `completed`
  - Server-side gateway validation, unique transaction IDs, and duplicate-payment protection
- **AI Catering Assistant**
  - Floating conversational assistant backed by the **Gemini API** on the server
  - Grounded strictly in real package data from MongoDB (never invents prices or availability)
- **MongoDB Aggregation Analytics (`/api/analytics/*`)**
  - Backend aggregation pipelines for total bookings, monthly revenue, status distribution, popular packages, and completed bookings awaiting payment
- **Complete Public & Error Pages**
  - Home, Catering Packages, Package Details, About Us (`/about`), Contact (`/contact`), Login/Register (`/login`), Booking (`/booking`), Custom 404 (`not-found.jsx`), Unauthorized (`/unauthorized`), Error Boundary (`error.jsx`), and Loading UI (`loading.jsx`)

---

## Tech Stack & Key NPM Packages

### Client (`agaricas-client`)
- `next` (`16.5.3` — App Router, Cache Components, Turbopack)
- `react` & `react-dom` (`19.3.1`)
- `tailwindcss` (`4.3.3`) & `@tailwindcss/turbopack`
- `better-auth` & `@better-auth/mongo-adapter`
- `mongodb`
- `motion` (Framer Motion)
- `gsap` & `@gsap/react`
- `lenis`
- `lucide-react`

### Server (`agaricas-server`)
- `express` (`4.21.2`)
- `mongodb` (`6.22.0`)
- `jose` (`6.3.1` — JWKS JWT verification)
- `cors`, `dotenv`
- `better-auth`, `@better-auth/mongo-adapter`

---

## Environment Variables

### Client (`.env.local`)
See [`.env.example`](./.env.example). Required variables:
- `MONGODB_URI`
- `DB_NAME`
- `BETTER_AUTH_URL`
- `BETTER_AUTH_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_APP_URL` (for production origin trust)

### Server (`../agaricas-server/.env`)
See `../agaricas-server/.env.example`. Required variables:
- `PORT`
- `MONGODB_URI`
- `DB_NAME`
- `CLIENT_URL` (comma-separated allowed origins for CORS)
- `SERVER_URL`
- `AUTH_JWKS_URL`
- `AUTH_ISSUER`
- `BETTER_AUTH_URL`
- `GEMINI_API_KEY`
- `SSLCOMMERZ_STORE_ID`
- `SSLCOMMERZ_STORE_PASSWORD`
- `SSLCOMMERZ_IS_LIVE`

---

## Local Development

```bash
# 1. Start the server
cd agaricas-server
npm install
npm run seed   # optional: seed catering packages
npm run dev

# 2. Start the client
cd agaricas-client
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```
