import { useState } from 'react';
import { formatNaira } from '../utils/money';

type BalanceCardProps = {
  balance: number;
};

export default function BalanceCard({ balance }: BalanceCardProps) {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="balance-card">
      <div className="balance-card__top">
        <h2 className="balance-card__label">Available balance</h2>
        <button
          className="balance-card__toggle"
          onClick={() => setShowBalance((prev) => !prev)}
          aria-label={showBalance ? 'Hide balance' : 'Show balance'}
        >
          {showBalance ? '👁️' : '🙈'}
        </button>
      </div>
      <p className="balance-card__amount">
        {showBalance ? formatNaira(balance) : '₦ ••••••'}
      </p>
    </div>
  );
}
