import { Button, InputField } from '@/components';
import { ArrowShortRightIcon } from '@/icons';

export const LoginWithEmail = () => {
  return (
    <InputField
      autoCapitalize="none"
      autoCorrect={false}
      keyboardType="email-address"
      placeholder="Enter your email"
      returnKeyType="done"
      textContentType="emailAddress"
      rightElement={
        <Button
          fit={true}
          minHeight="auto"
          variant="secondary"
          width="$7.5"
          height="$7.5"
          backgroundColor="$green80"
          borderRadius="$circle">
          <ArrowShortRightIcon />
        </Button>
      }
    />
  );
};
