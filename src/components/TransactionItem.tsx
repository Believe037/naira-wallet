import type { Transaction } from '../types';
import { formatNaira } from '../utils/money';
import { formatDate } from '../utils/date';

export type TransactionItemProps = {
  transaction: Transaction;
};

export default function TransactionItem({ transaction }: TransactionItemProps) {
  const isCredit = transaction.type === 'credit';

  return (
    <li className="tx">
      <div className="tx__info">
        <p className="tx__desc">{transaction.description}</p>
        <p className="tx__date">{formatDate(transaction.date)}</p>
      </div>
      <p
        className={`tx__amount ${isCredit ? 'tx__amount--credit' : 'tx__amount--debit'}`}
      >
        {isCredit ? '+' : '-'}
        {formatNaira(transaction.amount)}
      </p>
    </li>
  );
}
