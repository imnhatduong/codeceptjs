import { Navigation } from './src/navigation';
import StorybookUI from './.storybook';

const App = () => {
  if (process.env.EXPO_PUBLIC_ENABLE_STORYBOOK === 'true') {
    return <StorybookUI />;
  }

  return <Navigation />;
};

export default App;
