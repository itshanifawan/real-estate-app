

<img width="1536" height="1024" alt="ChatGPT Image Aug 21, 2026, 02_27_07 PM" src="https://github.com/user-attachments/assets/e267ddaa-8ada-4238-b63b-85c322912d4e" />
<img width="1536" height="1024" alt="ChatGPT Image Aug 21, 2026, 02_22_17 PM" src="https://github.com/user-attachments/assets/71aa4d19-030c-471c-a00b-8307a96c507d" />


<img width="1536" height="1024" alt="ChatGPT Image Aug 21, 2026, 02_13_59 PM" src="https://github.com/user-attachments/assets/bef93136-61f0-496d-898c-205926c5269a" />


# Hanif — Real Estate Admin Dashboard

Next.js 14 (App Router) + TypeScript + Tailwind CSS admin dashboard for a real-estate business.

## Features

- **Overview dashboard** — KPI cards, revenue trend chart, inventory-by-type chart, recent listings & fresh leads
- **Listings** — property grid with status filters (Active/Pending/Sold/Draft), price, beds/baths/area, agent, quick actions
- **Leads** — kanban-style pipeline (New → Contacted → Tour Scheduled → Offer Made → Closed)
- **Agents** — agent cards with rating, listings count, deals closed, contact info
- **Transactions** — full transaction table with buyer/seller, amount, commission, status
- **Settings** — agency profile form + notification preferences

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js 14 App Router, TypeScript
- Tailwind CSS (custom design tokens — see `tailwind.config.ts`)
- Recharts for charts
- lucide-react for icons
- Mock data lives in `src/data/mock.ts` — swap with real API/database calls when ready

## Next steps to make it production-ready

1. Replace `src/data/mock.ts` with real API calls (e.g. via Prisma + PostgreSQL, or a headless CMS)
2. Add authentication (NextAuth.js recommended) — currently there's no login gate
3. Wire up the "New Listing" button and edit/delete icons to real forms + API routes
4. Add pagination/search to the Listings and Transactions tables
5. Add role-based access (Admin / Agent) if agents should have restricted views
