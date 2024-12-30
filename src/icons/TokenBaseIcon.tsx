import { Path, G, Defs, ClipPath } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const TokenBaseIcon = ({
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
    <G clipPath="url(#clip0_19919_41143)">
      <Path
        d="M0 12C0 5.37258 5.37258 0 12 0H16C22.6274 0 28 5.37258 28 12V16C28 22.6274 22.6274 28 16 28H12C5.37258 28 0 22.6274 0 16V12Z"
        fill="#0052FF"
      />
      <Path
        d="M14 28C21.732 28 28 21.732 28 14C28 6.26801 21.732 0 14 0C6.26801 0 0 6.26801 0 14C0 21.732 6.26801 28 14 28Z"
        fill="#0052FF"
      />
      <Path
        d="M14.0623 23.7287C19.4885 23.7287 23.8872 19.3374 23.8872 13.9207C23.8872 8.50394 19.4885 4.11279 14.0623 4.11279C8.91421 4.11279 4.69093 8.0653 4.27148 13.0963H17.2579V14.7451H4.27148C4.69093 19.776 8.91421 23.7287 14.0623 23.7287Z"
        fill="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_19919_41143">
        <Path
          d="M0 12C0 5.37258 5.37258 0 12 0H16C22.6274 0 28 5.37258 28 12V16C28 22.6274 22.6274 28 16 28H12C5.37258 28 0 22.6274 0 16V12Z"
          fill="white"
        />
      </ClipPath>
    </Defs>
  </SvgFactory>
);
