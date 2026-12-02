# Naira Wallet

A mobile-first wallet dashboard built with **React** and **TypeScript**, inspired by Nigerian fintech apps.

🔗 **Live demo:** https://naira-wallet-believe.netlify.app

<img src="docs/screenshot.png" alt="Naira Wallet screenshot" width="320" />

## Features

- Available balance calculated from transaction history
- Show/hide balance toggle (privacy mode)
- Filter transactions: All, Money In, Money Out
- Transactions sorted newest first, with human-friendly dates
- Accurate naira formatting (₦1,250.00)
- Time-based greeting
- Mobile-first, accessible UI (keyboard focus states, ARIA labels, 44px touch targets)

## Tech stack

- React 19 + TypeScript
- Vite
- CSS (custom properties, BEM naming)
- ESLint + Prettier

## Getting started

```bash
git clone https://github.com/Believe037/naira-wallet.git
cd naira-wallet
npm install
npm run dev
```

## Project structure

```
src/
  components/   UI components (BalanceCard, FilterTabs, TransactionList, TransactionItem)
  data/         Sample transaction data
  utils/        Money and date helpers
  types.ts      Shared TypeScript types
```

## What I learned

- **Money is stored in kobo, not naira**. Computers store numbers in binary, and decimals like 0.1 can't be stored exactly (like 1/3 in decimal), so 0.1 + 0.2 gives 0.30000000000000004. Whole numbers are always exact, so I store ₦150,000 as 15,000,000 kobo and only convert to naira for display.

- **I would not store visible list** in a state since it can be derived from already existing state. This allows less code and fewer errors, also syncing it with a useEffect causes an extra render.

- **`Record<Filter, string>`** protects the tab labels. It requires a label for every filter. If I add a new type like 'pending' and forget its label, the build fails, so the mistake is caught before it reaches users.

- **What was hard:**  A blue ring appeared on the active tab. It came from Vite's default index.css. "I kept it for keyboard users with :focus-visible".

## Roadmap

- [ ] Fetch transactions from an API with loading and error states
- [ ] Send Money form with validation and a confirmation step
- [ ] Multiple pages with React Router
- [ ] Unit tests with Vitest
