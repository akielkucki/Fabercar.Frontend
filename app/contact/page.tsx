'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Footer from '@/components/footer';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log('Contact form submitted:', formData);
        setSubmitted(true);
        setIsSubmitting(false);

        // Reset form after 2 seconds
        setTimeout(() => {
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            setSubmitted(false);
        }, 2000);
    };

    const contactMethods = [
        {
            icon: Mail,
            title: 'Email Us',
            details: 'info@fabercar.com',
            description: 'We\'ll respond within 24 hours',
        },
        {
            icon: Phone,
            title: 'Call Us',
            details: '+1 (555) 123-4567',
            description: 'Mon - Fri, 9am - 6pm EST',
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            details: '123 Auto Street, Car City',
            description: 'Showroom hours: 10am - 8pm',
        },
        {
            icon: Clock,
            title: 'Business Hours',
            details: 'Monday - Sunday',
            description: '9:00 AM - 10:00 PM',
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
            <section className="relative min-h-screen bg-black pt-32 pb-20 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                            Get In Touch
                        </h1>
                        <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
                            Have a question about our vehicles or services? We&apos;d love to hear from you. Reach out to our team today.
                        </p>
                    </motion.div>

                    <div className="grid lg:grid-cols-2 gap-12 mb-20">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="bg-white rounded-2xl p-8 shadow-2xl">
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                    Send Us a Message
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    Fill out the form below and we&apos;ll get back to you shortly.
                                </p>

                                {!submitted ? (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        {/* Name Input */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                            />
                                        </div>

                                        {/* Email Input */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="john@example.com"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                            />
                                        </div>

                                        {/* Phone Input */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+1 (555) 123-4567"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                            />
                                        </div>

                                        {/* Subject Input */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Subject
                                            </label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                placeholder="How can we help?"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                            />
                                        </div>

                                        {/* Message Textarea */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                                Message
                                            </label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Tell us more about your enquiry..."
                                                required
                                                rows={5}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all resize-none"
                                            />
                                        </div>

                                        {/* Submit Button */}
                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full bg-black text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <Send className="w-5 h-5" />
                                            {isSubmitting ? 'Sending...' : 'Send Message'}
                                        </motion.button>
                                    </form>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-12"
                                    >
                                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                            Message Sent!
                                        </h3>
                                        <p className="text-gray-600">
                                            Thank you for reaching out. We&#39;ll get back to you soon.
                                        </p>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>

                        {/* Contact Info Cards */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="flex flex-col gap-6"
                        >
                            {contactMethods.map((method, index) => {
                                const Icon = method.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        //eslint-disable-next-line
                                        //@ts-ignore
                                        variants={itemVariants}
                                        className="bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors group"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                                <Icon className="w-6 h-6 text-black" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-white mb-1">
                                                    {method.title}
                                                </h3>
                                                <p className="text-white font-semibold mb-1">
                                                    {method.details}
                                                </p>
                                                <p className="text-white/70 text-sm">
                                                    {method.description}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* FAQ Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="mt-20"
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-lg text-white/80">
                                Find answers to common questions
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                {
                                    question: 'What are your business hours?',
                                    answer: 'We are open Monday through Sunday from 9:00 AM to 10:00 PM. For urgent matters, please call our emergency line.',
                                },
                                {
                                    question: 'How long does delivery take?',
                                    answer: 'Standard delivery takes 5-7 business days. Express delivery options are available upon request.',
                                },
                                {
                                    question: 'Do you offer financing options?',
                                    answer: 'Yes, we offer flexible financing plans with competitive rates. Contact our finance team for more details.',
                                },
                                {
                                    question: 'What is your return policy?',
                                    answer: 'We offer a 30-day inspection period where you can return your vehicle if you\'re not satisfied.',
                                },
                            ].map((faq, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="bg-white/10 border border-white/20 rounded-2xl p-6"
                                >
                                    <h3 className="text-lg font-bold text-white mb-3">
                                        {faq.question}
                                    </h3>
                                    <p className="text-white/80">
                                        {faq.answer}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default ContactPage;
