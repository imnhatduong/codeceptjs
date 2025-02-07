import { render, screen } from 'test-utils';
import { DegenArrowProgress } from '..';

describe('DegenArrowProgress', () => {
  const defaultProps = {
    isActive: true,
    label: 'Step 1',
    fillPercentage: 50,
    width: 200,
    height: 40,
  };

  it('renders arrow shape with correct dimensions', () => {
    render(<DegenArrowProgress {...defaultProps} />);
    const svg = screen.getByTestId('gold-gradient');

    expect(svg.props.width).toBe(200);
    expect(svg.props.height).toBe(40);
  });

  it('renders label with active style when completed', () => {
    render(<DegenArrowProgress {...defaultProps} fillPercentage={100} />);
    const label = screen.getByText('Step 1');
    expect(label.props.style).toEqual({
      color: '#98691ABF',
      fontFamily: 'Manrope-SemiBold',
      fontSize: 12,
      lineHeight: 16,
      position: 'absolute',
      textShadowColor: 'rgba(0, 0, 0, 0.5)',
      textShadowOffset: { height: 0, width: 0 },
      textShadowRadius: 1.5,
    });
  });
});
