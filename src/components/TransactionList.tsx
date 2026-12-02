import type { Transaction } from '../types';
import TransactionItem from './TransactionItem';

type TransactionListProps = {
  transactions: Transaction[];
};

export default function TransactionList({
  transactions,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return <p className="tx-empty">No transactions found.</p>;
  }

  return (
    <ul className="tx-list">
      {transactions.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </ul>
  );
}
