import { Transaction } from '@/interfaces';

export const groupTransactionByDate = (transactions: Transaction[]) => {
  const result: Record<string, Transaction[]> = {};

  for (const transaction of transactions) {
    const key = new Date(transaction.date).toDateString();

    if (!result[key]) {
      result[key] = [];
    }

    result[key].push(transaction);
  }

  return Object.entries(result).sort(
    ([a], [b]) => new Date(a).getTime() - new Date(b).getTime(),
  );
};
