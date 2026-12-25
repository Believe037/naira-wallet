import { useEffect, useState } from 'react';
import BalanceCard from './components/BalanceCard';
import FilterTabs from './components/FilterTabs';
import type { Filter } from './components/FilterTabs';
import TransactionList from './components/TransactionList';
// import { transactions } from './data/transactions';
import { getBalance, sortByNewest } from './utils/money';
import './App.css';
import type { Transaction } from './types';
import { fetchTransactions } from './api/transactions';
import SendMoneyForm from './components/SendMoneyForm';
import BankBadge from './components/BankBadge';
import AmountPicker from './components/AmountPicker';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const USER_NAME = 'Believe';

function App() {
  const [filter, setFilter] = useState<Filter>('all');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);
  const [showSendMoneyForm, setShowSendMoneyForm] = useState<boolean>(false);

  useEffect(() => {
    let ignore = false;

    const loadTransactions = async () => {
      try {
        const data = await fetchTransactions();
        if (!ignore) setTransactions(data);
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error ? err.message : 'An unknown error occurred',
          );
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    loadTransactions();

    return () => {
      ignore = true; // cleanup: "I'm being thrown away, ignore my results"
    };
  }, [attempt]);

  const filtered =
    filter === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filter);

  const visibleTransactions = sortByNewest(filtered);

  const balance = isLoading || error ? null : getBalance(transactions);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setAttempt((prev) => prev + 1);
  }

  return (
    <div className="app">
      <header className="greeting">
        <p className="greeting__label">{getGreeting()} 👋</p>
        <h1 className="greeting__name">{USER_NAME}</h1>
      </header>
      {/* <BankBadge bankName="GTBank" isVerified={true} /> */}
      {/* <BankBadge bankName="OPay" /> */}
      {/* <AmountPicker /> */}
      <BalanceCard balance={balance} />
      <button
        type="button"
        className="send-toggle"
        onClick={() => setShowSendMoneyForm((prev) => !prev)}
      >
        {showSendMoneyForm ? '✕ Close' : '↗ Send money'}
      </button>
      {showSendMoneyForm && (
        <SendMoneyForm balanceInKobo={getBalance(transactions)} />
      )}
      <FilterTabs current={filter} onChange={setFilter} />

      {isLoading ? (
        <p>Loading transactions…</p>
      ) : error ? (
        <div className="error-box">
          <p role="alert">{error}</p>
          <button className="retry-button" type="button" onClick={handleRetry}>
            Retry
          </button>
        </div>
      ) : (
        <TransactionList transactions={visibleTransactions} />
      )}
    </div>
  );
}

export default App;
