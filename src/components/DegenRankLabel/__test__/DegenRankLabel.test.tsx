import { render, screen } from 'test-utils';
import { DegenRankLabel } from '..';

describe('DegenRankLabel', () => {
  const defaultProps = {
    rank: 1,
    change: 2,
  };

  it('renders rank number correctly', () => {
    render(<DegenRankLabel {...defaultProps} />);
    expect(screen.getByText('1')).toBeTruthy();
  });

  it('applies TOP1 styles for rank 1', () => {
    render(<DegenRankLabel {...defaultProps} />);
    const rankText = screen.getByText('1');
    expect(rankText).toHaveStyle({ color: '#00F7FF' });
  });

  it('applies TOP2 styles for rank 2', () => {
    render(<DegenRankLabel rank={2} />);
    const rankText = screen.getByText('2');
    expect(rankText).toHaveStyle({ color: '#952A24' });
  });

  it('applies TOP3 styles for rank 3', () => {
    render(<DegenRankLabel rank={3} />);
    const rankText = screen.getByText('3');
    expect(rankText).toHaveStyle({ color: '#DC78F0' });
  });

  it('shows positive rank change correctly', () => {
    render(<DegenRankLabel {...defaultProps} />);
    expect(screen.getByText('2')).toBeTruthy();
  });

  it('shows negative rank change correctly', () => {
    render(<DegenRankLabel rank={1} change={-3} />);
    expect(screen.getByText('3')).toBeTruthy();
  });

  it('shows no change indicator correctly', () => {
    render(<DegenRankLabel rank={1} change={0} />);
    expect(screen.getByTestId('rank-zero')).toBeTruthy();
  });
});
