import React from 'react';
import { Facebook, Twitter, Instagram, Send } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black/90 border-t border-white/10 pt-16 pb-8">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold">⚡ Pay<span className="text-primary-gradient">Swift</span></span>
                        </div>
                        <p className="text-muted text-sm max-w-xs">
                            The fastest, most secure way to send money globally. Join millions of users today.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer border-none text-white">
                                <Facebook size={18} />
                            </button>
                            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer border-none text-white">
                                <Twitter size={18} />
                            </button>
                            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer border-none text-white">
                                <Instagram size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold">Company</h4>
                        <ul className="flex flex-col gap-2 text-muted text-sm">
                            <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Press</li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold">Resources</h4>
                        <ul className="flex flex-col gap-2 text-muted text-sm">
                            <li className="hover:text-white cursor-pointer transition-colors">Support Center</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Developer API</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Status</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Security</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold">Stay Updated</h4>
                        <p className="text-muted text-sm">Subscribe to our newsletter.</p>
                        <div className="flex items-center bg-white/5 rounded-lg border border-white/10 p-1">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="bg-transparent border-none text-white flex-grow px-3 py-2 outline-none text-sm placeholder:text-gray-500"
                            />
                            <button
                                className="btn-primary flex items-center justify-center"
                                style={{ padding: '8px', borderRadius: '6px', minWidth: 'auto' }}
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-muted text-xs">
                    &copy; {new Date().getFullYear()} PaySwift. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
