import {
  Path,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient,
} from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const HoldingsIcon = ({
  width = '$10',
  height = '$10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory viewBox="0 0 40 40" width={width} height={height} {...rest}>
    <Path
      d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z"
      fill="white"
      fillOpacity="0.05"
    />
    <Path
      d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z"
      fill="url(#paint0_radial_20049_54888)"
      fillOpacity="0.15"
    />
    <Path
      fill="none"
      d="M13.475 16.2505L20 20.0005M20 20.0005L26.525 16.2505M20 20.0005L20 27.5005M26.75 17.0004C26.7497 16.7374 26.6803 16.479 26.5487 16.2513C26.417 16.0236 26.2278 15.8344 26 15.7029L20.75 12.7029C20.522 12.5713 20.2633 12.502 20 12.502C19.7367 12.502 19.478 12.5713 19.25 12.7029L14 15.7029C13.7722 15.8344 13.583 16.0236 13.4513 16.2513C13.3197 16.479 13.2503 16.7374 13.25 17.0004V23.0004C13.2503 23.2635 13.3197 23.5218 13.4513 23.7495C13.583 23.9773 13.7722 24.1664 14 24.2979L19.25 27.2979C19.478 27.4296 19.7367 27.4989 20 27.4989C20.2633 27.4989 20.522 27.4296 20.75 27.2979L26 24.2979C26.2278 24.1664 26.417 23.9773 26.5487 23.7495C26.6803 23.5218 26.7497 23.2635 26.75 23.0004V17.0004Z"
      stroke="url(#paint1_linear_20049_54888)"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Defs>
      <RadialGradient
        id="paint0_radial_20049_54888"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(20 10.3125) rotate(-90) scale(31.25)">
        <Stop stopColor="#70E2C1" />
        <Stop offset="1" stopColor="#9270E2" stopOpacity="0" />
      </RadialGradient>
      <LinearGradient
        id="paint1_linear_20049_54888"
        x1="2"
        y1="2.00299"
        x2="37.9965"
        y2="38.003"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#70E2C1" />
        <Stop offset="1" stopColor="#9270E2" />
      </LinearGradient>
    </Defs>
  </SvgFactory>
);
