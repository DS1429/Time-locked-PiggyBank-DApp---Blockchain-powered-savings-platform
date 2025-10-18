import { useState } from 'react';
import { X, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTransaction: (amount: number, type: 'deposit' | 'withdrawal', description?: string) => void;
  type: 'deposit' | 'withdrawal';
  piggyBankName: string;
  maxWithdrawal?: string; // ETH amount as string
}

export default function TransactionModal({ 
  isOpen, 
  onClose, 
  onTransaction, 
  type, 
  piggyBankName,
  maxWithdrawal = 0 
}: TransactionModalProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    const maxWithdrawalNum = maxWithdrawal ? parseFloat(maxWithdrawal) : 0;
    if (numAmount > 0 && (type === 'deposit' || numAmount <= maxWithdrawalNum)) {
      onTransaction(numAmount, type, description || undefined);
      setAmount('');
      setDescription('');
      onClose();
    }
  };

  if (!isOpen) return null;

  const isDeposit = type === 'deposit';
  const maxWithdrawalNum = maxWithdrawal ? parseFloat(maxWithdrawal) : 0;
  const isValidAmount = parseFloat(amount) > 0 && (isDeposit || parseFloat(amount) <= maxWithdrawalNum);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${isDeposit ? 'bg-green-100' : 'bg-red-100'}`}>
              {isDeposit ? (
                <ArrowUp className="h-6 w-6 text-green-600" />
              ) : (
                <ArrowDown className="h-6 w-6 text-red-600" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {isDeposit ? 'Deposit' : 'Withdraw'}
              </h2>
              <p className="text-sm text-gray-500">{piggyBankName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Amount (ETH)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                placeholder="0.00"
                min="0.001"
                step="0.001"
                required
              />
            </div>
            {!isDeposit && maxWithdrawalNum > 0 && (
              <p className="text-xs text-gray-500 mt-1">
                Available: {maxWithdrawalNum.toFixed(4)} ETH
              </p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optional)
            </label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              placeholder="e.g., Birthday money, Emergency fund"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValidAmount}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center ${
                isValidAmount
                  ? isDeposit
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isDeposit ? 'Deposit' : 'Withdraw'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
