'use client';

import Timeline from '@/components/timeline';
// Replacing /company/history with a compacted about
const AboutPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
            {/* Hero Section */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                    <div className="text-center">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                            Our Story
                        </h1>
                        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                            From humble beginnings to becoming a leading luxury car dealer, discover the journey that shaped FaberCar into what it is today.
                        </p>
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <Timeline />
            </div>

            {/* Vision Section */}
            <div className="bg-white border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white mb-4">
                                <span className="text-xl font-bold">🎯</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Our Mission</h3>
                            <p className="text-gray-600">
                                To provide exceptional luxury vehicles and outstanding customer service that exceeds expectations.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white mb-4">
                                <span className="text-xl font-bold">👁️</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Our Vision</h3>
                            <p className="text-gray-600">
                                To be the most trusted and innovative luxury automotive dealer in the region.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white mb-4">
                                <span className="text-xl font-bold">💎</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Our Values</h3>
                            <p className="text-gray-600">
                                Integrity, excellence, and customer satisfaction in everything we do.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
