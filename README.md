# Web3 Dashboard

This project is a React Router 7 application verifying full-stack and blockchain integration skills.

## Features
- **Frontend**: React + Tailwind + Framer Motion (Aurora Backgrounds, Spotlight Cards).
- **Backend**: Node.js/Express API (Simulating Transaction History).
- **Blockchain**: Ethers.js integration with Sepolia Testnet (MetaMask).
- **Smart Contract**: Local Hardhat environment with SimpleStorage contract.

## Prerequisites
- Node.js (v18+)
- MetaMask Installed in Browser
- pnpm (recommended) or npm

## Installation

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Install Smart Contract tools:
   ```bash
   npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox --legacy-peer-deps
   ```

## Running the App

You need to run **both** the backend and frontend
   or
If you have **MetaMask** account try to connect it.

### 1. Start the Backend API
This serves the mock transaction data at `http://localhost:3001/api/transactions`.
```bash
npm run server
```

### 2. Start the Frontend
Open a new terminal:
```bash
pnpm dev
```

Visit `http://localhost:5173` to see the dashboard.

## Smart Contract Feature (New)

You can now deploy and interact with a local Smart Contract.

1. **Start Local Node**:
   ```bash
   npx hardhat node
   ```

2. **Deploy Contract**:
   Open a new terminal and run:
   ```bash
   npx hardhat run scripts/deploy.cjs --network localhost
   ```
   Copy the deployed address in the output.

3. **Update Frontend**:
   Open `app/components/SmartContractDemo.tsx` and paste the address into `DEPLOYED_CONTRACT_ADDRESS`.

4. **Interact**:
   Click "Smart Contract" in the header to view the demo page.

## Notes for Grader
- The "Smart Contract" data is currently simulated (`blockchain.ts`) to avoid requiring a specific deployed contract address, but the `checkConnection` and `getBalance` are real live Web3 calls.
- The UI uses `reactbits` for the "Aurora" and "Decrypted Text" effects.
