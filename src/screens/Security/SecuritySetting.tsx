// Logic
import { isIOS } from '@/utils';

// Components
import { ScanFace, Smartphone } from '@tamagui/lucide-icons';
import { Separator, YStack } from 'tamagui';
import { MainHeading, SecurityItem } from '@/components';
import { MainLayout } from '@/layouts';

export const SecuritySettingScreen = () => {
  const handleUpdateMFA = () => {};

  const handleUpdateBiometric = () => {};

  return (
    <MainLayout>
      <YStack f={1} px="$6" w="$full">
        <MainHeading
          title="Choose a login method"
          description="If you close the app, you’ll need to login again. Make it easy with a quick access option."
        />
        <YStack gap="$4" mt="$6" f={1}>
          <SecurityItem
            title="MFA"
            description="Protect the app with multi-factor authentication."
            isChecked={false}
            icon={<Smartphone color="$white55" size="$4" />}
            onChange={handleUpdateMFA}
          />
          <Separator borderColor="$green35" />
          <SecurityItem
            title={isIOS() ? 'Face ID' : 'Touch ID'}
            description={`Protect the app with ${isIOS() ? 'Face ID' : 'Touch ID'}.`}
            isChecked={false}
            label="More secure"
            icon={<ScanFace color="$white55" size="$4" />}
            onChange={handleUpdateBiometric}
          />
        </YStack>
      </YStack>
    </MainLayout>
  );
};
