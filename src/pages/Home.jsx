import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import { ArrowRight, Activity } from 'lucide-react';

const Home = () => {
    return (
        <>
            <Hero />

            {/* TRUSTED BY */}
            <section className="py-12 border-b border-white/5">
                <div className="container">
                    <p className="text-center text-sm text-white/40 mb-8 uppercase tracking-widest font-semibold">Powering the world's best companies</p>
                    <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Stripe', 'Amazon', 'Shopify', 'Uber', 'Spotify'].map(brand => (
                            <h3 key={brand} className="text-2xl font-bold font-heading">{brand}</h3>
                        ))}
                    </div>
                </div>
            </section>

            <Features />

            {/* METRICS / DASH PREVIEW */}
            <section className="py-24 bg-white/[0.02]">
                <div className="container grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 text-sm font-medium mb-6 text-primary">
                            Real-time Analytics
                        </div>
                        <h2 className="text-4xl font-bold mb-6">Track your growth with <br /> precision insights.</h2>
                        <p className="text-lg mb-8">
                            Monitor your revenue, churn, and conversion rates in real-time. Our dashboard gives you the clarity you need to make better decisions.
                        </p>

                        <ul className="space-y-4">
                            {[
                                "Real-time revenue updates",
                                "Customer churn prediction",
                                "Multi-currency reporting",
                                "Automated tax reliability"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center">
                                        <Activity size={14} />
                                    </div>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl rounded-full"></div>
                        <div className="modern-card relative z-10 p-0 overflow-hidden border-white/10">
                            <div className="p-6 border-b border-white/10 flex justify-between items-center">
                                <h4 className="font-bold">Revenue Overview</h4>
                                <select className="bg-black/20 border border-white/10 rounded px-3 py-1 text-sm outline-none">
                                    <option>This Month</option>
                                </select>
                            </div>
                            <div className="p-8">
                                <div className="text-3xl font-bold mb-2">$124,500.00</div>
                                <div className="text-green-400 text-sm mb-8">▲ 12.5% vs last month</div>

                                <div className="h-[150px] flex items-end gap-2">
                                    {[40, 65, 45, 90, 75, 50, 80, 60, 95, 85].map((h, i) => (
                                        <div
                                            key={i}
                                            className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"
                                            style={{ height: `${h}%` }}
                                        ></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full -z-10"></div>
                <div className="container relative z-10">
                    <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
                        Ready to <span className="text-primary-gradient">launch?</span>
                    </h2>
                    <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
                        Join the thousands of developers and businesses using PaySwift to transform how they move money.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="btn-primary flex items-center justify-center gap-2">
                            Start Integration <ArrowRight size={20} />
                        </button>
                        <button className="btn-secondary">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
