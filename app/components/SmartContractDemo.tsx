import { useState } from "react";
import { ethers } from "ethers";
import { motion } from "framer-motion";

// Minimal ABI for the SimpleStorage contract
const CONTRACT_ABI = [
    "function getMessage() view returns (string)",
    "function setMessage(string newMessage)",
    "event MessageChanged(string newMessage)"
];

// NOTE: Update this address after deploying your contract!
// run: npx hardhat run scripts/deploy.cjs --network localhost
const DEPLOYED_CONTRACT_ADDRESS = "";

export default function SmartContractDemo() {
    const [message, setMessage] = useState<string>("Connect to read");
    const [newMessage, setNewMessage] = useState("");
    const [contract, setContract] = useState<ethers.Contract | null>(null);
    const [account, setAccount] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const connectWallet = async () => {
        if (typeof window !== "undefined" && (window as any).ethereum) {
            try {
                setLoading(true);
                const provider = new ethers.BrowserProvider((window as any).ethereum);
                await provider.send("eth_requestAccounts", []);
                const signer = await provider.getSigner();
                const address = await signer.getAddress();
                setAccount(address);

                if (!DEPLOYED_CONTRACT_ADDRESS) {
                    setStatus("Warning: Contract address not set. Update SmartContractDemo.tsx");
                    setLoading(false);
                    return;
                }

                const c = new ethers.Contract(DEPLOYED_CONTRACT_ADDRESS, CONTRACT_ABI, signer);
                setContract(c);

                // Try fetch initial
                try {
                    const msg = await c.getMessage();
                    setMessage(msg);
                } catch (e) {
                    console.error("Error fetching message", e);
                    setStatus("Error fetching message from contract");
                }

                setLoading(false);
            } catch (e) {
                console.error(e);
                setStatus("Failed to connect wallet");
                setLoading(false);
            }
        } else {
            alert("Please install MetaMask!");
        }
    };

    const handleUpdate = async () => {
        if (!contract) return;
        try {
            setLoading(true);
            setStatus("Initiating transaction...");
            const tx = await contract.setMessage(newMessage);
            setStatus("Transaction sent! Waiting for confirmation...");
            await tx.wait();
            const msg = await contract.getMessage();
            setMessage(msg);
            setStatus("Message updated successfully!");
            setNewMessage("");
        } catch (e) {
            console.error(e);
            setStatus("Transaction failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[500px] flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="backdrop-blur-xl bg-white/10 dark:bg-black/40 border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-md relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-6 text-center">
                    Smart Contract
                </h2>

                {!account ? (
                    <div className="text-center">
                        <p className="text-gray-400 mb-8">Connect your wallet to interact with the SimpleStorage contract.</p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={connectWallet}
                            disabled={loading}
                            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all"
                        >
                            {loading ? "Connecting..." : "Connect Wallet"}
                        </motion.button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <label className="text-xs uppercase tracking-wider text-gray-500 block mb-1">Connected Account</label>
                            <div className="font-mono text-sm text-blue-300 truncate">{account}</div>
                        </div>

                        <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
                            <label className="text-xs uppercase tracking-wider text-gray-500 block mb-2">Current Value</label>
                            <div className="text-2xl font-bold text-white break-words">"{message}"</div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-400 ml-1">Update Message</label>
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type new message..."
                                    className="w-full mt-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-600"
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleUpdate}
                                disabled={loading || !newMessage}
                                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-white shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Processing..." : "Write to Chain"}
                            </motion.button>
                        </div>

                        {status && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className={`text-center text-sm ${status.includes("succ") ? "text-green-400" : status.includes("Wait") ? "text-yellow-400" : "text-red-400"}`}
                            >
                                {status}
                            </motion.div>
                        )}

                        {!DEPLOYED_CONTRACT_ADDRESS && (
                            <div className="text-xs text-yellow-500/80 text-center mt-4 p-2 bg-yellow-500/10 rounded">
                                DEV NOTE: Deploy contract and update address in code.
                            </div>
                        )}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
