import { Link } from '@/components';
import { FOOTER_ITEMS } from '@/constants';
import { Fragment } from 'react';
import { XStack, View } from 'tamagui';

export const LoginFooter = () => {
  return (
    <XStack alignItems="center" gap="$4">
      {FOOTER_ITEMS.map(({ label, href }, index) => (
        <Fragment key={label}>
          {!!index && (
            <View width="$px" height="$4" backgroundColor="$borderPrimary" />
          )}
          <Link testID={`login-footer-item-${label}`} href={href} size="small">
            {label}
          </Link>
        </Fragment>
      ))}
    </XStack>
  );
};
