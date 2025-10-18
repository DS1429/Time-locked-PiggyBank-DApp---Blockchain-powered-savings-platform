#!/bin/bash

# PiggyBank DApp Project Setup Script
echo "🏦 Setting up PiggyBank DApp Project..."

# Get project name from user
read -p "Enter your GitHub username: " GITHUB_USERNAME
read -p "Enter your project name (default: piggybank-dapp): " PROJECT_NAME
PROJECT_NAME=${PROJECT_NAME:-piggybank-dapp}

echo "📁 Creating project directory: $PROJECT_NAME"
mkdir -p "../$PROJECT_NAME"
cp -r . "../$PROJECT_NAME/"
cd "../$PROJECT_NAME"

echo "🔧 Initializing Git repository..."
git init
git add .
git commit -m "Initial commit: PiggyBank DApp with blockchain integration"

echo "📝 Creating GitHub repository..."
gh repo create $PROJECT_NAME --public --description "Time-Locked Piggy Bank DApp - Blockchain-powered savings with time locks"

echo "🚀 Pushing to GitHub..."
git remote add origin https://github.com/$GITHUB_USERNAME/$PROJECT_NAME.git
git branch -M main
git push -u origin main

echo "🌐 Setting up Vercel deployment..."
vercel --prod

echo "✅ Project setup complete!"
echo "📍 GitHub: https://github.com/$GITHUB_USERNAME/$PROJECT_NAME"
echo "🌐 Live URL: Check Vercel dashboard for deployment URL"
echo ""
echo "🎯 Next steps:"
echo "1. Deploy your smart contract to a testnet (Sepolia/Goerli)"
echo "2. Update the contract address in Vercel environment variables"
echo "3. Test the live application"
echo ""
echo "🔧 For local development:"
echo "cd $PROJECT_NAME && npm run dev"
