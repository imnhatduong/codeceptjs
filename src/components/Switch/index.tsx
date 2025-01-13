import { ComponentProps, useState } from 'react';
import { styled, Switch as SwitchBase } from 'tamagui';

const SwitchWrapper = styled(SwitchBase, {
  name: 'Switch',

  p: 3,
  h: 'auto',
  w: '$12',
  borderWidth: '$0',

  variants: {
    checked: {
      true: {
        backgroundColor: '$green20',
      },

      false: {
        backgroundColor: '$white60',
      },
    },
  },
});

const SwitchThumb = styled(SwitchBase.Thumb, {
  name: 'Switch',

  animation: 'quicker',
  bg: '$white10',
});

interface Props extends ComponentProps<typeof SwitchWrapper> {
  defaultChecked?: boolean;
  thumbProps?: ComponentProps<typeof SwitchThumb>;
  onChange?: (value: boolean) => void;
}

export const Switch = ({
  defaultChecked = false,
  thumbProps,
  onChange,
  ...rest
}: Props) => {
  const [value, setValue] = useState(defaultChecked);

  const handleCheckedChange = (checked: boolean) => {
    setValue(checked);
    onChange?.(checked);
  };

  return (
    <SwitchWrapper
      checked={value}
      onCheckedChange={handleCheckedChange}
      {...rest}>
      <SwitchThumb {...thumbProps} />
    </SwitchWrapper>
  );
};
