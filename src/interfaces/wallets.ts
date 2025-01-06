export interface Wallet {
  chainType: 'svm' | 'evm';
  eoaSignerAddress: string | null;
  isActive: boolean;
  isEmbedded: boolean;
  publicAddress: string;
}
