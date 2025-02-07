import { render, screen } from 'test-utils';
import { DegenFactionCard } from '..';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

describe('DegenFactionCard', () => {
  const defaultProps = {
    rank: 1,
    factionName: 'Alpha Squad',
    experience: 5000,
    numberOfDegens: 150,
    avatar: 'https://example.com/avatar.png',
  };

  it('renders faction name correctly', () => {
    render(<DegenFactionCard {...defaultProps} />);
    expect(screen.getByTestId('degen-faction-name')).toBeTruthy();
  });

  it('displays rank label', () => {
    render(<DegenFactionCard {...defaultProps} />);
    expect(screen.getByTestId('degen-rank')).toBeTruthy();
  });

  it('shows number of degens', () => {
    render(<DegenFactionCard {...defaultProps} />);
    expect(screen.getByText('150')).toBeTruthy();
  });

  it('displays formatted experience', () => {
    render(<DegenFactionCard {...defaultProps} />);
    expect(screen.getByText('5K XP')).toBeTruthy();
  });
});
