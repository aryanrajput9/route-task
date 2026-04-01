import React from 'react'

function Dashboard() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Crypto Dashboard</h1>
                <button className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-700">
                    New Project
                </button>
            </div>

            {/* Top Cards */}
            <div className="grid grid-cols-5 gap-4 mb-6">

                {/* Card */}
                <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
                    <p className="text-gray-400">Total Balance</p>
                    <h2 className="text-xl font-bold">$53,252</h2>
                    <p className="text-green-400 text-sm">+6.15%</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
                    <p className="text-gray-400">BTC/USD</p>
                    <h2 className="text-xl font-bold">$23,077</h2>
                    <p className="text-sm text-gray-400">Volume: 132k</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
                    <p className="text-gray-400">LTC/BTC</p>
                    <h2 className="text-xl font-bold">0.00256</h2>
                </div>

                <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
                    <p className="text-gray-400">ETH/BTC</p>
                    <h2 className="text-xl font-bold">0.07334</h2>
                </div>

                <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
                    <p className="text-gray-400">XMR/BTC</p>
                    <h2 className="text-xl font-bold">0.006854</h2>
                </div>

            </div>

            {/* Main Section */}
            <div className="grid grid-cols-3 gap-6">

                {/* Chart Section */}
                <div className="col-span-2 bg-gray-900 p-6 rounded-2xl shadow-xl">

                    <div className="flex justify-between mb-4">
                        <h2 className="text-lg font-semibold">LTC/BTC</h2>
                        <div className="space-x-2">
                            <button className="px-2 py-1 bg-gray-700 rounded">1m</button>
                            <button className="px-2 py-1 bg-blue-600 rounded">5m</button>
                            <button className="px-2 py-1 bg-gray-700 rounded">30m</button>
                        </div>
                    </div>

                    {/* 🔥 Black Chart Area (No Candles) */}
                    <div className="h-[300px] bg-black rounded-xl flex items-center justify-center">
                        <p className="text-gray-500">Chart Area</p>
                    </div>

                </div>

                {/* Market List */}
                <div className="bg-gray-900 p-4 rounded-2xl shadow-xl">
                    <h2 className="mb-4 font-semibold">Markets</h2>

                    <div className="space-y-3">
                        {[
                            { coin: "ETH", change: "+1.91" },
                            { coin: "XRP", change: "+0.64" },
                            { coin: "ETC", change: "-6.71" },
                            { coin: "LTC", change: "+1.88" },
                            { coin: "XMR", change: "-1.26" },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="flex justify-between bg-gray-800 p-3 rounded-lg"
                            >
                                <span>{item.coin}</span>
                                <span
                                    className={
                                        item.change.includes("+")
                                            ? "text-green-400"
                                            : "text-red-400"
                                    }
                                >
                                    {item.change}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Dashboard
