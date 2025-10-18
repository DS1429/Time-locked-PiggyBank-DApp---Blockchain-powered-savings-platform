import { useState, useEffect } from 'react';
import { Plus, PiggyBank as PiggyBankIcon, TrendingUp, Lock } from 'lucide-react';
import PiggyBankCard from './components/PiggyBankCard';
import CreatePiggyBankModal from './components/CreatePiggyBankModal';
import TransactionModal from './components/TransactionModal';
import WalletConnection from './components/WalletConnection';
import { PiggyBank, Transaction, WalletInfo } from './types';
import { web3Service } from './lib/web3';
import { ethers } from 'ethers';

function App() {
  const [piggyBanks, setPiggyBanks] = useState<PiggyBank[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<'deposit' | 'withdrawal'>('deposit');
  const [selectedPiggyBankId, setSelectedPiggyBankId] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Load piggy banks when wallet connects
  useEffect(() => {
    if (walletInfo?.isConnected) {
      loadPiggyBanks();
    }
  }, [walletInfo?.address]); // Only depend on address, not the whole walletInfo object

  const loadPiggyBanks = async () => {
    if (!walletInfo?.isConnected) return;
    
    setLoading(true);
    setError(null);
    try {
      const contract = await web3Service.getContract();
      
      console.log('Loading piggy banks for address:', walletInfo.address);
      
      // Check if contract is deployed and accessible
      const contractAddress = await contract.getAddress();
      const code = await web3Service.provider?.getCode(contractAddress);
      if (code === '0x') {
        console.log('No contract code found at address:', contractAddress);
        setPiggyBanks([]);
        setLoading(false);
        return;
      }
      
      const userPiggyBankIds = await contract.getUserPiggyBanks(walletInfo.address);
      console.log('User piggy bank IDs:', userPiggyBankIds);
      
      // Handle empty array case
      if (!userPiggyBankIds || userPiggyBankIds.length === 0) {
        console.log('No piggy banks found for user');
        setPiggyBanks([]);
        setLoading(false);
        return;
      }
      
      const piggyBankPromises = userPiggyBankIds.map(async (id: bigint) => {
        const piggyBankData = await contract.getPiggyBank(id);
        return {
          id: Number(piggyBankData.id),
          name: piggyBankData.name,
          targetAmount: piggyBankData.targetAmount.toString(),
          currentAmount: piggyBankData.currentAmount.toString(),
          lockUntil: Number(piggyBankData.lockUntil),
          isLocked: piggyBankData.isLocked,
          owner: piggyBankData.owner,
          exists: piggyBankData.exists
        };
      });
      
      const piggyBanksData = await Promise.all(piggyBankPromises);
      console.log('Loaded piggy banks:', piggyBanksData);
      setPiggyBanks(piggyBanksData);
    } catch (error) {
      console.error('Error loading piggy banks:', error);
      // Don't set error for empty results, just show empty state
      if (error.message.includes('could not decode result data')) {
        setPiggyBanks([]);
      } else {
        setError('Failed to load piggy banks');
      }
    } finally {
      setLoading(false);
    }
  };

  const createPiggyBank = async (data: { name: string; targetAmount: number; lockUntil: string }) => {
    if (!walletInfo?.isConnected) {
      setError('Please connect your wallet first');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const contract = await web3Service.getContract();
      const lockUntilTimestamp = Math.floor(new Date(data.lockUntil).getTime() / 1000);
      const targetAmountWei = ethers.parseEther(data.targetAmount.toString());
      
      console.log('Creating piggy bank:', {
        name: data.name,
        targetAmount: targetAmountWei.toString(),
        lockUntil: lockUntilTimestamp
      });
      
      const tx = await contract.createPiggyBank(data.name, targetAmountWei, lockUntilTimestamp);
      console.log('Transaction sent:', tx.hash);
      
      const receipt = await tx.wait();
      console.log('Transaction confirmed:', receipt);
      
      // Wait a moment for the blockchain to update, then reload
      setTimeout(async () => {
        console.log('Reloading piggy banks after creation...');
        await loadPiggyBanks();
        setSuccess('Piggy bank created successfully!');
        setTimeout(() => setSuccess(null), 3000);
      }, 1000);
      
    } catch (error) {
      console.error('Error creating piggy bank:', error);
      setError('Failed to create piggy bank');
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = (id: number) => {
    setSelectedPiggyBankId(id);
    setTransactionType('deposit');
    setIsTransactionModalOpen(true);
  };

  const handleWithdraw = (id: number) => {
    setSelectedPiggyBankId(id);
    setTransactionType('withdrawal');
    setIsTransactionModalOpen(true);
  };

  const handleTransaction = async (amount: number, type: 'deposit' | 'withdrawal', description?: string) => {
    if (!walletInfo?.isConnected) {
      setError('Please connect your wallet first');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const contract = await web3Service.getContract();
      
      if (type === 'deposit') {
        const tx = await contract.deposit(selectedPiggyBankId, description || '', {
          value: ethers.parseEther(amount.toString())
        });
        await tx.wait();
      } else {
        const amountWei = ethers.parseEther(amount.toString());
        const tx = await contract.withdraw(selectedPiggyBankId, amountWei, description || '');
        await tx.wait();
      }
      
      // Reload piggy banks after successful transaction
      await loadPiggyBanks();
    } catch (error) {
      console.error('Error processing transaction:', error);
      setError(`Failed to ${type} funds`);
    } finally {
      setLoading(false);
    }
  };

  const handleWalletConnected = (wallet: WalletInfo) => {
    setWalletInfo(wallet);
    setError(null);
  };

  const handleWalletDisconnected = () => {
    setWalletInfo(null);
    setPiggyBanks([]);
    setTransactions([]);
  };

  const totalSavings = piggyBanks.reduce((sum, pb) => sum + parseFloat(ethers.formatEther(pb.currentAmount)), 0);
  const totalTarget = piggyBanks.reduce((sum, pb) => sum + parseFloat(ethers.formatEther(pb.targetAmount)), 0);
  const lockedBanks = piggyBanks.filter(pb => pb.isLocked && new Date(pb.lockUntil * 1000) > new Date()).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your piggy banks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-pink-100 rounded-lg">
                <PiggyBankIcon className="h-8 w-8 text-pink-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Time-Locked Piggy Bank</h1>
                <p className="text-gray-600">Blockchain-powered savings with time locks</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <WalletConnection
                onWalletConnected={handleWalletConnected}
                onWalletDisconnected={handleWalletDisconnected}
              />
              {walletInfo?.isConnected && (
                <>
                  <button
                    onClick={loadPiggyBanks}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    <span>🔄</span>
                    <span>Refresh</span>
                  </button>
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Piggy Bank</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Success Message */}
      {success && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800">{success}</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Saved</p>
                <p className="text-2xl font-bold text-gray-900">${totalSavings.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <PiggyBankIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Target Amount</p>
                <p className="text-2xl font-bold text-gray-900">${totalTarget.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Lock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Locked Banks</p>
                <p className="text-2xl font-bold text-gray-900">{lockedBanks}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Piggy Banks Grid */}
        {!walletInfo?.isConnected ? (
          <div className="text-center py-12">
            <PiggyBankIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Connect Your Wallet</h3>
            <p className="text-gray-600 mb-6">Connect your MetaMask wallet to start using the Time-Locked Piggy Bank DApp!</p>
          </div>
        ) : piggyBanks.length === 0 ? (
          <div className="text-center py-12">
            <PiggyBankIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No piggy banks yet</h3>
            <p className="text-gray-600 mb-6">Create your first time-locked savings goal to get started!</p>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Create Your First Piggy Bank
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {piggyBanks.map((piggyBank) => (
              <PiggyBankCard
                key={piggyBank.id}
                piggyBank={piggyBank}
                onDeposit={handleDeposit}
                onWithdraw={handleWithdraw}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <CreatePiggyBankModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={createPiggyBank}
      />

      <TransactionModal
        isOpen={isTransactionModalOpen}
        onClose={() => setIsTransactionModalOpen(false)}
        onTransaction={handleTransaction}
        type={transactionType}
        piggyBankName={piggyBanks.find(pb => pb.id === selectedPiggyBankId)?.name || ''}
        maxWithdrawal={piggyBanks.find(pb => pb.id === selectedPiggyBankId)?.currentAmount || '0'}
      />
    </div>
  );
}

export default App;
