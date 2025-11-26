'use client';

import {useEffect, useRef, useState} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {usePathname} from "next/navigation";

const Navbar = () => {
    const pathName = usePathname()

    const [isOpen, setIsOpen] = useState(false);
    const [categoriesOpen, setCategoriesOpen] = useState(false);
    const scrollYSnapshot = useRef<number>(0); // Capture last scroll and check the difference ~25
    const [showMenu, setShowMenu] = useState<boolean>(true);
    const [menuTransparent, setMenuTransparent] = useState<boolean>(pathName === '/');

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', href: '/' },
        {
            name: 'Categories',
            href: '/categories',
            hasDropdown: true
        },
        { name: 'About', href: '/about' },
        { name: 'FAQ', href: '/faq' },
        { name: 'Contact', href: '/contact' },
        { name: 'Blog', href: '/blog' },
    ];

    const menuVariants = {
        closed: {
            x: '100%',
            transition: {
                type: 'spring',
                stiffness: 400,
                damping: 40,
            },
        },
        open: {
            x: 0,
            transition: {
                type: 'spring',
                stiffness: 400,
                damping: 40,
            },
        },
    };

    const linkVariants = {
        closed: { x: 50, opacity: 0 },
        open: (i: number) => ({
            x: 0,
            opacity: 1,
            transition: {
                delay: i * 0.1,
                type: 'spring',
                stiffness: 300,
                damping: 24,
            },
        }),
    };
    useEffect(() => {
        function captureScroll() {
            if (window.scrollY % 25 === 0) {
                if (scrollYSnapshot.current < window.scrollY) {
                    setShowMenu(true); //we're scrolling up (show the navbar menu)
                } else {
                    if (menuTransparent) {
                        setShowMenu(true)
                        return;
                    }
                    setShowMenu(false); //we're scrolling down (the user wants to view the page)
                }
                scrollYSnapshot.current = window.scrollY;
            }

        }
        window.addEventListener('scroll', captureScroll);
        return () => {
            window.removeEventListener('scroll', captureScroll);
        };
    }, [scrollYSnapshot, menuTransparent]);
    useEffect(() => {
        const handleScroll = () => {
            // Only handle transparency changes on the main page
            if (pathName !== '/') return;

            if (window.scrollY > 20 && menuTransparent) {
                setMenuTransparent(false); // only once when crossing threshold down
            } else if (window.scrollY <= 20 && !menuTransparent) {
                setMenuTransparent(true); // only once when crossing threshold up
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [menuTransparent, pathName]);


    return (
        <>
            <nav className={`bg-black/20 ${menuTransparent ? '' : 'backdrop-blur-md'} ${showMenu ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500 text-white px-6 py-4 fixed w-full top-0 z-50 shadow-lg`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                            <span className="text-[#6B7280] text-xl font-bold">◎</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">
                                <Link
                                    href={link.href}
                                    className="text-white hover:text-gray-200 transition-colors text-sm font-medium flex items-center gap-1"
                                >
                                    {link.name}
                                    {link.hasDropdown && (
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    )}
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden lg:flex items-center space-x-4">
                        {/*<Link*/}
                        {/*    href="/signin"*/}
                        {/*    className="text-white hover:text-gray-200 transition-colors text-sm font-medium flex items-center gap-2"*/}
                        {/*>*/}
                        {/*    <svg*/}
                        {/*        className="w-5 h-5"*/}
                        {/*        fill="none"*/}
                        {/*        stroke="currentColor"*/}
                        {/*        viewBox="0 0 24 24"*/}
                        {/*    >*/}
                        {/*        <path*/}
                        {/*            strokeLinecap="round"*/}
                        {/*            strokeLinejoin="round"*/}
                        {/*            strokeWidth={2}*/}
                        {/*            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"*/}
                        {/*        />*/}
                        {/*    </svg>*/}
                        {/*    Sign In*/}
                        {/*</Link>*/}
                        {/*<span className="text-white">|</span>*/}
                        {/*<Link*/}
                        {/*    href="/register"*/}
                        {/*    className="text-white hover:text-gray-200 transition-colors text-sm font-medium"*/}
                        {/*>*/}
                        {/*    Register*/}
                        {/*</Link>*/}
                        <Link
                            href="/submit-listing"
                            className="bg-white text-[#6B7280] px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Contact Us
                        </Link>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={toggleMenu}
                        className="lg:hidden z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                        aria-label="Toggle menu"
                    >
                        <motion.span
                            animate={isOpen ? { rotate: 45, y: 1 } : { rotate: 0, y: 0, x: 5 }}
                            transition={{ duration: 0.3 }}
                            className="w-6 h-0.5 bg-white block origin-center"
                        />
                        <motion.span
                            animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-6 h-0.5 bg-white block origin-center"
                        />
                    </button>
                </div>
            </nav>

            {/* Mobile Full-Screen Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        //eslint-disable-next-line
                        //@ts-ignore
                        variants={menuVariants}
                        className="fixed inset-0 bg-black z-40 lg:hidden flex flex-col items-center justify-center"
                    >
                        <div className="flex flex-col items-center space-y-8 w-full px-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    custom={i}
                                    //eslint-disable-next-line
                                    //@ts-ignore
                                    variants={linkVariants}
                                    className="w-full text-center"
                                >
                                    <Link
                                        href={link.href}
                                        onClick={toggleMenu}
                                        className="text-white text-3xl font-semibold hover:text-gray-200 transition-colors block"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            {/* Mobile Auth Links */}
                            <motion.div
                                custom={navLinks.length}
                                //eslint-disable-next-line
                                //@ts-ignore
                                variants={linkVariants}
                                className="flex flex-col items-center space-y-6 pt-8 border-t border-white/20 w-full"
                            >
                                {/*<Link*/}
                                {/*    href="/signin"*/}
                                {/*    onClick={toggleMenu}*/}
                                {/*    className="text-white text-2xl font-semibold hover:text-gray-200 transition-colors flex items-center gap-3"*/}
                                {/*>*/}
                                {/*    <svg*/}
                                {/*        className="w-6 h-6"*/}
                                {/*        fill="none"*/}
                                {/*        stroke="currentColor"*/}
                                {/*        viewBox="0 0 24 24"*/}
                                {/*    >*/}
                                {/*        <path*/}
                                {/*            strokeLinecap="round"*/}
                                {/*            strokeLinejoin="round"*/}
                                {/*            strokeWidth={2}*/}
                                {/*            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"*/}
                                {/*        />*/}
                                {/*    </svg>*/}
                                {/*    Sign In*/}
                                {/*</Link>*/}
                                {/*<Link*/}
                                {/*    href="/register"*/}
                                {/*    onClick={toggleMenu}*/}
                                {/*    className="text-white text-2xl font-semibold hover:text-gray-200 transition-colors"*/}
                                {/*>*/}
                                {/*    Register*/}
                                {/*</Link>*/}
                                <Link
                                    href="/submit-listing"
                                    onClick={toggleMenu}
                                    className="bg-white text-[#6B7280] px-8 py-3 rounded-full text-xl font-semibold hover:bg-gray-100 transition-colors mt-4"
                                >
                                    Contact Us
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;