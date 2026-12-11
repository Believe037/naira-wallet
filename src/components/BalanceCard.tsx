import { formatNaira } from '../utils/money';
import { useLocalStorage } from '../hooks/useLocalStorage';

type BalanceCardProps = {
  balance: number | null;
};

export default function BalanceCard({ balance }: BalanceCardProps) {
  const [showBalance, setShowBalance] = useLocalStorage('showBalance', true);

  let displayBalance: string;

  if (balance === null) {
    displayBalance = '₦ ----';
  } else if (!showBalance) {
    displayBalance = '₦ ••••••';
  } else {
    displayBalance = formatNaira(balance);
  }

  return (
    <div className="balance-card">
      <div className="balance-card__top">
        <h2 className="balance-card__label">Available balance</h2>
        <button
          className="balance-card__toggle"
          type="button"
          onClick={() => setShowBalance((prev) => !prev)}
          aria-label={showBalance ? 'Hide balance' : 'Show balance'}
        >
          {showBalance ? '👁️' : '🙈'}
        </button>
      </div>
      <p className="balance-card__amount">{displayBalance}</p>
    </div>
  );
}
