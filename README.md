# Time-Locked Piggy Bank DApp

A decentralized application (DApp) for managing time-locked savings goals on the blockchain. Built with React, TypeScript, Tailwind CSS, and Ethereum smart contracts.

## Features

- 🏦 **Create Piggy Banks**: Set up savings goals with target amounts and lock dates
- 🔒 **Time-Locked Savings**: Money is locked until a specified date to encourage disciplined saving
- 💰 **Deposit & Withdraw**: Add ETH to your piggy banks or withdraw when unlocked
- 📊 **Progress Tracking**: Visual progress bars and statistics for all your savings goals
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Beautiful, intuitive interface built with Tailwind CSS
- 🔐 **Blockchain Security**: All data stored on-chain with smart contract guarantees

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Blockchain**: Ethereum + Solidity
- **Web3**: Ethers.js + MetaMask
- **Build Tool**: Vite
- **Linting**: ESLint + TypeScript ESLint

## 🚀 Live Demo

**Live Application**: [https://piggybank-dapp.vercel.app](https://piggybank-dapp.vercel.app)

## 📋 Setup Instructions

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/piggybank-dapp.git
   cd piggybank-dapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Deploy Smart Contract**
   - Use Remix IDE or Hardhat to deploy `contracts/PiggyBank.sol`
   - Deploy to your preferred network (mainnet, testnet, or local)

4. **Configure Environment**
   ```bash
   cp env.example .env
   # Edit .env with your contract address
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

### Production Deployment

The app is configured for easy deployment on Vercel, Netlify, or any static hosting platform.

## Usage

1. **Connect Wallet**: Click "Connect Wallet" to connect your MetaMask wallet
2. **Create a Piggy Bank**: Click "New Piggy Bank" to create a savings goal
3. **Set Target & Lock Date**: Specify how much ETH you want to save and when you want to unlock it
4. **Make Deposits**: Add ETH to your piggy banks anytime (requires gas fees)
5. **Withdraw When Unlocked**: Once the lock date passes, you can withdraw your savings
6. **Track Progress**: Monitor your savings progress with visual indicators

## Smart Contract Features

- **Time-Locked Savings**: Funds are locked until the specified timestamp
- **Owner-Only Operations**: Only the creator can deposit/withdraw from their piggy banks
- **Automatic Unlocking**: Piggy banks automatically unlock when the time limit is reached
- **Gas-Efficient**: Optimized for minimal gas usage
- **Event Logging**: All operations are logged as blockchain events

## Project Structure

```
src/
├── components/          # React components
│   ├── PiggyBankCard.tsx
│   ├── CreatePiggyBankModal.tsx
│   ├── TransactionModal.tsx
│   └── WalletConnection.tsx
├── lib/                 # Utilities and configurations
│   └── web3.ts         # Web3 and blockchain integration
├── types/               # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
contracts/
└── PiggyBank.sol       # Solidity smart contract
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details
