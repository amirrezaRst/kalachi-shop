# Kalachi Shop

**Kalachi** is a full-stack e-commerce project focused on digital products and electronic devices. It is built with modern web technologies, with an emphasis on creating a clean, responsive, and user-friendly shopping experience.

The project provides product browsing, category management, shopping cart, user accounts, Zarinpal payments, order history, and an admin dashboard.

## Technology Stack

- **Next.js 16** (App Router, Turbopack) – React framework for building the application.
- **React 19** + **TypeScript** – For type safety and maintainable code.
- **PostgreSQL (Supabase)** – Relational database for storing application data.
- **Prisma 7** (`@prisma/adapter-pg`) – ORM for database access and migrations.
- **Supabase Auth & Storage** – Email/password authentication, role lookup (`public.user_roles`), and product image uploads (`product-images` bucket).
- **Tailwind CSS v4** + **shadcn/ui** – Styling and UI components.
- **Zustand** – Client-side cart state (persisted in `localStorage`).
- **Zarinpal** – Online payment gateway (currently running in sandbox mode).

## Requirements

- Node.js 20.9+ (tested with Node 22)
- A PostgreSQL database (e.g. a Supabase project)
- A Supabase project with:
  - Auth enabled (email/password)
  - Table `public.user_roles` (`id`, `role`) where `role` is `ADMIN` or `DEMO`
  - A storage bucket named `product-images` with public access for product images
- A Zarinpal merchant ID (sandbox or production)

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | Pooled PostgreSQL connection string used by the app at runtime |
| `DIRECT_URL` | Direct connection string used by Prisma migrations and seed scripts |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (anon) key |
| `SUPABASE_SECRET_KEY` | Server-only Supabase secret key (never expose to the browser) |
| `ZARINPAL_MERCHANT_ID` | Zarinpal merchant ID |
| `NEXT_PUBLIC_SITE_URL` | Public base URL of the app (used for Zarinpal callback URLs) |

## Getting Started

Install dependencies and generate the Prisma client:

```bash
npm install
npm run db:generate
```

Apply database migrations:

```bash
npm run db:migrate
```

Seed the initial categories and products (categories must be seeded first):

```bash
npm run db:seed
```

Start the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). To use a different port:

```bash
npm run dev -- -p 3005
```

> Note: if `NEXT_PUBLIC_SITE_URL` is changed, update it in `.env.local` as well so payment callbacks point to the right origin.

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Generate Prisma client and build the app for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate the Prisma client |
| `npm run db:migrate` | Create/apply Prisma migrations in development |
| `npm run db:seed:categories` | Seed categories from `src/data/categories.ts` |
| `npm run db:seed:products` | Seed products from `src/data/products.ts` |
| `npm run db:seed` | Run both category and product seeds in order |

## Project Structure

```text
src/
  app/
    (shop)/      Public storefront pages (home, products, categories, blog, ...)
    (user)/      Cart, checkout, login, account, payment result
    admin/       Admin dashboard (role-guarded)
    api/         REST route handlers (products, categories, orders, payment, ...)
  components/    UI components (product, cart, home, layout, ui, ...)
  data/          Static seed/demo data
  lib/           Prisma, Supabase clients, auth role helper, validations
  store/         Zustand stores (cart)
prisma/
  schema.prisma  Database schema
  migrations/    Prisma migrations
  seed-*.ts      Seed scripts
```

## Roles

Admin access is controlled by the `public.user_roles` table in Supabase:

- `ADMIN` – full access to the admin dashboard and mutations.
- `DEMO` – read-only preview of the admin dashboard.

Regular customers only need a Supabase Auth account; no row in `user_roles` is required.

## Payments

Checkout creates an order, reserves stock atomically, and redirects the user to Zarinpal. Payment verification is handled by `/api/payment/zarinpal/verify`. The gateway URLs currently point to the **Zarinpal sandbox**.

## UI Design Approach

I chose **shadcn/ui** over Material UI because of its flexibility and customization capabilities.

Its seamless integration with Tailwind CSS provides greater control over component styling and makes it easier to create a consistent, modern, and responsive user interface.
