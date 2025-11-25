import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">
                        LockPump
                    </div>
                    <div className="hidden md:flex space-x-8 text-gray-300">
                        <a href="#features" className="hover:text-neon-purple transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-neon-purple transition-colors">How it Works</a>
                        <a href="#tools" className="hover:text-neon-purple transition-colors">Tools</a>
                        <a href="#security" className="hover:text-neon-purple transition-colors">Security</a>
                    </div>
                    <WalletMultiButton className="!bg-neon-purple hover:!bg-neon-blue !transition-colors !rounded-xl !font-bold" />
                </div>
            </nav>
            <main className="flex-grow pt-20">
                {children}
            </main>
            <footer className="bg-black border-t border-white/10 py-12">
                <div className="container mx-auto px-6 text-center text-gray-400">
                    <p>&copy; 2024 LockPump. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
