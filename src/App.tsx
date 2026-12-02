import { useState } from 'react';
import BalanceCard from './components/BalanceCard';
import FilterTabs from './components/FilterTabs';
import type { Filter } from './components/FilterTabs';
import TransactionList from './components/TransactionList';
import { transactions } from './data/transactions';
import { getBalance, sortByNewest } from './utils/money';
import './App.css';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const USER_NAME = 'Believe';

function App() {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered =
    filter === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filter);

  const visibleTransactions = sortByNewest(filtered);

  return (
    <div className="app">
      <header className="greeting">
        <p className="greeting__label">{getGreeting()} 👋</p>
        <h1 className="greeting__name">{USER_NAME}</h1>
      </header>
      <BalanceCard balance={getBalance(transactions)} />
      <FilterTabs current={filter} onChange={setFilter} />
      <TransactionList transactions={visibleTransactions} />
    </div>
  );
}

export default App;
