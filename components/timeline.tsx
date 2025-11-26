'use client';

import { motion } from 'motion/react';
import {
    Briefcase,
    TrendingUp,
    Award,
    Globe,
    Users,
    Zap,
    Target,
    Star,
} from 'lucide-react';
import { useState } from 'react';

interface TimelineEvent {
    year: number;
    title: string;
    description: string;
    icon: React.ReactNode;
    details?: string[];
    color: string;
}

const timelineEvents: TimelineEvent[] = [
    {
        year: 2010,
        title: 'Foundation',
        description: 'FaberCar was founded with a passion for luxury automobiles and exceptional customer service.',
        icon: <Briefcase className="w-6 h-6" />,
        details: [
            'Started with a small showroom',
            'Focus on premium vehicles',
            'Handpicked inventory',
        ],
        color: 'from-blue-500 to-blue-600',
    },
    {
        year: 2013,
        title: 'First Expansion',
        description: 'Opened second location and expanded our inventory to include more exclusive brands.',
        icon: <TrendingUp className="w-6 h-6" />,
        details: [
            'Expanded to 3 locations',
            'Added premium service center',
            'Hired specialized technicians',
        ],
        color: 'from-purple-500 to-purple-600',
    },
    {
        year: 2016,
        title: 'Industry Recognition',
        description: 'Received multiple awards for customer service excellence and business growth.',
        icon: <Award className="w-6 h-6" />,
        details: [
            'Best Luxury Dealer Award',
            'Customer Choice Recognition',
            'Top 10 Regional Dealer',
        ],
        color: 'from-amber-500 to-amber-600',
    },
    {
        year: 2018,
        title: 'Digital Innovation',
        description: 'Launched online showroom and implemented AI-powered customer service platform.',
        icon: <Zap className="w-6 h-6" />,
        details: [
            'Online showroom platform',
            'Virtual test drive experiences',
            '24/7 Digital support',
        ],
        color: 'from-green-500 to-green-600',
    },
    {
        year: 2021,
        title: 'Global Reach',
        description: 'Expanded international partnerships and opened showrooms in multiple countries.',
        icon: <Globe className="w-6 h-6" />,
        details: [
            'International expansion',
            'Global shipping services',
            'Multi-language support',
        ],
        color: 'from-red-500 to-red-600',
    },
    {
        year: 2023,
        title: 'Sustainability Focus',
        description: 'Committed to sustainable practices with eco-friendly vehicle options and carbon-neutral operations.',
        icon: <Target className="w-6 h-6" />,
        details: [
            'Electric vehicle lineup',
            'Carbon-neutral facilities',
            'Green shipping methods',
        ],
        color: 'from-emerald-500 to-emerald-600',
    },
    {
        year: 2024,
        title: 'Future Vision',
        description: 'Pioneering next-generation automotive experiences with AI and autonomous technology.',
        icon: <Star className="w-6 h-6" />,
        details: [
            'AI dealership assistant',
            'Autonomous vehicle services',
            'Metaverse showroom',
        ],
        color: 'from-indigo-500 to-indigo-600',
    },
];

const Timeline = () => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: 'easeOut',
            },
        },
    };

    return (
        <motion.div
            className="relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
        >
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300 rounded-full hidden md:block" />

            {/* Timeline Events */}
            <div className="space-y-12 md:space-y-0">
                {timelineEvents.map((event, index) => (
                    <motion.div
                        key={event.year}
                        //eslint-disable-next-line
                        //@ts-ignore
                        variants={itemVariants}
                        className={`relative flex gap-8 items-start ${
                            index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                        }`}
                    >
                        {/* Mobile Timeline Indicator */}
                        <div className="absolute left-0 top-0 w-full h-full md:hidden pointer-events-none">
                            <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-gray-300 to-gray-200" />
                        </div>

                        {/* Content */}
                        <div className="md:flex-1 md:text-right md:pr-12">
                            <motion.div
                                onClick={() =>
                                    setExpandedIndex(expandedIndex === index ? null : index)
                                }
                                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border border-gray-200 group"
                                whileHover={{ y: -5 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
                                            {event.year}
                                        </p>
                                        <h3 className="text-2xl font-bold text-gray-900 mt-1 mb-2">
                                            {event.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {event.description}
                                        </p>

                                        {/* Expandable Details */}
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height:
                                                    expandedIndex === index
                                                        ? 'auto'
                                                        : 0,
                                                opacity:
                                                    expandedIndex === index
                                                        ? 1
                                                        : 0,
                                            }}
                                            transition={{
                                                duration: 0.3,
                                                ease: 'easeInOut',
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <div className="mt-4 pt-4 border-t border-gray-200">
                                                <ul className="space-y-2">
                                                    {event.details?.map(
                                                        (detail, idx) => (
                                                            <motion.li
                                                                key={idx}
                                                                initial={{
                                                                    opacity: 0,
                                                                    x: -10,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    x: 0,
                                                                }}
                                                                transition={{
                                                                    delay:
                                                                        idx *
                                                                        0.05,
                                                                }}
                                                                className="flex items-center gap-2 text-sm text-gray-600"
                                                            >
                                                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-400" />
                                                                {detail}
                                                            </motion.li>
                                                        )
                                                    )}
                                                </ul>
                                            </div>
                                        </motion.div>

                                        {/* Expand Indicator */}
                                        {event.details && (
                                            <motion.button
                                                animate={{
                                                    rotate:
                                                        expandedIndex ===
                                                        index
                                                            ? 180
                                                            : 0,
                                                }}
                                                className="mt-4 text-gray-600 hover:text-gray-900 text-sm font-medium"
                                            >
                                                {expandedIndex === index
                                                    ? 'Show Less'
                                                    : 'Show More'}
                                            </motion.button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Timeline Dot */}
                        <motion.div
                            className="absolute left-1/2 transform -translate-x-1/2 top-6 md:static md:flex md:justify-center md:items-center md:flex-none md:transform-none"
                            animate={{
                                scale: expandedIndex === index ? 1.2 : 1,
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            <motion.div
                                className={`relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${event.color} text-white shadow-lg border-4 border-white`}
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {event.icon}
                            </motion.div>

                            {/* Pulse Animation */}
                            <motion.div
                                className={`absolute inset-0 rounded-full bg-gradient-to-br ${event.color} opacity-30`}
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            />
                        </motion.div>

                        {/* Empty Spacer */}
                        <div className="md:flex-1" />
                    </motion.div>
                ))}
            </div>

            {/* Footer Stats */}
            <motion.div
                //eslint-disable-next-line
                //@ts-ignore
                variants={itemVariants}
                className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
            >
                {[
                    { label: 'Years in Business', value: '14+' },
                    { label: 'Happy Customers', value: '10K+' },
                    { label: 'Vehicles Sold', value: '5K+' },
                    { label: 'Locations', value: '12+' },
                ].map((stat, idx) => (
                    <motion.div
                        key={idx}
                        className="bg-white rounded-lg p-6 text-center border border-gray-200 shadow-md"
                        whileHover={{ y: -5 }}
                    >
                        <p className="text-3xl font-bold text-gray-900">
                            {stat.value}
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default Timeline;
