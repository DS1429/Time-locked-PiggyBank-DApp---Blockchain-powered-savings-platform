import { useState, useEffect } from 'react';
import { Wallet, LogOut, Copy, Check } from 'lucide-react';
import { web3Service } from '../lib/web3';
import { WalletInfo } from '../types';

interface WalletConnectionProps {
  onWalletConnected: (walletInfo: WalletInfo) => void;
  onWalletDisconnected: () => void;
}

export default function WalletConnection({ onWalletConnected, onWalletDisconnected }: WalletConnectionProps) {
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    try {
      const address = await web3Service.getAccount();
      const balance = await web3Service.getBalance();
      const walletInfo: WalletInfo = {
        address,
        balance,
        isConnected: true
      };
      setWalletInfo(walletInfo);
      onWalletConnected(walletInfo);
    } catch (error) {
      // Wallet not connected
      setWalletInfo(null);
      onWalletDisconnected();
    }
  };

  const connectWallet = async () => {
    setIsConnecting(true);
    try {
      const address = await web3Service.connectWallet();
      const balance = await web3Service.getBalance();
      const walletInfo: WalletInfo = {
        address,
        balance,
        isConnected: true
      };
      setWalletInfo(walletInfo);
      onWalletConnected(walletInfo);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Failed to connect wallet. Please make sure MetaMask is installed and unlocked.');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWalletInfo(null);
    onWalletDisconnected();
  };

  const copyAddress = async () => {
    if (walletInfo?.address) {
      await navigator.clipboard.writeText(walletInfo.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatBalance = (balance: string) => {
    return parseFloat(balance).toFixed(4);
  };

  if (!walletInfo) {
    return (
      <button
        onClick={connectWallet}
        disabled={isConnecting}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
      >
        <Wallet className="h-4 w-4" />
        <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
      </button>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-sm font-medium text-gray-700">
          {formatBalance(walletInfo.balance)} ETH
        </span>
      </div>
      
      <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2">
        <span className="text-sm font-medium text-gray-700">
          {formatAddress(walletInfo.address)}
        </span>
        <button
          onClick={copyAddress}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
      
      <button
        onClick={disconnectWallet}
        className="text-gray-500 hover:text-gray-700 transition-colors"
        title="Disconnect Wallet"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}
