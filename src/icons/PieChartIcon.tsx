import { Path } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const PieChartIcon = ({
  width = '$4.5',
  height = '$4.5',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 18 18"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <Path
      d="M15.9078 11.9176C15.4307 13.0459 14.6844 14.0402 13.7342 14.8135C12.784 15.5868 11.6589 16.1156 10.4571 16.3536C9.25538 16.5917 8.01362 16.5317 6.84041 16.1789C5.6672 15.8261 4.59827 15.1914 3.72707 14.33C2.85586 13.4687 2.20891 12.4071 1.84278 11.238C1.47664 10.0689 1.40247 8.82792 1.62675 7.62353C1.85103 6.41914 2.36692 5.28803 3.12934 4.32908C3.89175 3.37013 4.87746 2.61255 6.0003 2.12256M16.5004 9C16.5004 8.01509 16.3064 7.03982 15.9295 6.12987C15.5526 5.21993 15.0001 4.39314 14.3037 3.6967C13.6072 3.00026 12.7804 2.44781 11.8705 2.0709C10.9606 1.69399 9.98528 1.5 9.00037 1.5V9H16.5004Z"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </SvgFactory>
);
