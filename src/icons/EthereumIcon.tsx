import {
  ClipPath,
  Defs,
  G,
  LinearGradient,
  Path,
  Stop,
} from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const EthereumIcon = ({
  width = '$6',
  height = '$6',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 24 24"
    color={color}
    width={width}
    height={height}
    fill="none"
    {...rest}>
    <G clipPath="url(#clip0_23856_4981)">
      <Path
        d="M1 10C1 5.02944 5.02944 1 10 1V1C14.9706 1 19 5.02944 19 10V10C19 14.9706 14.9706 19 10 19V19C5.02944 19 1 14.9706 1 10V10Z"
        fill="#25312D"
      />
      <Path
        d="M19 10C19 5.02944 14.9706 1 10 1C5.02944 1 1 5.02944 1 10C1 14.9706 5.02944 19 10 19C14.9706 19 19 14.9706 19 10Z"
        fill="#627EEA"
      />
      <Path
        d="M10.2058 3.25L10.1152 3.55765V12.4841L10.2058 12.5745L14.3493 10.1252L10.2058 3.25Z"
        fill="#C1CCF7"
      />
      <Path
        d="M10.2061 3.25L6.0625 10.1252L10.2061 12.5745V8.24182V3.25Z"
        fill="white"
      />
      <Path
        d="M10.2053 13.3581L10.1543 13.4204V16.6001L10.2053 16.7492L14.3514 10.9102L10.2053 13.3581Z"
        fill="#C1CCF7"
      />
      <Path
        d="M10.2061 16.7492V13.3581L6.0625 10.9102L10.2061 16.7492Z"
        fill="white"
      />
      <Path
        d="M10.207 12.5749L14.3505 10.1256L10.207 8.24219V12.5749Z"
        fill="#8198EE"
      />
      <Path
        d="M6.0625 10.1256L10.2061 12.5749V8.24219L6.0625 10.1256Z"
        fill="#C1CCF7"
      />
    </G>
    <Path
      d="M0.5 10C0.5 15.2467 4.75329 19.5 10 19.5C15.2467 19.5 19.5 15.2467 19.5 10C19.5 4.75329 15.2467 0.5 10 0.5C4.75329 0.5 0.5 4.75329 0.5 10Z"
      stroke="url(#paint0_linear_23856_4981)"
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_23856_4981"
        x1="10"
        y1="1"
        x2="10"
        y2="19"
        gradientUnits="userSpaceOnUse">
        <Stop stop-color="#052419" />
        <Stop offset="1" stop-color="#081712" />
      </LinearGradient>
      <ClipPath id="clip0_23856_4981">
        <Path
          d="M1 10C1 5.02944 5.02944 1 10 1V1C14.9706 1 19 5.02944 19 10V10C19 14.9706 14.9706 19 10 19V19C5.02944 19 1 14.9706 1 10V10Z"
          fill="white"
        />
      </ClipPath>
    </Defs>
  </SvgFactory>
);
