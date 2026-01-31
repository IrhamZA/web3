import { SpotlightCard } from "../reactbits/SpotlightCard";

interface WalletCardProps {
    address: string | null;
    balance: string | null;
    contractData: { votes: number; isActive: boolean; lastUpdate: string } | null;
    onConnect: () => void;
    onDisconnect: () => void;
}

export default function WalletCard({ address, balance, contractData, onConnect, onDisconnect }: WalletCardProps) {
    if (!address) {
        return (
            <SpotlightCard
                className="w-full h-40 sm:h-48 flex flex-col items-center justify-center p-4 sm:p-6 text-center group cursor-pointer" spotlightColor="rgba(59, 130, 246, 0.2)">
                <div onClick={onConnect}
                    className="z-10 flex flex-col items-center gap-3 sm:gap-4">
                    <div className="p-2.5 sm:p-3 bg-blue-500/10 rounded-full text-blue-400 group-hover:scale-110 transition-transform duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-6 sm:h-6"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></svg>
                    </div>
                    <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-100">Connect Wallet</h3>
                        <p className="text-slate-400 text-xs sm:text-sm mt-1">Access your dashboard</p>
                    </div>
                </div>
            </SpotlightCard>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full">
            {/* Balance Card */}
            <SpotlightCard className="h-40 sm:h-48 p-5 sm:p-8 flex flex-col justify-between" spotlightColor="rgba(16, 185, 129, 0.2)">
                <div className="flex justify-between items-start">
                    <span className="text-[10px] sm:text-sm text-slate-400 font-mono tracking-wider">TOTAL BALANCE</span>
                    <button
                        onClick={onDisconnect}
                        className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[10px] sm:text-xs font-mono border border-red-500/30 hover:border-red-500/50 transition-all duration-200 hover:scale-105"
                        title="Disconnect Wallet"
                    >
                        DISCONNECT
                    </button>
                </div>
                <div>
                    <div className="text-3xl sm:text-4xl font-bold text-white flex items-end gap-1.5 sm:gap-2">
                        <span className="text-white">{balance || "0.0"}</span>
                        <span className="text-lg sm:text-xl text-slate-500 mb-0.5 sm:mb-1">ETH</span>
                    </div>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1.5 sm:mt-2 font-mono">{address.slice(0, 6)}...{address.slice(-4)}</p>
                </div>
            </SpotlightCard>

            {/* Contract Status Card */}
            <SpotlightCard className="h-40 sm:h-48 p-5 sm:p-8 flex flex-col justify-between" spotlightColor="rgba(139, 92, 246, 0.2)">
                <div className="flex justify-between items-start">
                    <span className="text-[10px] sm:text-sm text-slate-400 font-mono tracking-wider">SMART CONTRACT</span>
                    <div className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs font-bold border ${contractData?.isActive ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}>
                        {contractData?.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </div>
                </div>
                <div className="space-y-3 sm:space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-1.5 sm:pb-2">
                        <span className="text-slate-300 text-xs sm:text-base">Total Votes</span>
                        <span className="text-white font-mono font-bold text-sm sm:text-base">{contractData ? contractData.votes.toString() : "..."}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-slate-300 text-xs sm:text-base">Network</span>
                        <span className="text-slate-400 font-mono text-[10px] sm:text-sm">Sepolia Testnet</span>
                    </div>
                </div>
            </SpotlightCard>
        </div>
    );
}
