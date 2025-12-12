import React from 'react';
import { Link } from 'react-router-dom';

export const LoginPage = () => (
    <div className="pt-32 pb-20 container flex items-center justify-center min-h-[60vh]">
        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl w-full max-w-md text-center">
            <h1 className="text-3xl font-bold mb-6">Welcome Back</h1>
            <p className="text-white/60 mb-8">This is a demo login page.</p>
            <div className="space-y-4">
                <input type="email" placeholder="Email" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                <input type="password" placeholder="Password" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                <button className="btn-primary w-full">Sign In</button>
            </div>
            <div className="mt-6 text-sm text-white/40">
                Don't have an account? <Link to="/signup" className="text-white hover:underline">Sign up</Link>
            </div>
        </div>
    </div>
);

export const SignupPage = () => (
    <div className="pt-32 pb-20 container flex items-center justify-center min-h-[60vh]">
        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl w-full max-w-md text-center">
            <h1 className="text-3xl font-bold mb-6">Create Account</h1>
            <p className="text-white/60 mb-8">Start your 30-day free trial.</p>
            <div className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                <input type="email" placeholder="Email" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                <input type="password" placeholder="Password" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                <button className="btn-primary w-full">Create Account</button>
            </div>
            <div className="mt-6 text-sm text-white/40">
                Already have an account? <Link to="/login" className="text-white hover:underline">Log in</Link>
            </div>
        </div>
    </div>
);
