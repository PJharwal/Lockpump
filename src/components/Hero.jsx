import React from 'react';

const Hero = () => {
    return (
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/20 rounded-full blur-[100px]"></div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    Secure Every <span className="text-gradient">Dev Buy</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
                    Launch tokens with auto-locked dev buys. No rugs. No excuses.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center">
                    <button className="btn-primary text-lg">Launch Token</button>
                    <button className="btn-secondary text-lg">Create Locked Coin</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
