import { View, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { DEGEN_ARROW_HEIGHT } from '@/constants';
import { Text } from '../Text';
import { DegenStep } from '@/interfaces';

export const DegenArrowProgress = ({
  isActive,
  label,
  fillPercentage,
  width,
  height = DEGEN_ARROW_HEIGHT,
  stopColorStart = '#D8C782',
  stopColorEnd = '#AA7F22',
  inActiveColor = '#2F2F2F',
}: DegenStep & {
  width: number;
  height?: number;
  stopColorStart?: string;
  stopColorEnd?: string;
  inActiveColor?: string;
}) => (
  <View testID="degen-arrow" style={[styles.stepContainer, { width }]}>
    <Svg
      testID="gold-gradient"
      width={width}
      height={height}
      viewBox={`-1 -1 ${width + 2} ${height + 2}`}>
      <Defs>
        <LinearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor={stopColorStart} />
          <Stop offset={`${fillPercentage}%`} stopColor={stopColorEnd} />
          <Stop offset={`${fillPercentage}%`} stopColor={inActiveColor} />
          <Stop offset="100%" stopColor={inActiveColor} />
        </LinearGradient>
      </Defs>
      <Path
        d={`M0,0 L${width - 10},0 L${width},${height / 2} L${width - 10},${height} L0,${height} L10,${height / 2} Z`}
        fill="url(#goldGradient)"
        stroke="#FFFFFF1A"
        strokeWidth={2}
      />
    </Svg>
    {label && (
      <Text
        size="tiny"
        weight="medium"
        style={[
          styles.label,
          isActive && fillPercentage === 100
            ? styles.activeLabel
            : styles.inactiveLabel,
        ]}>
        {label}
      </Text>
    )}
  </View>
);

const styles = StyleSheet.create({
  stepContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    position: 'absolute',
  },
  activeLabel: {
    color: '#98691ABF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 1.5,
  },
  inactiveLabel: {
    color: '#FFFFFF80',
  },
});
