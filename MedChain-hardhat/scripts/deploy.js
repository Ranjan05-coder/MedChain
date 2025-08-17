const hre = require("hardhat");
const fs = require("fs");

async function main() {
  const MedChain = await hre.ethers.getContractFactory("MedChain");
  const medchain = await MedChain.deploy();
  await medchain.waitForDeployment();

  const address = await medchain.getAddress();
  console.log("✅ MedChain deployed to:", address);

  // Save the address to a file
  fs.writeFileSync("contract_address.txt", address);
  console.log("📄 Contract address saved to contract_address.txt");
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});

