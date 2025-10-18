# 🚀 Deployment Guide

## Quick Deploy Options

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Option 2: Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Option 3: GitHub Pages
```bash
npm run build
# Use GitHub Actions to deploy dist/ folder
```

## Environment Variables

Set these in your hosting platform:

- `VITE_CONTRACT_ADDRESS` - Your deployed smart contract address

## Smart Contract Deployment

### Testnet Deployment (Recommended for Demo)

1. **Go to Remix IDE**: https://remix.ethereum.org
2. **Create new file**: `PiggyBank.sol`
3. **Copy contract code** from `contracts/PiggyBank.sol`
4. **Compile** the contract
5. **Deploy** to Sepolia or Goerli testnet
6. **Copy contract address** and set as environment variable

### Mainnet Deployment (Production)

⚠️ **Only deploy to mainnet after thorough testing!**

1. Use the same process as testnet
2. Ensure you have enough ETH for gas fees
3. Verify the contract on Etherscan
4. Update environment variables

## Network Configuration

### For Testnet Users:
- **Network**: Sepolia/Goerli
- **Chain ID**: 11155111 (Sepolia) / 5 (Goerli)
- **Currency**: ETH

### For Mainnet Users:
- **Network**: Ethereum Mainnet
- **Chain ID**: 1
- **Currency**: ETH

## Troubleshooting

### Common Issues:

1. **"Contract not found"**
   - Verify contract address is correct
   - Ensure contract is deployed to the right network

2. **"Insufficient funds"**
   - Make sure wallet has ETH for gas fees
   - Check network is correct

3. **"Transaction failed"**
   - Increase gas limit in MetaMask
   - Check contract is not paused/locked

## Support

- 📧 Email: [your-email@example.com]
- 🐛 Issues: GitHub Issues
- 📖 Docs: README.md
