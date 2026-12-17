# Maa Paint House — Paint & Accessories Catalogue Platform

**Business:** Maa Paint House  
**Location:** Bichhua, Chhindwara, Madhya Pradesh, India  
**Tagline:** *Colours That Make a Home.*

A production-ready full-stack paint shop catalogue and WhatsApp enquiry platform built as a clean modular monolith with React, TypeScript, Tailwind CSS, Spring Boot, Flyway, H2 (local default), and MySQL (Docker/production profile).

---

## Key Features

### Customer Website
- **Homepage:** Top shop info bar, sticky responsive navigation, house-and-roller brand logo, hero section, category showcase, featured products, paint brands, trending wall colours, embedded colour visualizer, store benefits, offers, and Google Maps contact section.
- **Branded Product Catalogue:** Verified initial catalogue covering **Asian Paints** (primary featured range), **Berger Paints**, **Kansai Nerolac**, **Dulux**, **Indigo Paints**, **JSW Paints**, **Birla White**, **JK Cement WallMaxX**, **Dr. Fixit**, and **12 Painting Accessory types** (brushes, rollers, extension rods, trays, masking tape, sandpaper, putty blades, scrapers, thinners, turpentine oil, spray guns, wood polish).
- **Dedicated Brand & Category Pages:** Filterable by brand, category, paint type, interior/exterior usage, finish, packaging size, and stock availability, with "Contact for Price" and "Enquire Availability" workflows until the store confirms prices and stock.
- **Product Details Page:** Gallery, packaging size selector, technical specs (surface suitability, finish, coverage, application instructions), official manufacturer reference link, related products, and prefilled WhatsApp enquiry.
- **Interactive Colour Visualizer:** Architectural SVG room & exterior scenes (Living Room, Bedroom, Home Exterior) with accent/main wall colour switching, HEX/code display, and approximate-preview disclaimer.
- **Paint Quantity Calculator:** Computes estimated litres from wall dimensions, wall count, coats, door/window deductions, and product coverage presets.
- **Bilingual Support:** English & Hindi (`हिंदी`) language switcher.

### Owner Admin Dashboard (`/admin`)
- Protected with Spring Security + JWT + BCrypt.
- Live store metrics (products, categories, brands, stock breakdown, enquiries).
- Full CRUD for products, packaging variants (sizes/prices/stock), product photo upload, brands (including toggleable Authorized Dealership badge), categories, promotional offers, enquiry statuses, and shop contact/WhatsApp/Google Maps settings.

---

## Local Development Setup

### 1. Backend (Spring Boot + H2 Default Database)
The backend uses an **H2 file database** (`./data/maapainthouse`) by default with Flyway migrations (`V1__init_schema.sql` & `V2__seed_initial_catalogue.sql`), so no external MySQL setup is needed to run locally.

> **Environment Note:** Configured for Java 17 (`pom.xml`) and compatible with Java 21 runtimes (Docker/CI).

```bash
cd backend
# Configure admin credentials via environment variables before starting:
export ADMIN_USERNAME=admin
export ADMIN_PASSWORD=your-secure-password
export JWT_SECRET=your-32-char-minimum-random-jwt-secret

mvn spring-boot:run
```
- API Base: `http://localhost:8080/api/v1`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- H2 Console: `http://localhost:8080/h2-console`

### 2. Frontend (React + Vite + Tailwind)
```bash
cd frontend
npm install
npm run dev
```
- App URL: `http://localhost:5173`
- Proxies `/api` and `/uploads` to `http://localhost:8080`.

---

## Docker & MySQL Deployment

1. Copy `.env.example` to `.env` and fill in strong credentials (`DB_PASSWORD`, `MYSQL_ROOT_PASSWORD`, `JWT_SECRET`, `ADMIN_PASSWORD`).
2. Start the full stack (MySQL 8.4 + Spring Boot + Nginx Frontend):
```bash
docker compose up --build -d
```

---

## Assumptions, Configurable Details & Next Steps
- **Phone, WhatsApp, and Store Address:** Configured with safe placeholders (`+91-00000-00000`) until the shop owner updates real numbers and Google Maps links in **Admin Dashboard → Business Settings**.
- **Pricing & Local Stock:** All seeded products default to `ENQUIRE_AVAILABILITY` with `null` prices (`Contact for Price`) so no unverified prices or stock claims are shown.
- **Authorized Dealership Badges:** `authorizedDealer` is `false` by default for all brands and should only be enabled in Admin Dashboard for confirmed official dealerships.
- **E-commerce Extensibility:** Cart/checkout is intentionally omitted; `product_variants` already models SKU sizes, prices (`DECIMAL(12,2)`), and stock quantities for future expansion.
