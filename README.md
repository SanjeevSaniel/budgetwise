# Mintly — Personal Finance Tracker

Mintly is a small but complete personal finance tracker built as a Next.js 16 assignment project. You can log your income and expenses, see your balance update in real time, filter everything by month, and get a visual breakdown of where your money is going.

The goal was not to build the biggest app possible — it was to get every Next.js concept right. Every page uses a deliberate rendering strategy, the API is properly structured, forms use Server Actions, and the database is real (Neon PostgreSQL via Prisma).

---

## What the app does

- Log income and expenses with a title, amount, category, date, and optional note
- See a live dashboard with your balance, income, expenses, and savings rate
- View all transactions in a filterable, sortable, paginated table
- Filter the entire app by month using the picker in the header
- Check the Reports page for monthly trends, category breakdowns, and savings health
- Add, edit, and delete transactions with instant feedback (no page reloads)

---

## Tech stack

| What | Tool |
|------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Database | Neon (PostgreSQL) |
| ORM | Prisma 7 |
| UI components | shadcn/ui (Base UI) |
| Styling | Tailwind CSS v4 |
| Charts | Recharts via shadcn chart |
| Notifications | react-hot-toast |
| Icons | Lucide React |
| Font | Outfit (Google Fonts) |

---

## How to run it locally

**Step 1 — Clone and install dependencies**

```bash
git clone https://github.com/SanjeevSaniel/mintly.git
cd mintly
npm install
```

**Step 2 — Set up your environment variables**

```bash
cp .env.example .env
```

