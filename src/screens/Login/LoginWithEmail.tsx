import { useState } from 'react';
import { Button, InputField } from '@/components';
import { ArrowShortRightIcon } from '@/icons';
import { useSendOTPEmail } from '@/apis';

interface LoginWithEmail {
  onLoginSuccess: (value: string) => void;
}

export const LoginWithEmail = ({ onLoginSuccess }: LoginWithEmail) => {
  const [value, setValue] = useState<string>('');

  const { isPending, error, mutate } = useSendOTPEmail({
    onSuccess: () => onLoginSuccess(value),
  });

  const handleLoginWithEmail = () => {
    mutate(value);
  };

  return (
    <InputField
      value={value}
      disabled={isPending}
      autoCapitalize="none"
      autoCorrect={false}
      keyboardType="email-address"
      placeholder="Enter your email"
      returnKeyType="done"
      textContentType="emailAddress"
      errorMessage={error}
      rightElement={
        <Button
          disabled={!value}
          fit={true}
          minHeight="auto"
          variant="secondary"
          width="$7.5"
          height="$7.5"
          backgroundColor="$white70"
          borderRadius="$circle"
          disabledStyle={{
            opacity: 0.5,
          }}
          isLoading={isPending}
          onPress={handleLoginWithEmail}>
          <ArrowShortRightIcon />
        </Button>
      }
      onChangeText={setValue}
      onSubmitEditing={handleLoginWithEmail}
    />
  );
};
