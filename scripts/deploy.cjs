const hre = require("hardhat");

async function main() {
    const SimpleStorage = await hre.ethers.getContractFactory("SimpleStorage");
    const simpleStorage = await SimpleStorage.deploy("Hello Web3!");

    await simpleStorage.waitForDeployment();

    console.log("SimpleStorage deployed to:", await simpleStorage.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
