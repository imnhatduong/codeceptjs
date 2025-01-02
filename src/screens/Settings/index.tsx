import { useAuth } from '@/hooks';

import { Button } from '@/components';
import { MainLayout } from '@/layouts';

export const SettingsScreen = () => {
  const { onLogout } = useAuth();

  return (
    <MainLayout>
      <Button onPress={onLogout} variant="secondary">
        Sign out
      </Button>
    </MainLayout>
  );
};
