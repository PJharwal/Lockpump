import React, { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Features from './components/Features';
import Tools from './components/Tools';
import AntiDumpBot from './components/AntiDumpBot';
import TokenLaunchForm from './components/TokenLaunchForm';

// Default styles that can be overridden by your app's CSS
import '@solana/wallet-adapter-react-ui/styles.css';

function App() {
    // The network can be set to 'devnet', 'testnet', or 'mainnet-beta'.
    const network = WalletAdapterNetwork.Devnet;

    // You can also provide a custom RPC endpoint.
    const endpoint = useMemo(() => clusterApiUrl(network), [network]);

    const wallets = useMemo(
        () => [
            new PhantomWalletAdapter(),
            new SolflareWalletAdapter(),
        ],
        [network]
    );

    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>
                    <Layout>
                        <Hero />
                        <div className="container mx-auto px-6 py-12">
                            <TokenLaunchForm />
                        </div>
                        <Features />
                        <Tools />
                        <AntiDumpBot />

                        {/* Security Section Placeholder */}
                        <section id="security" className="py-20 text-center">
                            <div className="container mx-auto px-6">
                                <h2 className="text-3xl font-bold mb-8">Bank-Grade <span className="text-neon-purple">Security</span></h2>
                                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                                    <div className="p-6 border border-white/10 rounded-xl">
                                        <h3 className="text-xl font-bold mb-2">Private Keys</h3>
                                        <p className="text-gray-400">Never touch the browser. All signing happens on secure servers.</p>
                                    </div>
                                    <div className="p-6 border border-white/10 rounded-xl">
                                        <h3 className="text-xl font-bold mb-2">Verified Contracts</h3>
                                        <p className="text-gray-400">Open source and audited smart contracts for transparency.</p>
                                    </div>
                                    <div className="p-6 border border-white/10 rounded-xl">
                                        <h3 className="text-xl font-bold mb-2">Immutable Locks</h3>
                                        <p className="text-gray-400">Liquidity locks are proven on-chain and cannot be reversed.</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </Layout>
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    );
}

export default App;
