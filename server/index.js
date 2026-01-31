import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock Data for "Recent Activity"
const transactions = [
    {
        id: 1,
        type: "Transaction",
        hash: "0x7a2...8b9a",
        amount: "0.1 ETH",
        status: "Success",
        date: "2023-10-27",
    },
    {
        id: 2,
        type: "Swap",
        hash: "0x1c4...9d2e",
        amount: "0.05 ETH",
        status: "Success",
        date: "2023-10-26",
    },
    {
        id: 3,
        type: "Vote",
        hash: "0x5f2...3a1c",
        amount: "0.0 ETH",
        status: "Success",
        date: "2023-10-25",
    },
    {
        id: 4,
        type: "Donation",
        hash: "0x9e1...7f4b",
        amount: "0.15 ETH",
        status: "Pending",
        date: "2023-10-24",
    },
    {
        id: 5,
        type: "Transaction",
        hash: "0x3b8...2d6a",
        amount: "0.5 ETH",
        status: "Success",
        date: "2023-10-20",
    },
];

app.get("/api/transactions", (req, res) => {
    res.json(transactions);
});

app.listen(PORT, () => {
    console.log(`Backend Server running on http://localhost:${PORT}`);
});
