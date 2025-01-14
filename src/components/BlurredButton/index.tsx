import { ComponentProps } from 'react';
import { BlurredContent } from '../BlurredContent';
import { Button } from '../Button';
import { GetProps, Stack } from 'tamagui';

interface BlurredButtonProps extends ComponentProps<typeof Button> {
  blurredStyles?: GetProps<typeof Stack>;
}

export const BlurredButton = ({
  blurredStyles,
  children,
  ...rest
}: BlurredButtonProps) => (
  <BlurredContent intensity="light" borderRadius="$3" {...blurredStyles}>
    <Button
      variant="ghost"
      borderWidth="$px"
      borderRadius="$3"
      borderColor="$white60"
      {...rest}>
      {children}
    </Button>
  </BlurredContent>
);
