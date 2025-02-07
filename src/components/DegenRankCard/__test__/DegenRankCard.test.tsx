import { render, screen } from 'test-utils';
import { DegenRankCard } from '..';
import { Text } from '@/components/Text';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

describe('DegenRankCard', () => {
  const defaultProps = {
    userName: 'CryptoKing',
    experience: 5000,
    ranking: 1 as const,
    image: 'https://example.com/avatar.png',
  };

  it('renders user info correctly', () => {
    render(<DegenRankCard {...defaultProps} />);
    expect(screen.getByText('CryptoKing')).toBeTruthy();
    expect(screen.getByText('5K XP')).toBeTruthy();
  });

  it('renders custom children when provided', () => {
    render(
      <DegenRankCard>
        <Text>Custom Content</Text>
      </DegenRankCard>,
    );
    expect(screen.getByText('Custom Content')).toBeTruthy();
  });
});
