import { Spinner, XStack, YStack } from 'tamagui';
import { Mail } from '@tamagui/lucide-icons';

// Components
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { Logo, SocialTwitterIcon } from '@/icons';

// Apis
import { useGetUserProfile } from '@/apis';

// Utils
import { formatDateToMonthYear, truncateEmailMiddle } from '@/utils';

export const AccountDetailsScreen = () => {
  const { data, isPending } = useGetUserProfile();
  const email = data?.email;
  const XUsername =
    data?.verifiedCredentials.find(
      ({ oauthProvider }) => oauthProvider === 'twitter',
    )?.oauthUsername || '';

  const firstVisit = data?.firstVisit;

  // Convert firstVisit to month and year
  const formattedFirstVisit = firstVisit
    ? formatDateToMonthYear(firstVisit)
    : '';

  const accountDetails = [
    ...(email
      ? [
          {
            icon: <Mail size={20} />,
            title: 'Email address',
            value: email.length > 40 ? truncateEmailMiddle(email, 10) : email,
          },
        ]
      : [
          {
            icon: <SocialTwitterIcon width="$4" height="$4" color="$white10" />,
            title: 'Username',
            value: `@${XUsername}`,
          },
        ]),
    {
      icon: <Logo width="$5" height="$5" />,
      title: 'Defi App member since',
      value: formattedFirstVisit,
    },
  ];

  return (
    <MainLayout
      contentContainerStyle={{
        paddingBottom: 24,
        backgroundColor: '$green60',
      }}>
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
            accountDetails.map(({ icon, title, value }) => (
              <XStack gap="$3" alignItems="center" key={title}>
                <XStack
                  backgroundColor="$green70"
                  borderRadius="$full"
                  width="$8"
                  height="$8"
                  alignItems="center"
                  justifyContent="center">
                  {icon}
                </XStack>
                <YStack gap="$1">
                  <Text weight="medium" size="small">
                    {title}
                  </Text>
                  <Text
                    maxWidth={250}
                    variant="secondary"
                    size="small"
                    wordWrap="break-word">
                    {value}
                  </Text>
                </YStack>
              </XStack>
            ))
          )}
        </YStack>
        <YStack mt="auto" alignItems="center" gap="$4">
          <Text size="small" variant="secondary">
            See something that doesn't look right
          </Text>
          <Button
            variant="secondary"
            borderWidth="$px"
            borderColor="$borderPrimary">
            Contact support
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