Open `.env` and paste your Neon database connection string. Get it from [console.neon.tech](https://console.neon.tech) → your project → Connection string.

```env
DATABASE_URL='postgresql://user:password@ep-xxx.neon.tech/neondb?sslmode=require'
```

**Step 3 — Set up the database**

```bash
# Generate the Prisma client
npm run db:generate

# Push the schema to your Neon database
npm run db:push

# (Optional) Load sample transactions for Jan–Jun 2026
npm run db:seed
```

**Step 4 — Start the dev server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you should see the landing page.

---

## Environment variables

| Variable | What it is |
|----------|------------|
| `DATABASE_URL` | Your Neon PostgreSQL connection string |

Only one variable is needed. Copy `.env.example` to `.env` and fill it in.

---

## Database setup

This project uses [Neon](https://neon.tech) — a free serverless PostgreSQL. Sign up, create a project, copy the connection string, and you're done. No local database installation needed.

```bash
npm run db:push     # creates the tables
npm run db:seed     # loads 54 sample transactions (Jan–Jun 2026)
npm run db:studio   # opens Prisma Studio to browse data
```

### Data model

```
Transaction
  id          String   (auto-generated)
  title       String
  amount      Float
  type        String   ("income" or "expense")
  category    String
  description String?  (optional)
  date        DateTime
  createdAt   DateTime
  updatedAt   DateTime
```

---

## Pages and routes

| Route | What's on it |
|-------|-------------|
| `/` | Landing page — static, built at compile time |
| `/dashboard` | Live balance dashboard — server-rendered on every visit |
| `/transactions` | Full transaction list with filters, sort, and pagination |
| `/reports` | Charts and category breakdown — refreshes every 60 seconds |

---

## API routes

All responses follow this shape:

```json
{ "success": true, "data": { ... }, "message": "..." }
{ "success": false, "error": "Something went wrong" }
```

| Method | Endpoint | What it does |
|--------|----------|-------------|
| GET | `/api/transactions` | List transactions (supports `?type=`, `?category=`, `?limit=`) |
| POST | `/api/transactions` | Create a new transaction |
| GET | `/api/transactions/:id` | Get one transaction by ID |
| PUT | `/api/transactions/:id` | Replace a transaction completely |
| PATCH | `/api/transactions/:id` | Update specific fields on a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |
| GET | `/api/summary` | Get total income, expenses, and balance |

---

## Server Actions

Server Actions live in `src/lib/actions.ts` and are marked with `"use server"`.

| Action | What it does | Why an Action and not an API call |
|--------|-------------|----------------------------------|
| `addTransaction` | Creates a transaction from form data | Form submits directly to the server — no `fetch()` needed on the client |
| `updateTransaction` | Updates an existing transaction | Same reason — the edit dialog submits a form |
| `deleteTransaction` | Deletes a transaction by ID | Triggered by a button click; the server handles it and revalidates the page |

After each action, `revalidatePath()` is called so the dashboard, transactions, and reports pages all update automatically.

**The difference between Server Actions and API routes in this project:**

- **Server Actions** are for UI-triggered mutations — forms, dialogs, buttons. The user does something, the server responds, the page refreshes. No manual fetch.
- **API routes** are for external access and explicit data retrieval — useful for testing with curl, building integrations, or fetching filtered data from a client component.

---

## Rendering strategies

| Page | Strategy | Why |
|------|----------|-----|
| `/` (landing) | **SSG** — `export const dynamic = "force-static"` | Pure marketing content. Never changes, so it should be pre-built and cached forever. |
| `/dashboard` | **SSR** — `export const dynamic = "force-dynamic"` | Your balance must be accurate right now. Caching even for a few seconds would show wrong numbers. |
| `/transactions` | **SSR** — `export const dynamic = "force-dynamic"` | Adding a transaction should show up immediately on the next page load. |
| `/reports` | **ISR** — `export const revalidate = 60` | Aggregate reports don't need to be perfectly fresh every second. A 60-second cache means less database load without meaningfully stale data. |

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout — font, theme provider, toast
│   ├── page.tsx                      # Landing page (SSG)
│   ├── globals.css                   # Tailwind config, custom scrollbar, animations
│   ├── (app)/
│   │   ├── layout.tsx                # App shell — sidebar + header + main
│   │   ├── dashboard/
│   │   │   ├── page.tsx              # Dashboard (SSR)
│   │   │   └── loading.tsx           # Skeleton shown while page loads
│   │   ├── transactions/
│   │   │   ├── page.tsx              # Transactions page (SSR)
│   │   │   └── loading.tsx
│   │   └── reports/
│   │       ├── page.tsx              # Reports (ISR)
│   │       └── loading.tsx
│   └── api/
│       ├── transactions/
│       │   ├── route.ts              # GET (list), POST (create)
│       │   └── [id]/route.ts         # GET, PUT, PATCH, DELETE
│       └── summary/route.ts          # GET aggregate stats
├── components/
│   ├── app-sidebar.tsx               # Collapsible sidebar with M logo
│   ├── app-header.tsx                # Sticky header with page title + month filter
│   ├── month-filter.tsx              # Month picker popover (Jan–current month)
│   ├── theme-provider.tsx            # next-themes wrapper
│   ├── theme-toggle.tsx              # Light/dark toggle button
│   ├── transaction-form.tsx          # Add/edit form — uses Server Actions
│   ├── edit-transaction-dialog.tsx   # Dialog wrapping the form for edits
│   ├── delete-transaction-button.tsx # Delete with confirmation alert
│   ├── transactions-table.tsx        # Full client-side table with filters + pagination
│   ├── charts/
│   │   ├── monthly-chart.tsx         # Area chart — income vs expenses by month
│   │   ├── income-expense-pie.tsx    # Donut chart — overall split with legend
│   │   ├── category-chart.tsx        # Horizontal bars — spending by category
│   │   ├── spending-bar.tsx          # Vertical bars — top 6 expense categories
│   │   └── savings-radial.tsx        # Radial gauge — savings rate health
│   └── ui/                           # shadcn/ui components (Base UI)
├── lib/
│   ├── actions.ts                    # Server Actions ("use server")
│   ├── db.ts                         # Prisma client singleton
│   ├── types.ts                      # Shared TypeScript types
│   ├── utils.ts                      # cn(), formatCurrency(), formatDate()
│   ├── category-colors.ts            # Color palette for 14 transaction categories
│   └── month-filter.ts               # Converts ?month=YYYY-MM to a Prisma where clause
├── proxy.ts                          # Next.js 16 proxy (adds security headers)
└── generated/prisma/                 # Auto-generated by `prisma generate`
prisma/
├── schema.prisma                     # Database schema
├── seed.ts                           # 54 sample transactions across 6 months
└── migrations/                       # Migration history
```

---

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server

npm run db:generate  # Regenerate Prisma client after schema changes
npm run db:push      # Push schema to database (no migration file)
npm run db:migrate   # Run migrations (creates migration files)
npm run db:seed      # Load sample data
npm run db:studio    # Open Prisma Studio GUI
```

---

## Concepts covered from class

**Routing**
- File-based routing with the App Router
- Route groups — `(app)` groups dashboard/transactions/reports under a shared layout without affecting the URL
- Dynamic segments — `[id]` for the transaction API routes
- Multiple layouts — root layout (fonts, providers) and app layout (sidebar, header)

**Rendering strategies**
- SSG with `force-static` — landing page pre-built at deploy time
- SSR with `force-dynamic` — dashboard and transactions always fresh
- ISR with `revalidate = 60` — reports page cached and rebuilt every minute

**Server Actions**
- `"use server"` directive on the actions file
- `FormData` received directly — no JSON serialisation needed
- `revalidatePath()` called after mutations to refresh cached pages
- `useTransition()` on the client to show pending state without blocking the UI

**API routes**
- Route handlers in `route.ts` files
- All four HTTP methods — GET, POST, PUT/PATCH, DELETE
- Structured response format with `success`, `data`, and `error` fields
- Proper status codes (201 for create, 404 for not found, 400 for bad input, 500 for server errors)

**Database**
- Prisma 7 ORM with Neon PostgreSQL
- Connection via `PrismaNeon` adapter (serverless-compatible)
- Singleton pattern to avoid creating too many connections during hot reloads
- `prisma.config.ts` for connection URL (Prisma 7 no longer uses schema.prisma for this)

**Other Next.js features**
- `loading.tsx` — automatic loading skeletons between navigations
- `metadata` exports for page titles (`"Dashboard — Mintly"` pattern)
- `async params` — awaiting `searchParams` in page components (Next.js 16 requirement)
- `proxy.ts` — Next.js 16's replacement for `middleware.ts`, adds security headers

---

## Assumptions and limitations

- No authentication — this is a single-user app for learning purposes
- Currency is fixed to Indian Rupees (₹)
- Neon requires a free account; there is no local database fallback
- The month filter only goes back to January 2026 (where the seed data starts)
