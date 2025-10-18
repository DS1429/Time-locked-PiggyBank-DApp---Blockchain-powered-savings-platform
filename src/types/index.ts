export interface PiggyBank {
  id: number;
  name: string;
  targetAmount: string; // BigNumber as string
  currentAmount: string; // BigNumber as string
  lockUntil: number; // Unix timestamp
  isLocked: boolean;
  owner: string; // Ethereum address
  exists: boolean;
}

export interface Transaction {
  id: number;
  piggyBankId: number;
  amount: string; // BigNumber as string
  isDeposit: boolean;
  timestamp: number; // Unix timestamp
  description: string;
}

export interface WalletInfo {
  address: string;
  balance: string;
  isConnected: boolean;
}
