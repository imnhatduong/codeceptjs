import { Spinner, XStack, YStack } from 'tamagui';
import { Mail } from '@tamagui/lucide-icons';

// Components
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { Logo, SocialTwitterIcon } from '@/icons';

// Apis
import { useGetUserProfile } from '@/apis';

// Utils
import { formatDateToMonthYear } from '@/utils';

export const AccountDetailsScreen = () => {
  const { data, isPending } = useGetUserProfile();
  const email = data?.email;
  const XUsername = data?.verifiedCredentials[0].oauthUsername || data?.id;
  const firstVisit = data?.firstVisit;

  // Convert firstVisit to month and year
  const formattedFirstVisit = firstVisit
    ? formatDateToMonthYear(firstVisit)
    : '';

  return (
    <MainLayout contentContainerStyle={{ paddingBottom: 24 }}>
      <YStack flex={1} w="$full" px="$6">
        <YStack
          py="$4"
          px="$4.5"
          br="$4"
          bw="$px"
          borderColor="$green70"
          gap="$4"
          bg="$green80">
          {isPending ? (
            <Spinner size="small" />
          ) : (
            <>
              {email ? (
                <XStack gap="$3" alignItems="center">
                  <XStack
                    backgroundColor="$green70"
                    borderRadius="$full"
                    width="$12"
                    height="$12"
                    alignItems="center"
                    justifyContent="center">
                    <Mail width="$6" height="$6" />
                  </XStack>

                  <YStack gap="$1">
                    <Text weight="medium">Email address</Text>
                    <Text variant="secondary">{email}</Text>
                  </YStack>
                </XStack>
              ) : (
                <XStack gap="$3" alignItems="center">
                  <XStack
                    backgroundColor="$green70"
                    borderRadius="$full"
                    width="$12"
                    height="$12"
                    alignItems="center"
                    justifyContent="center">
                    <SocialTwitterIcon width="$6" height="$6" />
                  </XStack>
                  <YStack gap="$2">
                    <Text weight="medium">Username</Text>
                    <Text variant="secondary" ellipsizeMode="tail">
                      {XUsername}
                    </Text>
                  </YStack>
                </XStack>
              )}
              <XStack gap="$3">
                <XStack
                  backgroundColor="$green70"
                  borderRadius="$full"
                  width="$12"
                  height="$12"
                  alignItems="center"
                  justifyContent="center">
                  <Logo width="$6" height="$6" />
                </XStack>
                <YStack gap="$2">
                  <Text weight="medium">Defi App member since</Text>
                  <Text variant="secondary">{formattedFirstVisit}</Text>
                </YStack>
              </XStack>
            </>
          )}
        </YStack>
        <YStack mt="auto" alignItems="center">
          <Text size="small" variant="secondary" mb="$4">
            See something that doesn't look right
          </Text>
          <Button variant="secondary">Contact support</Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
