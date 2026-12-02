

export type TransactionType = 'credit' | 'debit';

export type Transaction = {
    id: string;
    type: TransactionType;
    amount: number;
    date: string;
    description: string;
}