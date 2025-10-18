import { PiggyBank } from '../types';
import { Calendar, Lock, Unlock, PiggyBank as PiggyBankIcon, DollarSign } from 'lucide-react';
import { ethers } from 'ethers';

interface PiggyBankCardProps {
  piggyBank: PiggyBank;
  onDeposit: (id: number) => void;
  onWithdraw: (id: number) => void;
}

export default function PiggyBankCard({ piggyBank, onDeposit, onWithdraw }: PiggyBankCardProps) {
  const currentAmountEth = parseFloat(ethers.formatEther(piggyBank.currentAmount));
  const targetAmountEth = parseFloat(ethers.formatEther(piggyBank.targetAmount));
  const progress = (currentAmountEth / targetAmountEth) * 100;
  const isLocked = piggyBank.isLocked && new Date(piggyBank.lockUntil * 1000) > new Date();
  const daysUntilUnlock = Math.ceil((piggyBank.lockUntil * 1000 - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-pink-100 rounded-lg">
            <PiggyBankIcon className="h-6 w-6 text-pink-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{piggyBank.name}</h3>
            <p className="text-sm text-gray-500">
              {isLocked ? (
                <span className="flex items-center text-orange-600">
                  <Lock className="h-4 w-4 mr-1" />
                  Locked for {daysUntilUnlock} more days
                </span>
              ) : (
                <span className="flex items-center text-green-600">
                  <Unlock className="h-4 w-4 mr-1" />
                  Unlocked
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">
            {currentAmountEth.toFixed(4)} ETH
          </p>
          <p className="text-sm text-gray-500">
            of {targetAmountEth.toFixed(4)} ETH
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{progress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-pink-500 to-purple-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      {/* Lock Date */}
      <div className="flex items-center text-sm text-gray-600 mb-4">
        <Calendar className="h-4 w-4 mr-2" />
        <span>
          {isLocked ? `Unlocks on ${new Date(piggyBank.lockUntil * 1000).toLocaleDateString()}` : 'Unlocked'}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={() => onDeposit(piggyBank.id)}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
        >
          <DollarSign className="h-4 w-4 mr-2" />
          Deposit
        </button>
        <button
          onClick={() => onWithdraw(piggyBank.id)}
          disabled={isLocked}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center ${
            isLocked
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          Withdraw
        </button>
      </div>
    </div>
  );
}
