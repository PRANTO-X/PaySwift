import React from 'react';
import Pricing from '../components/Pricing';
import { Shield } from 'lucide-react';

const PricingPage = () => {
    return (
        <div className="pt-20">
            <Pricing />

            {/* FAQ / Trust snippet */}
            <div className="container py-12 mb-20">
                <div className="bg-white/5 border border-white/5 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0">
                            <Shield size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white mb-1">Money-back guarantee</h4>
                            <p className="text-white/60">Try PaySwift risk-free for 30 days. No questions asked.</p>
                        </div>
                    </div>
                    <button className="btn-secondary whitespace-nowrap">Read our policy</button>
                </div>
            </div>
        </div>
    );
};

export default PricingPage;
