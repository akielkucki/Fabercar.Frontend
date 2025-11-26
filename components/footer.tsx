'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import React from "react";
import {addEmailToList} from "@/lib/requests";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Categories', href: '/categories' },
        { name: 'About', href: '/about' },
        { name: 'FAQ', href: '/faq' },
        { name: 'Contact', href: '/contact' },
        { name: 'Blog', href: '/blog' },
    ];

    const socialLinks = [
        { name: 'Facebook', href: '#', icon: Facebook },
        { name: 'Twitter', href: '#', icon: Twitter },
        { name: 'Instagram', href: '#', icon: Instagram },
        { name: 'LinkedIn', href: '#', icon: Linkedin },
    ];
    const [input, setInput] = React.useState<string>('');
    const [error, setError] = React.useState<boolean>(false);
    return (
        <footer className="bg-black text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-8">
                    {/* Brand Section */}
                    <div className={"flex gap-4 items-start justify-center"}>
                        <Link href="/" className="inline-flex items-center mb-4">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                                <span className="text-[#6B7280] text-xl font-bold">◎</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm">
                            Your trusted partner in finding the perfect vehicle. We make car buying simple and transparent.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="grid grid-cols-2 gap-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Stay Connected</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Subscribe for updates and exclusive offers.
                        </p>
                        <form className="flex flex-col mb-4">
                            <div className={"flex gap-2 mb-4"}>
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-white placeholder-gray-500 text-sm"
                                required
                                aria-label="Email address"
                                aria-describedby="email-helper-text"
                                name="email"
                                value={input}
                                onChange={(e)=>setInput(e.target.value)}
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-sm"
                                onClick={async (e: React.MouseEvent) => {
                                    e.preventDefault();

                                    const value = input.trim();

                                    // Very common, simple email validation pattern
                                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                                    if (!value || !emailRegex.test(value)) {
                                        setError(true);
                                        return;
                                    }

                                    try {
                                        await addEmailToList(value);
                                        setInput('');
                                        setError(false);
                                    } catch (err) {
                                        console.error(err);
                                        setError(true);
                                    }
                                }}
                            >
                                Subscribe
                            </button>
                            </div>
                            <div>
                                <span className={"text-md text-red-500"}>{error && 'Please enter a valid email'}</span>
                            </div>
                        </form>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                                        aria-label={social.name}
                                    >
                                        <Icon className="w-4 h-4" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        © {currentYear} Your Company. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-sm">
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="/cookies" className="hover:text-white transition-colors">
                            Cookies
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;