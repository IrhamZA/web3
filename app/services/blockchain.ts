import { ethers } from "ethers";

declare global {
    interface Window {
        ethereum?: any;
    }
}

export const BlockchainService = {
    // Check if wallet is already connected
    async checkConnection(): Promise<string | null> {
        if (!window.ethereum) return null;
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        return accounts.length > 0 ? accounts[0] : null;
    },

    // Connect to MetaMask
    async connectWallet(): Promise<string | null> {
        if (!window.ethereum) {
            alert("Please install MetaMask!");
            return null;
        }
        try {
            const accounts = await window.ethereum.request({
                method: "eth_requestAccounts",
            });
            return accounts[0];
        } catch (error) {
            console.error("Connection failed", error);
            return null;
        }
    },

    // Get Balance in ETH
    async getBalance(address: string): Promise<string> {
        if (!window.ethereum) return "0.0";
        const provider = new ethers.BrowserProvider(window.ethereum);
        const balance = await provider.getBalance(address);
        return ethers.formatEther(balance);
    },

    // Disconnect wallet (clears app state)
    async disconnectWallet(): Promise<void> {
        // Note: MetaMask doesn't support programmatic disconnect
        // We just clear our app's state
        // User can manually disconnect from MetaMask extension if needed
        return Promise.resolve();
    },

    // Mock Contract Read (Simulating a call to a Sepolia contract)
    async getMockContractData() {
        // In a real app, you would create a Contract instance here:
        // const contract = new ethers.Contract(ADDRESS, ABI, provider);
        // return await contract.someFunction();

        // Simulating network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return {
            votes: 124,
            isActive: true,
            lastUpdate: "2 min ago"
        };
    }
};
