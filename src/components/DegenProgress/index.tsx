import { View, StyleSheet } from 'react-native';
import { getDegenProgressSteps, SCREEN_WIDTH } from '@/utils';
import { DEGEN_TOTAL_STEPS } from '@/constants';
import { DegenArrowProgress } from '../DegenArrowProgress';

export const DegenProgress = ({
  progress,
  total,
}: {
  progress: number;
  total: number;
}) => {
  const arrowWidth = (SCREEN_WIDTH - 90) / DEGEN_TOTAL_STEPS;
  const steps = getDegenProgressSteps(progress, total);

  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <DegenArrowProgress key={index} {...step} width={arrowWidth} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
