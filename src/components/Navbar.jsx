import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Features', path: '/features' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Company', path: '/company' },
    ];

    // Check if a link is active based on current path
    const isActiveLink = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname + location.hash === path;
    };

    return (
        <React.Fragment>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className={`fixed z-50 transition-all duration-300 left-0 right-0 ${scrolled ? 'top-6' : 'top-0'
                    }`}
            >
                {/* 
                    Container:
                    - Scrolled: Floating Island (max-w-fit, rounded-full, glass)
                    - Top: Full width transparent container
                */}
                <div
                    className={`mx-auto transition-all duration-300 flex items-center justify-between ${scrolled
                        ? 'bg-black/40 backdrop-blur-md border border-white/10 rounded-full py-3 px-6 shadow-xl max-w-4xl'
                        : 'container px-6 py-6 bg-transparent'
                        }`}
                >
                    {/* Logo */}
                    <NavLink to="/" className="flex items-center gap-2 group shrink-0">
                        <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                            <span className="text-xl font-bold text-white">⚡</span>
                        </div>
                        <span className={`text-xl font-bold font-heading tracking-tight text-white ${scrolled ? 'hidden lg:block' : 'block'
                            }`}>
                            Pay<span className="text-primary-gradient">Swift</span>
                        </span>
                    </NavLink>

                    {/* Desktop Menu - Centered when scrolled */}
                    <ul className="hidden md:flex items-center gap-2 mx-4">
                        {navLinks.map((link) => {
                            const active = isActiveLink(link.path);
                            return (
                                <li key={link.name}>
                                    <NavLink
                                        to={link.path}
                                        className={`relative px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${active
                                            ? "text-white bg-white/10 shadow-inner"
                                            : "text-white/60 hover:text-white hover:bg-white/5"
                                            }`}
                                    >
                                        {link.name}
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-4 shrink-0">
                        <NavLink to="/login" className="text-white/80 hover:text-white font-medium text-sm transition-colors">
                            Login
                        </NavLink>
                        <NavLink to="/signup" className="bg-white text-black hover:bg-white/90 px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-white/5">
                            Get Started
                        </NavLink>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
                        onClick={() => setMobileOpen(true)}
                    >
                        <Menu size={24} />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Backdrop & Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm md:hidden"
                        />

                        {/* Drawer */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-[300px] z-[100] bg-[#0A0A0A] border-l border-white/10 md:hidden flex flex-col p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <span className="font-bold font-heading text-xl text-white">Menu</span>
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="p-2 text-white/50 hover:text-white transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <ul className="flex flex-col gap-2">
                                {navLinks.map((link, i) => (
                                    <li key={link.name}>
                                        <NavLink
                                            to={link.path}
                                            onClick={() => setMobileOpen(false)}
                                            className={({ isActive }) =>
                                                `block py-3 text-lg font-medium transition-colors ${isActive
                                                    ? 'text-white translate-x-2'
                                                    : 'text-white/50 hover:text-white'
                                                }`
                                            }
                                        >
                                            {({ isActive }) => (
                                                <div className="flex items-center gap-3">
                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="mobile-indicator"
                                                            className="w-1.5 h-1.5 rounded-full bg-gradient-brand"
                                                        />
                                                    )}
                                                    {link.name}
                                                </div>
                                            )}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto flex flex-col gap-4">
                                <div className="h-px w-full bg-white/10 mb-2"></div>
                                <NavLink to="/login" onClick={() => setMobileOpen(false)} className="w-full py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors font-medium text-center">
                                    Log In
                                </NavLink>
                                <NavLink to="/signup" onClick={() => setMobileOpen(false)} className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-white/90 transition-colors text-center">
                                    Get Started
                                </NavLink>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </React.Fragment>
    );
};

export default Navbar;
