import { ethers } from 'ethers';
import detectEthereumProvider from '@metamask/detect-provider';

// Contract ABI - This would be generated from the compiled contract
export const PIGGY_BANK_ABI = [
  "function createPiggyBank(string memory _name, uint256 _targetAmount, uint256 _lockUntil) external",
  "function deposit(uint256 _piggyBankId, string memory _description) external payable",
  "function withdraw(uint256 _piggyBankId, uint256 _amount, string memory _description) external",
  "function getUserPiggyBanks(address _user) external view returns (uint256[] memory)",
  "function getPiggyBank(uint256 _piggyBankId) external view returns (tuple(uint256 id, string name, uint256 targetAmount, uint256 currentAmount, uint256 lockUntil, bool isLocked, address owner, bool exists))",
  "function getTotalUserSavings(address _user) external view returns (uint256)",
  "function isPiggyBankUnlocked(uint256 _piggyBankId) external view returns (bool)",
  "event PiggyBankCreated(uint256 indexed id, address indexed owner, string name, uint256 targetAmount, uint256 lockUntil)",
  "event Deposit(uint256 indexed piggyBankId, uint256 amount, string description)",
  "event Withdrawal(uint256 indexed piggyBankId, uint256 amount, string description)",
  "event PiggyBankUnlocked(uint256 indexed id)"
];

// Contract address - This would be the deployed contract address
export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '0x...';

export class Web3Service {
  public provider: ethers.BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;
  private contract: ethers.Contract | null = null;

  async connectWallet(): Promise<string> {
    try {
      const provider = await detectEthereumProvider();
      if (!provider) {
        throw new Error('MetaMask not detected');
      }

      // Request account access
      await (provider as any).request({ method: 'eth_requestAccounts' });
      
      // Add Hardhat network if not already added
      try {
        await (provider as any).request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0x7A69', // 31337 in hex
            chainName: 'Hardhat Local',
            nativeCurrency: {
              name: 'Ethereum',
              symbol: 'ETH',
              decimals: 18,
            },
            rpcUrls: ['http://127.0.0.1:8545'],
            blockExplorerUrls: null,
          }],
        });
      } catch (addError) {
        // Network might already be added, that's okay
        console.log('Network might already be added:', addError);
      }

      this.provider = new ethers.BrowserProvider(provider as any);
      this.signer = await this.provider.getSigner();
      this.contract = new ethers.Contract(CONTRACT_ADDRESS, PIGGY_BANK_ABI, this.signer);
      
      const address = await this.signer.getAddress();
      return address;
    } catch (error) {
      console.error('Error connecting wallet:', error);
      throw error;
    }
  }

  async getContract() {
    if (!this.contract) {
      throw new Error('Wallet not connected');
    }
    return this.contract;
  }

  async getSigner() {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }
    return this.signer;
  }

  async getAccount(): Promise<string> {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }
    return await this.signer.getAddress();
  }

  async getBalance(): Promise<string> {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }
    const balance = await this.provider!.getBalance(await this.signer.getAddress());
    return ethers.formatEther(balance);
  }
}

export const web3Service = new Web3Service();
