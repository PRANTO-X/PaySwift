import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Zap, Shield, CreditCard, Layers, ArrowUpRight } from 'lucide-react';

const FeatureCard = ({ title, desc, icon: Icon, className = "", delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ y: -5 }}
        className={`group relative overflow-hidden rounded-3xl bg-[#0F0F11] border border-white/5 p-8 transition-all duration-300 hover:border-white/10 hover:shadow-2xl hover:shadow-primary/10 ${className}`}
    >
        {/* Hover Gradient Blob */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-brand opacity-0 blur-3xl group-hover:opacity-10 transition-opacity duration-500" />

        <div className="relative z-10 flex flex-col h-full">
            <div className="mb-6 inline-flex p-3 rounded-2xl bg-white/5 border border-white/5 w-fit group-hover:scale-110 transition-transform duration-300">
                <Icon size={24} className="text-white" />
            </div>

            <h3 className="text-xl font-bold font-heading mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-brand transition-all duration-300">
                {title}
            </h3>

            <p className="text-white/50 leading-relaxed mb-8 flex-grow">
                {desc}
            </p>

            <div className="flex items-center gap-2 text-sm font-bold text-white/30 group-hover:text-white transition-colors">
                <span>Learn more</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
        </div>
    </motion.div>
);

const Features = () => {
    return (
        <section id="features" className="py-32 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-1/4 left-0 w-full h-[500px] bg-gradient-to-r from-violet-600/5 via-transparent to-blue-600/5 blur-3xl pointer-events-none" />

            <div className="container relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
                            Everything you need to <br />
                            <span className="text-primary-gradient">scale global payments</span>
                        </h2>
                        <p className="text-xl text-white/60 leading-relaxed">
                            One platform to accept payments, manage subscriptions, and payout effortlessly.
                            Built for speed and scale.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FeatureCard
                        title="Global Payments"
                        desc="Accept 135+ currencies and local payment methods everywhere with a single integration."
                        icon={Globe}
                        className="md:col-span-2 bg-gradient-to-br from-[#0F0F11] to-[#151518]"
                        delay={0.1}
                    />
                    <FeatureCard
                        title="Instant Payouts"
                        desc="Get your funds settle in seconds, not days. Real-time access to your revenue."
                        icon={Zap}
                        delay={0.2}
                    />
                    <FeatureCard
                        title="Fraud Protection"
                        desc="AI-powered radar detects and blocks fraud in real-time without blocking real customers."
                        icon={Shield}
                        delay={0.3}
                    />
                    <FeatureCard
                        title="Virtual Cards"
                        desc="Issue physical and virtual cards for your team and manage spend limits instantly."
                        icon={CreditCard}
                        className="md:col-span-2 bg-gradient-to-br from-[#0F0F11] to-[#151518]"
                        delay={0.4}
                    />
                </div>
            </div>
        </section>
    );
};

export default Features;
