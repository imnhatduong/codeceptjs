import {
  WalletCoinbaseIcon,
  WalletMetaMaskIcon,
  WalletPhantomIcon,
  WalletRabbyIcon,
  WalletConnectIcon,
} from '@/icons';

export const DEFAULT_EXTERNAL_WALLETS = [
  {
    icon: <WalletCoinbaseIcon />,
    label: 'Coinbase Wallet',
  },
  {
    icon: <WalletPhantomIcon />,
    label: 'Phantom',
  },
  {
    icon: <WalletMetaMaskIcon />,
    label: 'MetaMask',
  },
  {
    icon: <WalletRabbyIcon />,
    label: 'Rabby',
  },
  {
    icon: <WalletConnectIcon />,
    label: 'WalletConnect',
  },
];
