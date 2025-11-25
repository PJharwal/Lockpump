import React from 'react';

const FeatureCard = ({ title, description, icon }) => (
    <div className="glass-card hover:border-neon-purple/50 transition-colors group">
        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </div>
);

const Features = () => {
    const features = [
        {
            title: "Auto-Lock Mechanism",
            description: "All dev buys are locked instantly upon creation.",
            icon: "🔒"
        },
        {
            title: "Anti-Dump Bot",
            description: "Live monitoring of dev wallets with real-time alerts.",
            icon: "🤖"
        },
        {
            title: "No Dev Abuse",
            description: "Prevent rug pulls and ensure fair launches.",
            icon: "🛡️"
        },
        {
            title: "Server-Side Secure",
            description: "Private keys never touch the browser. Deployment is handled securely.",
            icon: "☁️"
        },
        {
            title: "Transparent & Immutable",
            description: "Smart contracts are verified and locks are proven on-chain.",
            icon: "📜"
        },
        {
            title: "Multi-Platform Sell",
            description: "Seamlessly sell on Pump.fun and Raydium.",
            icon: "💱"
        }
    ];

    return (
        <section id="features" className="py-20 bg-black/30">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-16">
                    Why <span className="text-gradient">LockPump?</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
