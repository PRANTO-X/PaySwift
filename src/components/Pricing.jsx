import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const PricingCard = ({ title, price, description, features, recommended = false, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className={`modern-card flex flex-col relative h-full ${recommended ? 'border-primary/50 shadow-2xl shadow-primary/10' : 'border-white/10'}`}
    >
        {recommended && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-brand text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                Most Popular
            </div>
        )}

        <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
            <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-white">{price}</span>
                {price !== 'Custom' && <span className="text-white/40">/month</span>}
            </div>
            <p className="text-white/60 text-sm leading-relaxed">{description}</p>
        </div>

        <ul className="space-y-4 mb-8 flex-1">
            {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                    <Check size={16} className={`shrink-0 mt-0.5 ${recommended ? 'text-primary' : 'text-white/40'}`} />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>

        <button className={`w-full py-3 rounded-xl font-bold transition-all ${recommended
                ? 'bg-white text-black hover:scale-105'
                : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
            }`}>
            {price === 'Custom' ? 'Contact Sales' : 'Get Started'}
        </button>
    </motion.div>
);

const Pricing = () => {
    const tiers = [
        {
            title: 'Starter',
            price: '$0',
            description: 'Perfect for startups and side projects just getting started.',
            features: [
                'Accept payments online',
                'Standard payouts (T+2)',
                'Basic fraud protection',
                '24/7 email support',
                'Up to $10k volume/month'
            ]
        },
        {
            title: 'Growth',
            price: '$99',
            description: 'For growing businesses that need more power and flexibility.',
            recommended: true,
            features: [
                'Everything in Starter',
                'Instant payouts',
                'Advanced fraud radar',
                'Multi-currency support',
                'API access & Webhooks',
                'Priority support'
            ]
        },
        {
            title: 'Enterprise',
            price: 'Custom',
            description: 'Tailored solutions for large-scale transaction volumes.',
            features: [
                'Everything in Growth',
                'Dedicated success manager',
                'Lowest transaction fees',
                'Custom clearance times',
                'SSO & Granular permissions',
                'SLA guarantees'
            ]
        }
    ];

    return (
        <section className="py-20 relative">
            {/* Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/20 blur-[120px] rounded-full -z-10" />

            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple, transparent pricing</h2>
                    <p className="text-xl text-white/60">
                        No hidden fees. No setup charges. Just pay as you grow.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {tiers.map((tier, i) => (
                        <PricingCard key={i} {...tier} delay={i * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
