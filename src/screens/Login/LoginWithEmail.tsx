import { Controller, useForm } from 'react-hook-form';
import { Button, InputField } from '@/components';
import { useSendOTPEmail } from '@/apis';
import { ERROR_MESSAGES, REGEX } from '@/constants';
import { ArrowRight } from '@tamagui/lucide-icons';

interface LoginWithEmail {
  onLoginSuccess: (value: string) => void;
}

interface FormValues {
  email: string;
}

export const LoginWithEmail = ({ onLoginSuccess }: LoginWithEmail) => {
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      email: '',
    },
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  });

  const {
    isPending,
    error: apiError,
    mutate,
  } = useSendOTPEmail({
    onSuccess: onLoginSuccess,
  });

  const handleLoginWithEmail = (data: FormValues) => {
    mutate(data.email);
  };

  return (
    <Controller
      name="email"
      control={control}
      rules={{
        required: ERROR_MESSAGES.REQUIRED('Email'),
        pattern: {
          value: REGEX.EMAIL,
          message: ERROR_MESSAGES.INVALID_EMAIL,
        },
      }}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { error },
      }) => (
        <InputField
          testID="email-input"
          value={value}
          disabled={isPending}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="Enter your email"
          returnKeyType="done"
          textContentType="emailAddress"
          errorMessage={apiError || error?.message}
          rightElement={
            <Button
              testID="login-button"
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
              onPress={handleSubmit(handleLoginWithEmail)}>
              <ArrowRight size={18} />
            </Button>
          }
          onBlur={onBlur}
          onChangeText={onChange}
          onSubmitEditing={handleSubmit(handleLoginWithEmail)}
        />
      )}
    />
  );
};
