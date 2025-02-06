import { getDegenProgressSteps } from '../degen-arena';
import { DEGEN_TOTAL_STEPS } from '@/constants';
import { formatNumberShort } from '../formatting';

jest.mock('../formatting', () => ({
  formatNumberShort: jest.fn(),
}));

describe('getDegenProgressSteps', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return the correct number of steps', () => {
    const progress = 50;
    const total = 100;
    const steps = getDegenProgressSteps(progress, total);
    expect(steps).toHaveLength(DEGEN_TOTAL_STEPS);
  });

  it('should return the correct labels for the first and last steps', () => {
    const progress = 50;
    const total = 100;
    (formatNumberShort as jest.Mock).mockImplementation(num => `${num}`);

    const steps = getDegenProgressSteps(progress, total);

    expect(steps[0].label).toBe('50');
    expect(steps[DEGEN_TOTAL_STEPS - 1].label).toBe('100');
  });

  it('should return the correct isActive and fillPercentage values for each step', () => {
    const progress = 50;
    const total = 100;
    const steps = getDegenProgressSteps(progress, total);

    steps.forEach((step, index) => {
      const stepStart = (index / DEGEN_TOTAL_STEPS) * 100;
      const stepEnd = ((index + 1) / DEGEN_TOTAL_STEPS) * 100;
      const stepProgress = Math.max(
        0,
        Math.min(100, ((50 - stepStart) / (stepEnd - stepStart)) * 100),
      );

      expect(step.isActive).toBe(stepProgress > 0);
      expect(step.fillPercentage).toBe(stepProgress);
    });
  });

  it('should handle progress greater than total', () => {
    const progress = 150;
    const total = 100;
    const steps = getDegenProgressSteps(progress, total);

    steps.forEach(step => {
      expect(step.isActive).toBe(true);
      expect(step.fillPercentage).toBe(100);
    });
  });

  it('should handle progress equal to total', () => {
    const progress = 100;
    const total = 100;
    const steps = getDegenProgressSteps(progress, total);

    steps.forEach(step => {
      expect(step.isActive).toBe(true);
      expect(step.fillPercentage).toBe(100);
    });
  });

  it('should handle progress less than total', () => {
    const progress = 0;
    const total = 100;
    const steps = getDegenProgressSteps(progress, total);

    steps.forEach(step => {
      expect(step.isActive).toBe(false);
      expect(step.fillPercentage).toBe(0);
    });
  });
});
