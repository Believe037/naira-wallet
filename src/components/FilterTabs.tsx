import type { TransactionType } from '../types';

export type Filter = 'all' | TransactionType;

export type FilterTabsProps = {
  current: Filter;
  onChange: (filter: Filter) => void;
};

export default function FilterTabs({ current, onChange }: FilterTabsProps) {
  const filters: Filter[] = ['all', 'credit', 'debit'];
  const labels: Record<Filter, string> = {
    all: 'All',
    credit: 'Money In',
    debit: 'Money Out',
  };

  return (
    <div className="tabs">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={`tab ${current === filter ? 'tab--active' : ''}`}
          type="button"
          aria-pressed={current === filter}
        >
          {labels[filter]}
        </button>
      ))}
    </div>
  );
}
