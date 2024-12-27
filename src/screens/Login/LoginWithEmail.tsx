import { useState } from 'react';
import { Button, InputField } from '@/components';
import { ArrowShortRightIcon } from '@/icons';

interface LoginWithEmail {
  onLoginSuccess: (email: string) => void;
}

export const LoginWithEmail = ({ onLoginSuccess }: LoginWithEmail) => {
  const [value, setValue] = useState<string>('');

  const handleSignUpWithEmail = async () => {
    // TODO: Integrate login with email later
    onLoginSuccess(value);
  };

  return (
    <InputField
      value={value}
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
          borderRadius="$circle"
          onPress={handleSignUpWithEmail}>
          <ArrowShortRightIcon />
        </Button>
      }
      onChangeText={setValue}
      onSubmitEditing={handleSignUpWithEmail}
    />
  );
};
