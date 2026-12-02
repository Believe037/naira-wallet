import type { Transaction, TransactionType } from '../types';

export function formatNaira(amount: number): string {
  const formatted = new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount / 100);

  return `₦${formatted}`;
}

export function getTotalByType(
  transactions: Transaction[],
  type: TransactionType,
): number {
  return transactions
    .filter((t) => t.type === type)
    .reduce((total, t) => total + t.amount, 0);
}

export function getBalance(transactions: Transaction[]): number {
  return (
    getTotalByType(transactions, 'credit') -
    getTotalByType(transactions, 'debit')
  );
}

export function sortByNewest(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => b.date.localeCompare(a.date));
}
