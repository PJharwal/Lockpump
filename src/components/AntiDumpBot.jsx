import React from 'react';

const AntiDumpBot = () => {
    return (
        <section className="py-20 bg-black/50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl font-bold mb-6">
                            <span className="text-neon-green">Anti-Dump</span> Bot Protection
                        </h2>
                        <p className="text-gray-300 text-lg mb-8">
                            Our advanced monitoring system tracks dev wallets in real-time.
                            Get instant alerts for suspicious transfers, swaps, or dumps before they happen.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Real-time Dev Wallet Tracking",
                                "Instant Dump Alerts",
                                "Trust Score Analysis",
                                "Community Protection Shield"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <span className="text-neon-green">✓</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <div className="glass-card border-neon-green/30 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent animate-scan"></div>

                            <div className="space-y-4 font-mono text-sm">
                                <div className="flex justify-between text-gray-400 border-b border-white/10 pb-2">
                                    <span>ACTIVITY LOG</span>
                                    <span className="text-neon-green">● LIVE</span>
                                </div>

                                {[
                                    { time: "10:42:05", event: "Wallet 8x...9jK locked 50%", status: "SAFE", color: "text-green-400" },
                                    { time: "10:41:58", event: "Dev Wallet created token", status: "INFO", color: "text-blue-400" },
                                    { time: "10:41:12", event: "Suspicious transfer detected", status: "WARN", color: "text-yellow-400" },
                                    { time: "10:40:55", event: "Liquidity added to Raydium", status: "SAFE", color: "text-green-400" },
                                ].map((log, i) => (
                                    <div key={i} className="flex justify-between items-center">
                                        <span className="text-gray-500">{log.time}</span>
                                        <span className="text-gray-300">{log.event}</span>
                                        <span className={`font-bold ${log.color}`}>{log.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AntiDumpBot;
