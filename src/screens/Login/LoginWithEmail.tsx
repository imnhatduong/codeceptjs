import { useState } from 'react';
import { Button, InputField } from '@/components';
import { ArrowShortRightIcon } from '@/icons';
import { useCreateUserWithEmail } from '@/apis';
import { CreateUserResponse } from '@/interfaces';

interface LoginWithEmail {
  onLoginSuccess: ({ email, verificationUUID }: CreateUserResponse) => void;
}

export const LoginWithEmail = ({ onLoginSuccess }: LoginWithEmail) => {
  const [value, setValue] = useState<string>('');

  const { isPending, error, mutate } = useCreateUserWithEmail({
    onSuccess: data => {
      onLoginSuccess(data);
    },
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
          fit={true}
          minHeight="auto"
          variant="secondary"
          width="$7.5"
          height="$7.5"
          backgroundColor="$green80"
          borderRadius="$circle"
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
