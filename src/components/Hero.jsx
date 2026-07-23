import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-28 overflow-hidden">
            {/* Background Glow */}
            <div className="hero-glow"></div>

            <div className="container relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        <span className="text-sm font-medium tracking-wide">New: Virtual Card Issuing</span>
                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold leading-tight mb-8 tracking-tight">
                        Payments infrastructure <br />
                        <span className="text-primary-gradient">for the internet</span>
                    </h1>

                    <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Millions of companies of all sizes—from startups to Fortune 500s—use PaySwift’s software and APIs to accept payments, send payouts, and manage their businesses online.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="btn-primary flex items-center justify-center gap-2">
                            Start now <ArrowRight size={20} />
                        </button>
                        <button className="btn-secondary flex items-center justify-center gap-2">
                            <Play size={18} fill="currentColor" /> Watch Demo
                        </button>
                    </div>
                </motion.div>

                {/* Dashboard floating preview/abstract visual */}
                <motion.div
                    initial={{ opacity: 0, y: 100, rotateX: 20 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.4 }}
                    style={{ perspective: "1000px" }}
                    className="mt-20 px-4 -mb-32"
                >
                    <div className="relative mx-auto max-w-5xl rounded-t-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden shadow-2xl z-10 group">
                        {/* Ambient Glow behind */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-blue-600/20 blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>

                        {/* Mock Window Controls */}
                        <div className="relative h-12 border-b border-white/5 flex items-center px-4 gap-2 bg-white/5">
                            <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                            <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                            <div className="ml-4 h-6 w-64 bg-white/5 rounded-full flex items-center px-3">
                                <span className="text-[10px] text-white/20">payswift.io/dashboard</span>
                            </div>
                        </div>

                        {/* Dashboard Config */}
                        <div className="relative flex h-[450px] md:h-[550px] bg-[#0F0F11]">
                            {/* Sidebar */}
                            <div className="w-16 md:w-64 border-r border-white/5 p-4 flex flex-col gap-2">
                                <div className="h-8 w-8 md:w-32 bg-gradient-brand rounded-lg mb-8 opacity-90"></div>

                                {/* Active Tab */}
                                <div className="h-10 rounded-lg bg-white/10 flex items-center px-3 gap-3 border border-white/5">
                                    <div className="w-5 h-5 rounded bg-gradient-brand"></div>
                                    <div className="hidden md:block w-20 h-2 rounded bg-white/80"></div>
                                </div>

                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-10 rounded-lg hover:bg-white/5 flex items-center px-3 gap-3 transition-colors opacity-60">
                                        <div className="w-5 h-5 rounded bg-white/20"></div>
                                        <div className="hidden md:block w-16 h-2 rounded bg-white/20"></div>
                                    </div>
                                ))}

                                <div className="mt-auto h-32 rounded-xl bg-gradient-to-br from-violet-500/10 to-transparent border border-white/5 p-4 flex flex-col justify-end">
                                    <div className="w-8 h-8 rounded-full bg-violet-500 mb-2 flex items-center justify-center text-xs font-bold text-white">?</div>
                                    <div className="w-full h-2 rounded bg-white/10 mb-2"></div>
                                    <div className="w-2/3 h-2 rounded bg-white/10"></div>
                                </div>
                            </div>

                            {/* Main Content */}
                            <div className="flex-1 p-6 md:p-8 relative overflow-hidden">
                                {/* Header */}
                                <div className="flex justify-between items-center mb-10">
                                    <div>
                                        <div className="h-4 w-24 bg-white/20 rounded mb-2"></div>
                                        <div className="h-8 w-48 bg-white/10 rounded-lg"></div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="h-10 w-10 rounded-full bg-white/5 border border-white/5"></div>
                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 p-[1px]">
                                            <div className="w-full h-full rounded-full bg-black"></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                                    <div className="bg-[#1A1A1D] border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4">
                                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center text-xl">↗</div>
                                        </div>
                                        <div className="text-white/40 text-sm font-medium mb-1">Total Revenue</div>
                                        <div className="text-3xl font-bold text-white mb-2">$142,300</div>
                                        <div className="text-sm text-green-400 font-medium">+14.2%</div>
                                    </div>

                                    <div className="bg-[#1A1A1D] border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4">
                                            <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 text-fuchsia-500 flex items-center justify-center text-xl">★</div>
                                        </div>
                                        <div className="text-white/40 text-sm font-medium mb-1">Active Users</div>
                                        <div className="text-3xl font-bold text-white mb-2">8,420</div>
                                        <div className="text-sm text-green-400 font-medium">+5.4%</div>
                                    </div>

                                    <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl p-6 relative overflow-hidden text-white shadow-lg shadow-violet-900/20">
                                        <div className="absolute top-0 right-0 p-4 opacity-50">
                                            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl text-white">⚡</div>
                                        </div>
                                        <div className="text-white/80 text-sm font-medium mb-1">New MRR</div>
                                        <div className="text-3xl font-bold mb-2">$34,000</div>
                                        <div className="text-sm text-white/60 font-medium whitespace-nowrap">Target exceeded!</div>
                                    </div>
                                </div>

                                {/* Chart Area */}
                                <div className="bg-[#1A1A1D] border border-white/5 rounded-2xl p-6 h-64 w-full relative overflow-hidden">
                                    <div className="flex justify-between items-center mb-8">
                                        <div className="h-4 w-32 bg-white/20 rounded"></div>
                                        <div className="h-6 w-20 bg-white/5 rounded-full"></div>
                                    </div>
                                    <div className="absolute bottom-0 left-6 right-6 top-20 flex items-end justify-between gap-2">
                                        {[40, 70, 45, 90, 65, 80, 55, 95, 75, 60, 85, 50, 70, 90, 60].map((h, i) => (
                                            <div key={i} className="w-full h-full flex items-end relative group">
                                                <div
                                                    style={{ height: `${h}%` }}
                                                    className={`w-full rounded-t-sm transition-all duration-300 group-hover:scale-y-110 origin-bottom ${i === 7 ? 'bg-gradient-to-t from-violet-500 to-fuchsia-500 shadow-lg shadow-fuchsia-500/20' : 'bg-white/5 hover:bg-white/10'
                                                        }`}
                                                ></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Overlay Gradient for Fade effect at bottom */}
                        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#000] to-transparent z-20"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
