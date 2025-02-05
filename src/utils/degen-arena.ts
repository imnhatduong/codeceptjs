import { DEGEN_TOTAL_STEPS } from '@/constants';
import { formatNumberShort } from './formatting';
import { DegenStep } from '@/interfaces';

export const getDegenProgressSteps = (
  progress: number,
  total: number,
): DegenStep[] => {
  const percentage = Math.min((progress / total) * 100, 100);

  return Array.from({ length: DEGEN_TOTAL_STEPS }, (_, index) => {
    const stepStart = (index / DEGEN_TOTAL_STEPS) * 100;
    const stepEnd = ((index + 1) / DEGEN_TOTAL_STEPS) * 100;
    const stepProgress = Math.max(
      0,
      Math.min(100, ((percentage - stepStart) / (stepEnd - stepStart)) * 100),
    );

    let label;
    if (index === DEGEN_TOTAL_STEPS - 1) {
      label = formatNumberShort(total);
    } else if (index === 0 && progress !== total) {
      label = formatNumberShort(progress);
    }

    return {
      label,
      isActive: stepProgress > 0,
      fillPercentage: stepProgress,
    };
  });
};
