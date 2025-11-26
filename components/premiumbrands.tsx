'use client';

import Link from 'next/link';

interface Brand {
    id: string;
    name: string;
    logoUrl: string;
}

const PremiumBrands = () => {
    const brands: Brand[] = [
        {
            id: '1',
            name: 'Audi',
            logoUrl: '/brands/audi.svg', // Replace with your logo path
        },
        {
            id: '2',
            name: 'BMW',
            logoUrl: '/brands/bmw.svg',
        },
        {
            id: '3',
            name: 'Ford',
            logoUrl: '/brands/ford.svg',
        },
        {
            id: '4',
            name: 'Mercedes-Benz',
            logoUrl: '/brands/mercedes.svg',
        },
        {
            id: '5',
            name: 'Peugeot',
            logoUrl: '/brands/peugeot.svg',
        },
        {
            id: '6',
            name: 'Volkswagen',
            logoUrl: '/brands/volkswagen.svg',
        },
    ];

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-gray-900 tracking-tight">
                        Explore Our Premium Brands
                    </h2>
                    <Link
                        href="/cars/inventory"
                        className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors group"
                    >
                        <span className="text-sm font-medium">Show All Brands</span>
                        <svg
                            className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </Link>
                </div>

                {/* Brand Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
                    {brands.map((brand) => (
                        <Link
                            key={brand.id}
                            href={`/cars/inventory?search=${encodeURIComponent(brand.name)}`}
                            className="group"
                        >
                            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center hover:shadow-xl hover:border-gray-300 hover:-translate-y-1 transition-all duration-300 aspect-square">
                                {/* Logo Container */}
                                <div className="w-16 h-16 sm:w-20 sm:h-20 mb-3 sm:mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <img
                                        src={brand.logoUrl}
                                        alt={`${brand.name} logo`}
                                        className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                                        onError={(e) => {
                                            // Fallback to text if image fails to load
                                            e.currentTarget.style.display = 'none';
                                            const parent = e.currentTarget.parentElement;
                                            if (parent) {
                                                parent.innerHTML = `<span class="text-2xl font-bold text-gray-400">${brand.name.charAt(0)}</span>`;
                                            }
                                        }}
                                    />
                                </div>

                                {/* Brand Name */}
                                <p className="text-xs sm:text-sm font-medium text-gray-900 text-center">
                                    {brand.name}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PremiumBrands;