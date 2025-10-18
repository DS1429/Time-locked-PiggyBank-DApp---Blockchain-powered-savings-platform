# 🚀 Deployment Guide - PiggyBank DApp

## Quick Deployment Options

### Option 1: Vercel (Recommended)

**Steps:**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub account
3. Click "New Project"
4. Import your `piggybank-dapp` repository
5. Click "Deploy"

**Configuration:**
- Build Command: `npm run build`
- Output Directory: `dist`
- Framework: Vite

**Result:** Your app will be live at `https://piggybank-dapp.vercel.app`

---

### Option 2: Netlify

**Steps:**
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub account
3. Click "New site from Git"
4. Choose your `piggybank-dapp` repository
5. Build settings are auto-detected
6. Click "Deploy site"

**Result:** Your app will be live at `https://piggybank-dapp.netlify.app`

---

### Option 3: GitHub Pages

**Steps:**
1. Push your code to GitHub (already done)
2. Go to your repository settings
3. Scroll to "Pages" section
4. Source: "GitHub Actions"
5. The workflow will automatically deploy

**Result:** Your app will be live at `https://YOUR_USERNAME.github.io/piggybank-dapp`

---

## Important Notes

### Contract Address for Production
- Currently configured for local development
- For production, you need to deploy the contract to a testnet (Sepolia, Goerli) or mainnet
- Update the `VITE_CONTRACT_ADDRESS` in your environment variables

### MetaMask Network Configuration
Users will need to:
1. Connect MetaMask
2. Add the network (testnet/mainnet)
3. Import test accounts or use their own

### Environment Variables
- Create `.env.production` file with production contract address
- Update `VITE_CONTRACT_ADDRESS` for your deployed contract

## Production Checklist

- [ ] Deploy smart contract to testnet/mainnet
- [ ] Update contract address in environment variables
- [ ] Test all functionality on deployed network
- [ ] Update MetaMask network configuration
- [ ] Verify wallet connection works
- [ ] Test piggy bank creation and transactions

## Support

If you encounter issues:
1. Check browser console for errors
2. Verify MetaMask is connected to correct network
3. Ensure contract address is correct
4. Check if contract is deployed and verified

---

**Happy Deploying! 🎉**
