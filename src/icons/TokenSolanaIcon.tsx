import {
  Path,
  G,
  Defs,
  Stop,
  LinearGradient,
  ClipPath,
} from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const TokenSolanaIcon = ({
  width = '$7',
  height = '$7',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 28 28"
    fill="none"
    width={width}
    height={height}
    {...rest}>
    <G clip-path="url(#clip0_19919_41131)">
      <Path
        d="M0 12C0 5.37258 5.37258 0 12 0H16C22.6274 0 28 5.37258 28 12V16C28 22.6274 22.6274 28 16 28H12C5.37258 28 0 22.6274 0 16V12Z"
        fill="black"
      />
      <Path
        d="M8.0925 17.3514C8.19811 17.247 8.34332 17.186 8.49733 17.186H22.4639C22.7191 17.186 22.8467 17.4906 22.6663 17.669L19.9073 20.3972C19.8017 20.5016 19.6565 20.5625 19.5025 20.5625H5.53593C5.28071 20.5625 5.1531 20.2579 5.33352 20.0795L8.0925 17.3514Z"
        fill="url(#paint0_linear_19919_41131)"
      />
      <Path
        d="M8.0925 7.16534C8.20251 7.06092 8.34772 7 8.49733 7H22.4639C22.7191 7 22.8467 7.30458 22.6663 7.48298L19.9073 10.2111C19.8017 10.3156 19.6565 10.3765 19.5025 10.3765H5.53593C5.28071 10.3765 5.1531 10.0719 5.33352 9.89351L8.0925 7.16534Z"
        fill="url(#paint1_linear_19919_41131)"
      />
      <Path
        d="M19.9073 12.2259C19.8017 12.1215 19.6565 12.0605 19.5025 12.0605H5.53593C5.28071 12.0605 5.1531 12.3651 5.33352 12.5435L8.0925 15.2717C8.19811 15.3761 8.34332 15.437 8.49733 15.437H22.4639C22.7191 15.437 22.8467 15.1325 22.6663 14.9541L19.9073 12.2259Z"
        fill="url(#paint2_linear_19919_41131)"
      />
    </G>
    <Defs>
      <LinearGradient
        id="paint0_linear_19919_41131"
        x1="21.1297"
        y1="5.37028"
        x2="11.6333"
        y2="23.7652"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#00FFA3" />
        <Stop offset="1" stopColor="#DC1FFF" />
      </LinearGradient>
      <LinearGradient
        id="paint1_linear_19919_41131"
        x1="16.9032"
        y1="3.18834"
        x2="7.4068"
        y2="21.5833"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#00FFA3" />
        <Stop offset="1" stopColor="#DC1FFF" />
      </LinearGradient>
      <LinearGradient
        id="paint2_linear_19919_41131"
        x1="19.003"
        y1="4.27253"
        x2="9.50659"
        y2="22.6674"
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#00FFA3" />
        <Stop offset="1" stopColor="#DC1FFF" />
      </LinearGradient>
      <ClipPath id="clip0_19919_41131">
        <Path
          d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z"
          fill="white"
        />
      </ClipPath>
    </Defs>
  </SvgFactory>
);
