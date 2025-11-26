'use client';

import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import Footer from '@/components/footer';

const PrivacyPolicy = () => {
    const sections = [
        {
            title: '1. Introduction',
            content: 'At FaberCar, we are committed to protecting your privacy and ensuring you have a positive experience on our website. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.',
        },
        {
            title: '2. Information We Collect',
            content: 'We may collect information about you in a variety of ways. The information we may collect on the website includes:\n\n• Personal identification information (name, email address, phone number, etc.)\n• Browsing history and cookies\n• Device information and IP addresses\n• Payment information when making a purchase\n• Communication preferences\n• User-generated content and feedback',
        },
        {
            title: '3. How We Use Your Information',
            content: 'We use the information we collect in the following ways:\n\n• To personalize your experience and deliver relevant content\n• To improve our website and services\n• To process transactions and send related information\n• To send promotional emails about new products or special offers\n• To respond to your inquiries and provide customer support\n• To comply with legal obligations\n• To prevent fraudulent activities and enhance security',
        },
        {
            title: '4. Disclosure of Your Information',
            content: 'We do not sell, trade, or rent your personal identification information to others. We may share your information only in the following circumstances:\n\n• With our trusted partners who assist us in operating our website\n• When required by law or to protect our legal rights\n• In connection with a merger, acquisition, or sale of assets\n• With your explicit consent',
        },
        {
            title: '5. Data Security',
            content: 'We implement a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems.',
        },
        {
            title: '6. Cookies and Tracking Technologies',
            content: 'We use cookies and similar tracking technologies to enhance your browsing experience. Cookies help us remember your preferences and understand how you use our website. You can control cookie settings through your browser, though some features may be limited if cookies are disabled.',
        },
        {
            title: '7. Third-Party Links',
            content: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices of other websites. We encourage you to review the privacy policies of any external websites before providing your personal information.',
        },
        {
            title: '8. Your Privacy Rights',
            content: 'You have the right to:\n\n• Access the personal information we hold about you\n• Request correction of inaccurate data\n• Request deletion of your information\n• Opt-out of marketing communications\n• Request data portability\n\nTo exercise these rights, please contact us using the information provided in the Contact Us section.',
        },
        {
            title: '9. Children\'s Privacy',
            content: 'Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we will promptly delete such information.',
        },
        {
            title: '10. Changes to This Privacy Policy',
            content: 'We reserve the right to modify this privacy policy at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website following the posting of any changes constitutes your acceptance of the modified privacy policy.',
        },
        {
            title: '11. Contact Us',
            content: 'If you have questions or concerns about this Privacy Policy, please contact us at:\n\nFaberCar\nEmail: privacy@fabercar.com\nPhone: +1 (555) 123-4567\nAddress: 123 Auto Street, Car City\n\nWe will respond to your inquiry within 30 days.',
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
                            <Shield className="w-10 h-10 text-white" />
                            <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
                                Privacy Policy
                            </h1>
                        </div>
                        <p className="text-xl text-white/80">
                            Your privacy is important to us. Learn how we protect and manage your personal information.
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

                    {/* Last Updated */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="mt-16 pt-8 border-t border-white/20"
                    >
                        <p className="text-white/60 text-center">
                            Last updated: January 2024
                        </p>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default PrivacyPolicy;
