import { Path, G, Defs, ClipPath, Rect } from 'react-native-svg';

// Components
import SvgFactory, { SvgFactoryProps } from './SvgFactory';

export const WarningIcon = ({
  width = '$4',
  height = '$5',
  color = '$white10',
  ...rest
}: SvgFactoryProps) => (
  <SvgFactory
    viewBox="0 0 16 20"
    color={color}
    width={width}
    height={height}
    {...rest}>
    <G clip-path="url(#clip0_21945_716)">
      <Path
        d="M7.99967 7.3335V10.0002M7.99967 12.6668H8.00634M14.6663 10.0002C14.6663 13.6821 11.6816 16.6668 7.99967 16.6668C4.31778 16.6668 1.33301 13.6821 1.33301 10.0002C1.33301 6.31826 4.31778 3.3335 7.99967 3.3335C11.6816 3.3335 14.6663 6.31826 14.6663 10.0002Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_21945_716">
        <Rect width="16" height="16" fill="white" transform="translate(0 2)" />
      </ClipPath>
    </Defs>
  </SvgFactory>
);
