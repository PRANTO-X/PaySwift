import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, CheckCircle, Code, Globe, BarChart3, Terminal } from 'lucide-react';

export const FeatureHero = () => (
    <section className="relative py-12 md:py-32 overflow-hidden text-center">
        <div className="hero-glow" />
        <div className="container relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                    <span className="text-primary font-medium tracking-wide text-sm">Features</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    The complete <br />
                    <span className="text-primary-gradient">financial stack</span>
                </h1>
                <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                    Designed for growth. Engineered for reliability. Experience the power of a fully integrated payment infrastructure.
                </p>
            </motion.div>
        </div>
    </section>
);

export const FeatureDeepDive = () => {
    return (
        <section className="py-20">
            <div className="container space-y-32">
                {/* Section 1: Global Reach */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
                            <Globe size={24} />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Global by design</h2>
                        <p className="text-lg text-white/60 leading-relaxed mb-8">
                            Accept payments from customers in over 135 currencies. We handle the complexity of local payment methods, taxes, and compliance so you don't have to.
                        </p>
                        <ul className="space-y-4">
                            {['Local payment methods', 'Automatic currency conversion', 'Localized checkout experiences'].map(item => (
                                <li key={item} className="flex items-center gap-3 text-white/80">
                                    <CheckCircle size={18} className="text-primary" /> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-brand blur-3xl opacity-20" />
                        <div className="modern-card min-h-[400px] flex items-center justify-center relative overflow-hidden group">
                            {/* Abstract Globe Visual */}
                            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20">
                                {Array.from({ length: 36 }).map((_, i) => (
                                    <div key={i} className="border border-white/10" />
                                ))}
                            </div>
                            <div className="relative z-10 text-center">
                                <div className="text-6xl mb-4">🌍</div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/10 backdrop-blur-md">
                                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                    <span className="text-sm font-mono">135+ Currencies Supported</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 2: DX */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute inset-0 bg-secondary blur-3xl opacity-20" />
                        <div className="modern-card p-0 overflow-hidden bg-[#0F0F11]">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                                <span className="ml-2 text-xs text-white/40 font-mono">payment-intent.js</span>
                            </div>
                            <div className="p-6 overflow-x-auto">
                                <code className="text-sm font-mono leading-relaxed">
                                    <span className="text-purple-400">const</span> <span className="text-blue-400">paymentIntent</span> = <span className="text-purple-400">await</span> stripe.<span className="text-yellow-400">paymentIntents</span>.<span className="text-blue-400">create</span>({'{'}
                                    <br />&nbsp;&nbsp;<span className="text-red-400">amount</span>: <span className="text-orange-400">1099</span>,
                                    <br />&nbsp;&nbsp;<span className="text-red-400">currency</span>: <span className="text-green-400">'usd'</span>,
                                    <br />&nbsp;&nbsp;<span className="text-red-400">payment_method_types</span>: [<span className="text-green-400">'card'</span>],
                                    <br />{'});'}
                                    <br />
                                    <br /><span className="text-gray-500">// Process payment</span>
                                    <br /><span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> api.<span className="text-blue-400">confirm</span>(paymentIntent);
                                </code>
                            </div>
                        </div>
                    </div>
                    <motion.div
                        className="order-1 lg:order-2"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
                            <Terminal size={24} />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for developers</h2>
                        <p className="text-lg text-white/60 leading-relaxed mb-8">
                            Our API is robust, documented, and easy to integrate. Spend less time fighting with integrations and more time building your product.
                        </p>
                        <ul className="space-y-4">
                            {['Typed client libraries', 'Interactive documentation', 'Real-time webhooks'].map(item => (
                                <li key={item} className="flex items-center gap-3 text-white/80">
                                    <Code size={18} className="text-primary" /> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Section 3: Insights */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="w-12 h-12 rounded-2xl bg-green-500/20 text-green-400 flex items-center justify-center mb-6">
                            <BarChart3 size={24} />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Real-time Insights</h2>
                        <p className="text-lg text-white/60 leading-relaxed mb-8">
                            Make data-driven decisions with our powerful reporting tools. Track revenue, churn, and customer behavior as it happens.
                        </p>
                        <button className="btn-secondary">View Demo Dashboard</button>
                    </motion.div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-green-500 blur-3xl opacity-10" />
                        <div className="modern-card p-8 border-white/10">
                            <div className="flex justify-between items-end mb-8">
                                <div>
                                    <div className="text-sm text-white/40 uppercase font-bold mb-1">Gross Volume</div>
                                    <div className="text-2xl sm:text-4xl font-bold">$482,900.00</div>
                                </div>
                                <div className="text-green-400 bg-green-400/10 px-3 py-1 rounded-full text-sm font-bold">+24%</div>
                            </div>
                            <div className="h-48 flex items-end justify-between gap-1">
                                {[30, 45, 35, 60, 50, 75, 60, 80, 70, 90, 85, 100].map((h, i) => (
                                    <div key={i} className="w-full bg-white/10 rounded-t-sm hover:bg-primary transition-colors duration-300" style={{ height: `${h}%`, opacity: 0.5 + (i * 0.04) }} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const SecuritySection = () => (
    <section className="py-24 relative overflow-hidden">
        <div className="container relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-12">Enterprise-grade security</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { title: 'PCI-DSS Compliant', desc: 'Level 1 Service Provider certification.', icon: Shield },
                    { title: 'End-to-end Encryption', desc: 'AES-256 for data at rest and in transit.', icon: Lock },
                    { title: 'fraud Detection', desc: 'Machine learning models to stop fraud.', icon: CheckCircle },
                ].map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                        <item.icon className="w-10 h-10 text-primary mb-4 mx-auto" />
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-white/60">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);
