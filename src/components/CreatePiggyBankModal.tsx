import { useState } from 'react';
import { X, Calendar, Target, PiggyBank as PiggyBankIcon } from 'lucide-react';

interface CreatePiggyBankModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: { name: string; targetAmount: number; lockUntil: string }) => void;
}

export default function CreatePiggyBankModal({ isOpen, onClose, onCreate }: CreatePiggyBankModalProps) {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [lockUntil, setLockUntil] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && targetAmount && lockUntil) {
      onCreate({
        name,
        targetAmount: parseFloat(targetAmount),
        lockUntil: new Date(lockUntil).toISOString(),
      });
      setName('');
      setTargetAmount('');
      setLockUntil('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-pink-100 rounded-lg">
              <PiggyBankIcon className="h-6 w-6 text-pink-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Create New Piggy Bank</h2>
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
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Piggy Bank Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              placeholder="e.g., Vacation Fund"
              required
            />
          </div>

          <div>
            <label htmlFor="targetAmount" className="block text-sm font-medium text-gray-700 mb-2">
              Target Amount ($)
            </label>
            <input
              type="number"
              id="targetAmount"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              placeholder="1000"
              min="1"
              step="0.01"
              required
            />
          </div>

          <div>
            <label htmlFor="lockUntil" className="block text-sm font-medium text-gray-700 mb-2">
              Lock Until
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="date"
                id="lockUntil"
                value={lockUntil}
                onChange={(e) => setLockUntil(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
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
              className="flex-1 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
            >
              <Target className="h-4 w-4 mr-2" />
              Create Piggy Bank
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
