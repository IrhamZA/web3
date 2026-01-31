import { useEffect, useState } from "react";

interface Transaction {
    id: number;
    type: string;
    hash: string;
    amount: string;
    status: string;
    date: string;
}

export default function TransactionList() {
    const [data, setData] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:3001/api/transactions")
            .then((res) => res.json())
            .then((data) => {
                setData(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch transactions", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl p-4 sm:p-6 backdrop-blur-sm min-h-[300px] sm:min-h-[400px]">
            <h3 className="text-base sm:text-lg font-semibold text-slate-200 mb-4 sm:mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 sm:w-5 sm:h-5"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></svg>
                Recent Activity
            </h3>

            {loading ? (
                <div className="space-y-4 animate-pulse">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-16 bg-slate-800/50 rounded-lg"></div>
                    ))}
                </div>
            ) : (
                <div className="space-y-2 sm:space-y-3">
                    {data.map((tx) => (
                        <div
                            key={tx.id}
                            className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-slate-900/40 border border-slate-800/50 hover:bg-slate-800/60 transition-colors group"
                        >
                            <div className="flex items-center gap-2.5 sm:gap-4">
                                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${tx.type === 'Transaction' ? 'bg-blue-500/20 text-blue-400' :
                                    tx.type === 'Swap' ? 'bg-purple-500/20 text-purple-400' :
                                        'bg-pink-500/20 text-pink-400'
                                    }`}>
                                    {tx.type === 'Transaction' && <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-[18px] sm:h-[18px]"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>}
                                    {tx.type === 'Swap' && <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-[18px] sm:h-[18px]"><path d="m16 3 4 4-4 4" /><path d="M20 7H4" /><path d="m8 21-4-4 4-4" /><path d="M4 17h16" /></svg>}
                                    {tx.type !== 'Transaction' && tx.type !== 'Swap' && <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-[18px] sm:h-[18px]"><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>}
                                </div>
                                <div>
                                    <p className="text-slate-200 font-medium text-sm sm:text-base">{tx.type}</p>
                                    <p className="text-[10px] sm:text-xs text-slate-500 font-mono">{tx.date}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 sm:gap-6">
                                <span className="text-slate-300 font-mono text-xs hidden lg:block bg-slate-900 px-2 py-1 rounded border border-slate-800">
                                    {tx.hash}
                                </span>
                                <div className="text-right">
                                    <p className="text-slate-200 font-bold text-sm sm:text-base">{tx.amount}</p>
                                    <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full ${tx.status === 'Success' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                                        }`}>
                                        {tx.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
