'use client';

import Link from 'next/link';
import {motion} from 'framer-motion';
import {ArrowBigUp, ChevronRight, EvCharger, Fuel} from 'lucide-react';
import Image from "next/image";
import {Car} from "@/lib/types";
import HeroForm from "@/components/ui/heroform";

export default function Hero({cars}: {cars: Car[]}) {

    return (
        <div className="min-h-screen">
            <section className="min-h-screen relative overflow-hidden flex items-end">
                <div className={"w-full h-full absolute bg-black"}>
                    <Image
                        src={"/rs6.avif"}
                        alt="Mercedes-Benz C Class"
                        className="w-full h-full relative brightness-[0.45] object-cover object-left"
                        fill
                    />
                </div>
                <div className="lg:w-[80%] w-full mx-auto px-6 lg:px-12 relative z-10">
                    <div className="flex lg:flex-row flex-col gap-12 items-center justify-between ">
                        {/* Left Side - Hero Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-8"
                        >
                            {/* Main Headline */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                                    Experience<br/>Excellence
                                </div>
                            </motion.div>

                            {/* Subheadline */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white/95 leading-tight">
                                    Premium vehicles.<br/>Exceptional service.
                                </h1>
                                <div className="flex items-center gap-6 mt-6 text-white/90 text-sm">
                                    <span className="flex items-center gap-2">
                                        <Fuel className="w-5 h-5"/>
                                        Gas & Diesel
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <EvCharger className="w-5 h-5"/>
                                        Electric
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <ArrowBigUp className="w-5 h-5"/>
                                        Top Rated
                                    </span>
                                </div>
                            </motion.div>

                            {/* CTA Button */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                <Link href="/inventory">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="group flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-xl"
                                    >
                                        View Inventory
                                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </motion.button>
                                </Link>
                            </motion.div>

                            {/* Pagination Indicators */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="flex gap-2 pt-8"
                            >
                                <div className="w-12 h-1 bg-white rounded-full" />
                                <div className="w-12 h-1 bg-white/30 rounded-full" />
                                <div className="w-12 h-1 bg-white/30 rounded-full" />
                            </motion.div>
                        </motion.div>

                        {/* Right Side - Search Form */}
                        <HeroForm cars={cars}/>
                    </div>
                </div>
            </section>

        </div>
    );
}