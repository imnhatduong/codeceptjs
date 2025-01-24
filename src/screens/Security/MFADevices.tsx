// Components
import { ChevronUp } from '@tamagui/lucide-icons';
import {
  Accordion,
  Circle,
  Separator,
  Spinner,
  Square,
  XStack,
  YStack,
} from 'tamagui';
import { MfaItem, Text } from '@/components';
import { MainLayout } from '@/layouts';
import { useGetMFA } from '@/apis';
import { useEffect } from 'react';
import { useAuthStore } from '@/stores';
import { MfaStackScreenProps } from '@/interfaces';
import { SCREENS } from '@/constants';
import { MFAIcon } from '@/icons';

type Props = MfaStackScreenProps<typeof SCREENS.MFA_DEVICES>;

export const MFADevicesScreen = ({ navigation }: Props) => {
  const { isRefetching, refetch } = useGetMFA();

  useEffect(() => {
    refetch();
  }, [refetch]);

  const [mfa, setIsDeletingMfa] = useAuthStore(state => [
    state.mfa,
    state.setIsDeletingMfa,
  ]);

  const handleNavigateVerification = (id: string) => {
    setIsDeletingMfa(true);
    navigation.navigate(SCREENS.MFA_VERIFICATION, {
      id,
    });
  };

  useEffect(() => {
    if (mfa && mfa.count === 0 && !isRefetching) {
      navigation.replace(SCREENS.SETUP_MFA);
    }
  }, [isRefetching, mfa, navigation]);

  if (isRefetching) {
    return (
      <MainLayout
        contentContainerStyle={{
          backgroundColor: '$green60',
        }}>
        <YStack px="$6" w="$full" jc="center" ai="center">
          <Spinner />
        </YStack>
      </MainLayout>
    );
  }

  return (
    <MainLayout
      contentContainerStyle={{
        backgroundColor: '$green60',
      }}>
      <YStack px="$6" w="$full">
        <YStack bg="$green60" p="$4" br="$4" bw={1} borderColor="$green35">
          <Accordion type="multiple">
            <Accordion.Item value="authenticator-app">
              <Accordion.Trigger
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                bg="transparent"
                borderWidth={0}>
                {({ open }: { open: boolean }) => (
                  <XStack jc="space-between">
                    <XStack flex={1} gap="$4" ai="center">
                      <Square w="$12" h="$12" bg="$white70" br="$2">
                        <MFAIcon width={32} height={32} />
                      </Square>
                      <YStack gap="$1" pr="$4" f={1}>
                        <XStack ai="center" gap="$2">
                          <Text weight="medium">Authenticator app</Text>
                          <Circle size="$5" bg="$white70">
                            <Text size="tiny">{mfa.count}</Text>
                          </Circle>
                        </XStack>
                        <Text size="small" opacity={0.8}>
                          Uses a one-time code from your authenticator app
                        </Text>
                      </YStack>
                    </XStack>
                    <Square animation="quick" rotate={open ? '180deg' : '0deg'}>
                      <ChevronUp />
                    </Square>
                  </XStack>
                )}
              </Accordion.Trigger>
              <Accordion.HeightAnimator animation="medium">
                <Accordion.Content
                  padding="$3"
                  exitStyle={{ opacity: 0 }}
                  bg="transparent">
                  <YStack gap="$4">
                    <Separator borderColor="$green35" />
                    {mfa.devices.map((device, index) => (
                      <MfaItem
                        key={device.id}
                        order={index + 1}
                        id={device.id}
                        onDelete={handleNavigateVerification}
                      />
                    ))}
                  </YStack>
                </Accordion.Content>
              </Accordion.HeightAnimator>
            </Accordion.Item>
          </Accordion>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
