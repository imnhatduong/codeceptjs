import { Circle } from 'react-native-svg';
import SvgFactory from './SvgFactory';

type Props = {
  maximum: number;
  size?: number;
  remaining: number;
};

export const CountDownCircle = ({ maximum, size = 14, remaining }: Props) => {
  const margin = 1;
  const metric = size + margin * 2;
  const circumference = 2 * Math.PI * (size / 2);

  return (
    <SvgFactory
      width={metric}
      height={metric}
      viewBox={`0 0 ${metric} ${metric}`}
      fill="none"
      testID="countdown-circle">
      <Circle
        cx={size / 2 + margin}
        cy={size / 2 + margin}
        r={size / 2}
        stroke="#AEBCB0"
        strokeOpacity={0.3}
        strokeWidth={2}
      />
      <Circle
        cx={size / 2 + margin}
        cy={size / 2 + margin}
        r={size / 2}
        stroke="white"
        strokeWidth={2}
        strokeDasharray={circumference}
        strokeDashoffset={(circumference * (maximum - remaining)) / maximum}
      />
    </SvgFactory>
  );
};
