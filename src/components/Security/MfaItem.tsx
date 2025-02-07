import { TouchableOpacity } from 'react-native';
import { XStack } from 'tamagui';
import { Text } from '../Text';
import { Trash } from '@tamagui/lucide-icons';

type Props = {
  id: string;
  order: number;
  onDelete: (id: string) => void;
};

export const MfaItem = ({ id, order, onDelete }: Props) => {
  const handlePress = () => {
    onDelete(id);
  };

  return (
    <XStack
      p="$4"
      backgroundColor="$white80"
      borderRadius="$3"
      alignItems="center"
      justifyContent="space-between">
      <Text size="small">Authenticator app {order}</Text>

      <TouchableOpacity testID="delete-mfa" onPress={handlePress}>
        <Trash color="$white55" size={16} />
      </TouchableOpacity>
    </XStack>
  );
};
