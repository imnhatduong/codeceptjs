import { G, Path, Defs } from 'react-native-svg';
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const DashedIcon = (props: SvgFactoryProps) => (
  <SvgFactory width={40} height={60} viewBox="0 0 35 60" fill="none" {...props}>
    <G filter="url(#filter0_dd_19987_106614)">
      <Path
        d="M17.5 13L17.5 45"
        stroke="#C9D0D5"
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
    </G>
    <Defs />
  </SvgFactory>
);
