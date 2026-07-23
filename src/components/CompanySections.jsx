import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Zap, Eye, Rocket, MapPin, Globe, Users, ArrowRight, Target, Shield, Award, Linkedin, Twitter } from 'lucide-react';

export const CompanyHero = () => (
    <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-primary/10 blur-[150px] rounded-full -z-10 animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full -z-10" />

        <div className="container relative z-10 text-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-md mb-8">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    <span className="text-primary font-medium tracking-wide text-sm uppercase">Our Mission</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight font-heading leading-tight">
                    Powering the <br />
                    <span className="text-primary-gradient">Future of Finance</span>
                </h1>

                <p className="text-xl md:text-2xl text-muted max-w-3xl mx-auto leading-relaxed mb-10">
                    We are building the financial infrastructure that enables ambitious companies to launch, scale, and thrive in the global internet economy.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="btn-primary group">
                        Join our Journey
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                    <button className="btn-secondary">
                        Read Our Story
                    </button>
                </div>
            </motion.div>
        </div>
    </section>
);

export const StatsSection = () => (
    <section className="py-20 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-white/[0.02]" />
        <div className="container relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Annual Volume', value: '$50B+', icon: Target },
                    { label: 'Global Businesses', value: '100k+', icon: Users },
                    { label: 'Uptime Guarantee', value: '99.99%', icon: Shield },
                    { label: 'Countries Served', value: '140+', icon: Globe }
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors group"
                    >
                        <div className="mb-4 p-3 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                            <stat.icon className="text-primary" size={24} />
                        </div>
                        <div className="text-2xl md:text-5xl font-bold mb-2 text-white tracking-tight">{stat.value}</div>
                        <div className="text-muted font-medium">{stat.label}</div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

export const ValuesGrid = () => (
    <section className="py-32 container">
        <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">Our Core DNA</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">The fundamental principles that guide our product decisions, engineering practices, and company culture.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Bento Grid Layout */}
            <div className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 hover:border-primary/50 transition-colors duration-500">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Rocket size={200} />
                </div>
                <div className="relative z-10 h-full flex flex-col justify-end">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
                        <Rocket size={24} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Think Big, Ship Fast</h3>
                    <p className="text-muted text-lg max-w-md">We challenge the status quo and aim for moonshots. Speed is our currency, but quality is our religion.</p>
                </div>
            </div>

            <div className="md:col-span-1 group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:border-primary/50 transition-colors duration-500">
                <div className="h-full flex flex-col justify-end">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
                        <Eye size={24} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Radical Transparency</h3>
                    <p className="text-muted">We share information openly and operate with open books and open minds.</p>
                </div>
            </div>

            <div className="md:col-span-1 group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:border-primary/50 transition-colors duration-500">
                <div className="h-full flex flex-col justify-end">
                    <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center mb-6 text-red-400">
                        <Heart size={24} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Users First</h3>
                    <p className="text-muted">We obsess over every pixel and every interaction to ensure customer success.</p>
                </div>
            </div>

            <div className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-bl from-white/5 to-white/[0.02] p-8 hover:border-primary/50 transition-colors duration-500">
                <div className="absolute bottom-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Award size={150} />
                </div>
                <div className="relative z-10 h-full flex flex-col justify-end">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-6 text-yellow-400">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Excellence in Everything</h3>
                    <p className="text-muted text-lg max-w-md">We don't settle for "good enough". We strive for world-class quality in our code, design, and operations.</p>
                </div>
            </div>
        </div>
    </section>
);

export const TeamGrid = () => (
    <section className="py-32 bg-[#080808] relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full" />

        <div className="container relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">Meet the Builders</h2>
                    <p className="text-muted text-lg max-w-xl">A global group of creators, thinkers, and builders working together to reshape the future of payments.</p>
                </div>
                <button className="btn-secondary group">
                    View Open Roles
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { name: 'Sarah Chen', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400' },
                    { name: 'David Miller', role: 'CTO', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400' },
                    { name: 'Elena Rodriguez', role: 'Head of Product', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400' },
                    { name: 'James Wilson', role: 'Head of Design', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400' }
                ].map((member, i) => (
                    <div key={i} className="group relative">
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-6 relative bg-white/5">
                            <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <div className="flex gap-4">
                                    <a href="#" className="p-2 bg-white/20 hover:bg-white text-white hover:text-black rounded-full backdrop-blur-md transition-colors">
                                        <Linkedin size={18} />
                                    </a>
                                    <a href="#" className="p-2 bg-white/20 hover:bg-white text-white hover:text-black rounded-full backdrop-blur-md transition-colors">
                                        <Twitter size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                        <p className="text-primary font-medium">{member.role}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export const OfficeLocations = () => (
    <section className="py-32 container text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 font-heading">Our Global Presence</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['San Francisco', 'New York', 'London', 'Singapore', 'Berlin', 'Tokyo'].map((city, i) => (
                <div key={i} className="group p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-primary/30 hover:bg-white/[0.05] transition-all duration-300">
                    <div className="w-12 h-12 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        <MapPin size={20} />
                    </div>
                    <span className="font-medium text-white/90">{city}</span>
                </div>
            ))}
        </div>
    </section>
);
