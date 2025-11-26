'use client';

import { motion } from 'framer-motion';
import { Gavel } from 'lucide-react';
import Footer from '@/components/footer';

const TermsOfService = () => {
    const sections = [
        {
            title: '1. Acceptance of Terms',
            content: 'By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service. FaberCar reserves the right to make changes to these terms at any time.',
        },
        {
            title: '2. Use License',
            content: 'Permission is granted to temporarily download one copy of the materials (information or software) on FaberCar\'s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:\n\n• Modify or copy the materials\n• Use the materials for any commercial purpose or for any public display\n• Attempt to decompile or reverse engineer any software\n• Remove any copyright or other proprietary notations\n• Transfer the materials to another person or "mirror" the materials on another server\n• Violate any laws or regulations in your jurisdiction',
        },
        {
            title: '3. Disclaimer',
            content: 'The materials on FaberCar\'s website are provided on an \'as is\' basis. FaberCar makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.',
        },
        {
            title: '4. Limitations',
            content: 'In no event shall FaberCar or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on FaberCar\'s website, even if FaberCar or an authorized representative has been notified orally or in writing of the possibility of such damage.',
        },
        {
            title: '5. Accuracy of Materials',
            content: 'The materials appearing on FaberCar\'s website could include technical, typographical, or photographic errors. FaberCar does not warrant that any of the materials on its website are accurate, complete, or current. FaberCar may make changes to the materials contained on its website at any time without notice.',
        },
        {
            title: '6. Links',
            content: 'FaberCar has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by FaberCar of the site. Use of any such linked website is at the user\'s own risk.',
        },
        {
            title: '7. Modifications',
            content: 'FaberCar may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.',
        },
        {
            title: '8. Governing Law',
            content: 'These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which FaberCar operates, and you irrevocably submit to the exclusive jurisdiction of the courts located in that location.',
        },
        {
            title: '9. Vehicle Information and Pricing',
            content: 'All vehicle information, specifications, and pricing displayed on our website are provided for informational purposes only. While we strive to ensure accuracy:\n\n• Prices and availability are subject to change without notice\n• Vehicle photos may not represent the exact vehicle available\n• All vehicles are subject to inspection and verification\n• Specifications are provided by manufacturers and may vary\n• We reserve the right to correct any pricing errors\n\nFor the most current information, please contact us directly.',
        },
        {
            title: '10. User Accounts and Conduct',
            content: 'If you create an account on our website, you agree to:\n\n• Provide accurate, current, and complete information\n• Maintain the confidentiality of your account credentials\n• Be responsible for all activity under your account\n• Not engage in any unlawful or abusive behavior\n• Not upload or transmit viruses or malicious code\n• Not spam, harass, or threaten other users\n• Not attempt to gain unauthorized access to our systems\n\nWe reserve the right to suspend or terminate accounts that violate these terms.',
        },
        {
            title: '11. Intellectual Property Rights',
            content: 'Unless otherwise stated, FaberCar owns the intellectual property rights for all material on the website. All intellectual property rights are reserved. You may access this for personal use subject to restrictions set in these terms and conditions. You must not:\n\n• Republish material from this website\n• Sell, rent, or sub-license material from the website\n• Reproduce, duplicate, or copy material for commercial purposes\n• Redistribute content unless content is specifically made for redistribution',
        },
        {
            title: '12. Payment and Transactions',
            content: 'All transactions made through our website are subject to acceptance and verification. We reserve the right to refuse any order. Payment terms, conditions, and policies are outlined at the point of purchase. By submitting payment information, you represent that you are authorized to use the specified payment method and that the information provided is true and accurate.',
        },
        {
            title: '13. Limitation on Liability',
            content: 'FaberCar shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the website or services, even if FaberCar has been advised of the possibility of such damages.',
        },
        {
            title: '14. Indemnification',
            content: 'You agree to indemnify and hold harmless FaberCar and its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses arising out of your use of the website or violation of these terms.',
        },
        {
            title: '15. Contact Information',
            content: 'If you have any questions about these Terms of Service, please contact us at:\n\nFaberCar\nEmail: legal@fabercar.com\nPhone: +1 (555) 123-4567\nAddress: 123 Auto Street, Car City\n\nWe will respond to your inquiry within 30 days.',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

    return (
        <>
            {/* Hero Section */}
            <section className="relative min-h-[400px] bg-black pt-32 pb-20 px-6 lg:px-12">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Gavel className="w-10 h-10 text-white" />
                            <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
                                Terms of Service
                            </h1>
                        </div>
                        <p className="text-xl text-white/80">
                            Please read these terms carefully before using our website and services.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="bg-black px-6 lg:px-12 py-20">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-8"
                    >
                        {sections.map((section, index) => (
                            <motion.div
                                key={index}
                                //eslint-disable-next-line
                                //@ts-ignore
                                variants={itemVariants}
                                className="bg-white/10 border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-colors"
                            >
                                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                    {section.title}
                                </h2>
                                <p className="text-white/80 whitespace-pre-line leading-relaxed">
                                    {section.content}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Last Updated and Agreement */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="mt-16 pt-8 border-t border-white/20"
                    >
                        <p className="text-white/60 text-center mb-4">
                            Last updated: January 2024
                        </p>
                        <p className="text-white/70 text-center text-sm">
                            By using FaberCar&apos;s website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                        </p>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default TermsOfService;
