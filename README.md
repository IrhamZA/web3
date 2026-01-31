# Web3 Student Dashboard (Assignment Question 2)

This project is a React Router 7 application verifying full-stack and blockchain integration skills.

## Features
- **Frontend**: React + Tailwind + Framer Motion (Aurora Backgrounds, Spotlight Cards).
- **Backend**: Node.js/Express API (Simulating Transaction History).
- **Blockchain**: Ethers.js integration with Sepolia Testnet (MetaMask).

## Prerequisites
- Node.js (v18+)
- MetaMask Installed in Browser
- pnpm (recommended) or npm

## Installation

1. Install dependencies:
   ```bash
   pnpm install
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

## Notes for Grader
- The "Smart Contract" data is currently simulated (`blockchain.ts`) to avoid requiring a specific deployed contract address, but the `checkConnection` and `getBalance` are real live Web3 calls.
- The UI uses `reactbits` for the "Aurora" and "Decrypted Text" effects.
