# Naira Wallet

A mobile-first wallet dashboard built with **React** and **TypeScript**, inspired by Nigerian fintech apps.

🔗 **Live demo:** https://YOUR-SITE-NAME.netlify.app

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

- **Amounts are stored in kobo, not naira.** Computers can't represent decimals
  like 0.1 exactly (0.1 + 0.2 gives 0.30000000000000004), so money maths on
  decimals drifts. Whole numbers don't, so I store ₦150,000 as 15,000,000 kobo,
  add and subtract integers, and only convert to naira when displaying it
  (`formatNaira`).

- **The visible list is derived, not stored in state.** The only state is the
  selected `filter`. The filtered and sorted list is calculated from
  `transactions` + `filter` on every render. Storing it in its own state would
  create two sources of truth that I'd have to keep in sync (and a `useEffect`
  to do it), and they could go out of date. Calculating it means it can never
  be wrong.

- **`Record<Filter, string>` makes TypeScript protect the labels.** It requires
  an entry for every value in the `Filter` type. If I add a new filter such as
  `'pending'` and forget its label, or mistype a key, the code won't compile.
  So the compiler catches the mistake instead of the UI showing a blank tab.

- **`What was hard` - A blue ring appeared on the active tab. It came from Vite's default index.css (the focus outline), not my own styles.

## Roadmap

- [ ] Fetch transactions from an API with loading and error states
- [ ] Send Money form with validation and a confirmation step
- [ ] Multiple pages with React Router
- [ ] Unit tests with Vitest