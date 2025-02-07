import { render, screen } from 'test-utils';
import { DegenProgress } from '..';
import { DEGEN_TOTAL_STEPS } from '@/constants';
import { SCREEN_WIDTH } from '@/utils';

// Mock required dependencies
jest.mock('@solana/web3.js', () => ({
  PublicKey: jest.fn(),
}));

describe('DegenProgress', () => {
  const defaultProps = {
    progress: 50,
    total: 100,
  };

  it('renders correct number of progress steps', () => {
    render(<DegenProgress {...defaultProps} />);
    const steps = screen.getAllByTestId('degen-arrow');
    expect(steps).toHaveLength(DEGEN_TOTAL_STEPS);
  });

  it('calculates arrow width correctly', () => {
    render(<DegenProgress {...defaultProps} />);
    const arrow = screen.getAllByTestId('gold-gradient')[0];
    const expectedWidth = (SCREEN_WIDTH - 90) / DEGEN_TOTAL_STEPS;
    expect(arrow.props.width).toBe(expectedWidth);
  });
});
