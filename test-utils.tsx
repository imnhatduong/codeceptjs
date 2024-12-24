import { PropsWithChildren, ReactElement } from 'react';
import { render } from '@testing-library/react-native';
import { TamaguiProvider } from 'tamagui';
import { config } from '@/themes';

const AllTheProviders = ({ children }: PropsWithChildren) => {
  return <TamaguiProvider config={config}>{children}</TamaguiProvider>;
};

const customRender = (
  ui: ReactElement,
  createNodeMock?: (element: React.ReactElement) => any,
) => render(ui, { wrapper: AllTheProviders, createNodeMock });

// re-export everything
export * from '@testing-library/react-native';

// override render method
export { customRender as render };
