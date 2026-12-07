
import type { Transaction } from '../types';
import  { transactions } from '../data/transactions';

export function fetchTransactions(): Promise<Transaction[]> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.3) {
                reject(new Error('Failed to fetch. Network Error, check connection '));
            } else {
                resolve(transactions);
            }
        }, 1500);
    });
}
