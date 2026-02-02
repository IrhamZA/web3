import { useState, useEffect } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { AuroraBackground } from "../components/reactbits/AuroraBackground";

import WalletCard from "../components/dashboard/WalletCard";
import TransactionList from "../components/dashboard/TransactionList";
import { BlockchainService } from "../services/blockchain";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Dashboard" },
    { name: "description", content: "dashboard" },
  ];
}

export default function Home() {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [contractData, setContractData] = useState<{ votes: number; isActive: boolean; lastUpdate: string } | null>(null);

  // Check connection on load
  useEffect(() => {
    async function init() {
      const connectedAddr = await BlockchainService.checkConnection();
      if (connectedAddr) {
        handleConnect(connectedAddr);
      }
    }
    init();
  }, []);

  const handleConnect = async (addr?: string) => {
    const userAddr = addr || (await BlockchainService.connectWallet());
    if (userAddr) {
      setAddress(userAddr);
      const bal = await BlockchainService.getBalance(userAddr);
      setBalance(bal);

      // Fetch Contract Data
      const data = await BlockchainService.getMockContractData();
      setContractData(data);
    }
  };

  const handleDisconnect = async () => {
    await BlockchainService.disconnectWallet();
    setAddress(null);
    setBalance(null);
    setContractData(null);
  };

  return (
    <AuroraBackground className="min-h-screen w-full">
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 font-sans">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 sm:mb-12">


          <div className="flex items-center gap-2 sm:gap-3">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              <span className="text-white inline-block">
                WEB3
              </span>
            </h1>
            <nav className="ml-6 hidden sm:block">
              <Link to="/contract" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Smart Contract
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-md">
            <div className={`w-2 h-2 rounded-full ${address ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-[10px] sm:text-xs text-slate-400 font-mono">
              {address ? "CONNECTED" : "DISCONNECTED"}
            </span>
          </div>
        </header>

        {/* Main Grid */}
        <main className="grid grid-cols-1 gap-6 sm:gap-8">

          {/* Top Section: Wallet & Contract Status */}
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <WalletCard
              address={address}
              balance={balance}
              contractData={contractData}
              onConnect={() => handleConnect()}
              onDisconnect={handleDisconnect}
            />
          </section>

          {/* Bottom Section: Backend Data */}
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            <TransactionList />
          </section>

        </main>
      </div>
    </AuroraBackground>
  );
}
