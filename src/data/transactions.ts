import type { Transaction } from "../types";

export const transactions: Transaction[] = [
  {
    id: "tx_1",
    type: "credit",
    amount: 15000000,
    description: "Salary",
    date: "2026-11-12",
  },
  {
    id: "tx_2",
    type: "debit",
    amount: 2500000,
    description: "Groceries",
    date: "2026-11-12",
  },
  {
    id: "tx_3",
    type: "debit",
    amount: 1000000,
    description: "Data bundle",
    date: "2026-11-13",
  },
  {
    id: "tx_4",
    type: "credit",
    amount: 4500000,
    description: "Freelance payout",
    date: "2026-11-15",
  },
  {
    id: "tx_5",
    type: "debit",
    amount: 6500000,
    description: "Transfer for Tunde",
    date: "2026-11-17",
  },
  {
    id: "tx_6",
    type: "credit",
    amount: 1500000,
    description: "POS Deposit",
    date: "2026-11-19",
  },
];
