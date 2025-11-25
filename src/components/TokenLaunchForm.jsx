import React, { useState, useCallback } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { Keypair, PublicKey, SystemProgram, Transaction } from '@solana/web3.js';
import { PumpFunSDK } from '../pumpfun-sdk/sdk'; // Adjust path if needed
import { AnchorProvider } from '@coral-xyz/anchor';
import BN from 'bn.js';

const TokenLaunchForm = () => {
    const { connection } = useConnection();
    const { publicKey, sendTransaction, wallet } = useWallet();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        symbol: '',
        description: '',
        twitter: '',
        telegram: '',
        website: '',
        image: null,
        initialBuy: 0,
        autoLock: true,
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
        }));
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const handleLaunch = async () => {
        if (!publicKey || !wallet) return alert('Please connect wallet');
        setLoading(true);

        try {
            const provider = new AnchorProvider(
                connection,
                wallet.adapter,
                { preflightCommitment: 'confirmed' }
            );

            const sdk = new PumpFunSDK(provider);

            const mintKeypair = Keypair.generate();
            const creator = publicKey;

            // 1. Upload Metadata (Image + JSON)
            // This part usually requires an IPFS upload or similar. 
            // For this demo, we'll assume we have a URI or mock it.
            const metadataUri = "https://example.com/metadata.json"; // Placeholder

            // 2. Create Token Transaction
            const createTxResult = await sdk.getCreateTxs(
                mintKeypair.publicKey,
                formData.name,
                formData.symbol,
                metadataUri,
                creator,
                creator
            );

            if (!createTxResult.success) {
                throw new Error(createTxResult.error.message);
            }

            const transaction = new Transaction().add(createTxResult.data);

            // 3. Initial Buy (if applicable)
            if (formData.initialBuy > 0) {
                const buyAmountSol = new BN(formData.initialBuy * 1e9); // Convert SOL to lamports
                const buyTxResult = await sdk.getBuyTxs(
                    await sdk.fetchGlobal(), // Need to fetch global state
                    mintKeypair.publicKey,
                    creator,
                    10, // Slippage (10 = 1%?)
                    new BN(0), // Token amount (calculated from SOL?)
                    buyAmountSol
                );

                if (buyTxResult.success) {
                    transaction.add(...buyTxResult.data);
                }
            }

            // Sign and Send
            transaction.feePayer = creator;
            transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
            transaction.partialSign(mintKeypair); // Mint needs to sign

            const signature = await sendTransaction(transaction, connection, { signers: [mintKeypair] });

            console.log("Transaction sent:", signature);
            alert(`Token Launched! Signature: ${signature}`);

        } catch (error) {
            console.error("Launch failed:", error);
            alert(`Launch failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-8 bg-black/50 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl shadow-neon-purple/20">
            {/* Progress Bar */}
            <div className="flex justify-between mb-8 relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10"></div>
                {[1, 2, 3].map((s) => (
                    <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step >= s ? 'bg-neon-purple text-white shadow-lg shadow-neon-purple/50' : 'bg-gray-800 text-gray-500'}`}>
                        {s}
                    </div>
                ))}
            </div>

            {/* Step 1: Token Details */}
            {step === 1 && (
                <div className="space-y-6 animate-fadeIn">
                    <h2 className="text-3xl font-bold text-white mb-6">Token Details</h2>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-gray-400 text-sm">Token Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-neon-purple focus:ring-1 focus:ring-neon-purple outline-none transition-all" placeholder="e.g. Super Pump" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-gray-400 text-sm">Token Symbol</label>
                            <input type="text" name="symbol" value={formData.symbol} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-neon-purple focus:ring-1 focus:ring-neon-purple outline-none transition-all" placeholder="e.g. PUMP" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-gray-400 text-sm">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-neon-purple focus:ring-1 focus:ring-neon-purple outline-none transition-all h-32" placeholder="Describe your token..."></textarea>
                    </div>
                    <div className="space-y-2">
                        <label className="text-gray-400 text-sm">Image</label>
                        <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-neon-purple transition-colors cursor-pointer">
                            <input type="file" name="image" onChange={handleInputChange} className="hidden" id="file-upload" />
                            <label htmlFor="file-upload" className="cursor-pointer text-gray-400 hover:text-white">
                                {formData.image ? formData.image.name : "Click to upload image"}
                            </label>
                        </div>
                    </div>
                    <button onClick={nextStep} className="w-full bg-gradient-to-r from-neon-purple to-neon-blue py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity mt-4">Next Step</button>
                </div>
            )}

            {/* Step 2: Socials & Options */}
            {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                    <h2 className="text-3xl font-bold text-white mb-6">Socials & Options</h2>
                    <div className="space-y-4">
                        <input type="text" name="twitter" value={formData.twitter} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none" placeholder="Twitter URL (Optional)" />
                        <input type="text" name="telegram" value={formData.telegram} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none" placeholder="Telegram URL (Optional)" />
                        <input type="text" name="website" value={formData.website} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none" placeholder="Website URL (Optional)" />
                    </div>

                    <div className="bg-white/5 p-6 rounded-xl border border-white/10 mt-6">
                        <h3 className="text-xl font-bold text-white mb-4">Launch Options</h3>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-300">Initial Buy (SOL)</span>
                            <input type="number" name="initialBuy" value={formData.initialBuy} onChange={handleInputChange} className="bg-black/50 border border-white/20 rounded-lg p-2 text-white w-32 text-right" step="0.1" min="0" />
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-300">Auto-Lock Liquidity</span>
                            <input type="checkbox" name="autoLock" checked={formData.autoLock} onChange={handleInputChange} className="w-6 h-6 accent-neon-purple" />
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button onClick={prevStep} className="w-1/3 bg-white/10 py-4 rounded-xl font-bold text-white hover:bg-white/20 transition-colors">Back</button>
                        <button onClick={nextStep} className="w-2/3 bg-gradient-to-r from-neon-purple to-neon-blue py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity">Review Launch</button>
                    </div>
                </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
                <div className="space-y-6 animate-fadeIn">
                    <h2 className="text-3xl font-bold text-white mb-6">Review Launch</h2>
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10 space-y-4">
                        <div className="flex justify-between"><span className="text-gray-400">Name</span><span className="text-white font-bold">{formData.name}</span></div>
                        <div className="flex justify-between"><span className="text-gray-400">Symbol</span><span className="text-white font-bold">{formData.symbol}</span></div>
                        <div className="flex justify-between"><span className="text-gray-400">Initial Buy</span><span className="text-neon-green font-bold">{formData.initialBuy} SOL</span></div>
                        <div className="flex justify-between"><span className="text-gray-400">Auto-Lock</span><span className={formData.autoLock ? "text-neon-green" : "text-red-500"}>{formData.autoLock ? "Enabled" : "Disabled"}</span></div>
                    </div>

                    <div className="bg-neon-purple/10 p-4 rounded-xl border border-neon-purple/30 text-center">
                        <p className="text-neon-purple text-sm">Estimated Cost: ~0.02 SOL + Initial Buy</p>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button onClick={prevStep} className="w-1/3 bg-white/10 py-4 rounded-xl font-bold text-white hover:bg-white/20 transition-colors">Back</button>
                        <button onClick={handleLaunch} disabled={loading} className="w-2/3 bg-gradient-to-r from-neon-green to-emerald-500 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
                            {loading ? "Launching..." : "ROCKET LAUNCH 🚀"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TokenLaunchForm;
