import type { MetaFunction } from "react-router";
import SmartContractDemo from "~/components/SmartContractDemo";

export const meta: MetaFunction = () => {
    return [
        { title: "Smart Contract Demo" },
        { name: "description", content: "Interact with SimpleStorage contract" },
    ];
};

export default function ContractRoute() {
    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col">
            <div className="flex-1 flex flex-col items-center justify-center p-4">
                <SmartContractDemo />
            </div>
        </div>
    );
}
