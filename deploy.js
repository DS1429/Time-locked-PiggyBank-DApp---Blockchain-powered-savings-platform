import { ethers } from "ethers";
import fs from "fs";

async function deployContract() {
  try {
    // Connect to local Hardhat network
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    
    // Use Hardhat's first account (has 10000 ETH)
    const wallet = new ethers.Wallet(
      "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
      provider
    );

    console.log("🚀 Deploying PiggyBank contract...");
    console.log("📍 Deployer address:", wallet.address);
    console.log("💰 Balance:", ethers.formatEther(await provider.getBalance(wallet.address)), "ETH");

    // Read compiled contract files
    const contractABI = JSON.parse(fs.readFileSync("./build/contracts_PiggyBank_sol_PiggyBank.abi", "utf8"));
    const contractBytecode = fs.readFileSync("./build/contracts_PiggyBank_sol_PiggyBank.bin", "utf8");

    // Create contract factory
    const PiggyBankFactory = new ethers.ContractFactory(contractABI, contractBytecode, wallet);

    // Deploy the contract
    console.log("⏳ Deploying contract...");
    const piggyBank = await PiggyBankFactory.deploy();
    
    console.log("⏳ Waiting for deployment confirmation...");
    await piggyBank.waitForDeployment();
    
    const contractAddress = await piggyBank.getAddress();
    console.log("✅ Contract deployed successfully!");
    console.log("📍 Contract Address:", contractAddress);
    console.log("🔗 Network: Local Hardhat (http://127.0.0.1:8545)");
    
    // Save contract address to .env file
    const envContent = `VITE_CONTRACT_ADDRESS=${contractAddress}\n`;
    fs.writeFileSync(".env", envContent);
    console.log("📝 Contract address saved to .env file");
    
    // Test the contract
    console.log("\n🧪 Testing contract...");
    const totalSavings = await piggyBank.getTotalUserSavings(wallet.address);
    console.log("💰 Total savings for deployer:", ethers.formatEther(totalSavings), "ETH");
    
    console.log("\n🎉 Deployment complete! Your PiggyBank contract is ready to use.");
    console.log("📋 Next steps:");
    console.log("   1. Update your frontend to use contract address:", contractAddress);
    console.log("   2. Connect MetaMask to http://127.0.0.1:8545");
    console.log("   3. Import the deployer account to MetaMask for testing");
    console.log("   4. Start using your DApp!");
    
  } catch (error) {
    console.error("❌ Deployment failed:", error.message);
  }
}

deployContract();