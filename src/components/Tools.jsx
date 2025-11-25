import React, { useState } from 'react';

const Tools = () => {
    const [activeTab, setActiveTab] = useState('launch');

    return (
        <section id="tools" className="py-20 relative">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-12">
                    LockPump <span className="text-gradient">Tools</span>
                </h2>

                <div className="max-w-2xl mx-auto glass-card">
                    {/* Tabs */}
                    <div className="flex border-b border-white/10 mb-8">
                        {['launch', 'create-locked', 'sell'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-4 text-center font-bold transition-colors ${activeTab === tab
                                        ? 'text-neon-purple border-b-2 border-neon-purple'
                                        : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {tab.replace('-', ' ').toUpperCase()}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                        {activeTab === 'launch' && (
                            <div className="animate-fade-in">
                                <h3 className="text-2xl font-bold mb-4">Launch New Token</h3>
                                <div className="space-y-4">
                                    <input type="text" placeholder="Token Name" className="input-field" />
                                    <input type="text" placeholder="Token Symbol" className="input-field" />
                                    <input type="text" placeholder="Image URL" className="input-field" />
                                    <input type="number" placeholder="Initial Buy Amount (SOL)" className="input-field" />
                                    <button className="btn-primary w-full">Launch Token</button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'create-locked' && (
                            <div className="animate-fade-in">
                                <h3 className="text-2xl font-bold mb-4">Create Locked Coin</h3>
                                <p className="text-gray-400 mb-6">
                                    Automatically lock dev buys instantly upon creation.
                                </p>
                                <div className="space-y-4">
                                    <input type="text" placeholder="Token Name" className="input-field" />
                                    <input type="text" placeholder="Token Symbol" className="input-field" />
                                    <div className="flex items-center gap-4">
                                        <input type="checkbox" id="auto-lock" className="w-5 h-5 accent-neon-purple" defaultChecked />
                                        <label htmlFor="auto-lock" className="text-white">Enable Auto-Lock Mechanism</label>
                                    </div>
                                    <button className="btn-primary w-full bg-gradient-to-r from-neon-green to-green-600">
                                        Create & Lock
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'sell' && (
                            <div className="animate-fade-in">
                                <h3 className="text-2xl font-bold mb-4">Sell Tokens</h3>
                                <div className="space-y-4">
                                    <input type="text" placeholder="Mint Address" className="input-field" />
                                    <input type="number" placeholder="Amount to Sell (%)" className="input-field" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <button className="p-4 border border-white/20 rounded-lg hover:border-neon-purple transition-colors text-center">
                                            Pump.fun
                                        </button>
                                        <button className="p-4 border border-white/20 rounded-lg hover:border-neon-purple transition-colors text-center">
                                            Raydium
                                        </button>
                                    </div>
                                    <button className="btn-secondary w-full">Execute Sell</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Tools;
