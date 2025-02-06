import { Transaction } from '@/interfaces';
import { groupTransactionByDate } from '../transactions';

describe('groupTransactionByDate', () => {
  it('should group transactions by date and sort them in descending order', () => {
    const transactions: Transaction[] = [
      {
        id: '1',
        type: 'DEPOSIT',
        date: '2023-10-01T10:00:00Z',
        sourceAsset: { id: '1', symbol: 'BTC', image: undefined, amount: 1 },
        destinationAsset: {
          id: '2',
          symbol: 'ETH',
          image: undefined,
          amount: 2,
        },
        sourceEvmAddress: '0x123',
        sourceSolanaAddress: 'solana123',
        destinationAddress: '0x456',
        feeInDestinationAsset: 0.1,
        feeInSourceAsset: 0.1,
        feeInUsd: 10,
        status: 'completed',
        txs: [{ txHash: 'hash1', chainId: '1' }],
        points: 10,
      },
      {
        id: '2',
        type: 'SWAP',
        date: '2023-10-02T10:00:00Z',
        sourceAsset: { id: '1', symbol: 'BTC', image: undefined, amount: 1 },
        destinationAsset: {
          id: '2',
          symbol: 'ETH',
          image: undefined,
          amount: 2,
        },
        sourceEvmAddress: '0x123',
        sourceSolanaAddress: 'solana123',
        destinationAddress: '0x456',
        feeInDestinationAsset: 0.1,
        feeInSourceAsset: 0.1,
        feeInUsd: 10,
        status: 'completed',
        txs: [{ txHash: 'hash2', chainId: '1' }],
        points: 10,
      },
      {
        id: '3',
        type: 'WITHDRAW',
        date: '2023-10-01T12:00:00Z',
        sourceAsset: { id: '1', symbol: 'BTC', image: undefined, amount: 1 },
        destinationAsset: {
          id: '2',
          symbol: 'ETH',
          image: undefined,
          amount: 2,
        },
        sourceEvmAddress: '0x123',
        sourceSolanaAddress: 'solana123',
        destinationAddress: '0x456',
        feeInDestinationAsset: 0.1,
        feeInSourceAsset: 0.1,
        feeInUsd: 10,
        status: 'completed',
        txs: [{ txHash: 'hash3', chainId: '1' }],
        points: 10,
      },
    ];

    const groupedTransactions = groupTransactionByDate(transactions);

    expect(groupedTransactions.length).toBe(2);
    expect(groupedTransactions[0][0]).toBe('Mon Oct 02 2023');
    expect(groupedTransactions[1][0]).toBe('Sun Oct 01 2023');
    expect(groupedTransactions[0][1].length).toBe(1);
    expect(groupedTransactions[1][1].length).toBe(2);
  });
});
