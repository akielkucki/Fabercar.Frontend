'use client';

import Link from 'next/link';
import {JSX} from "react";
import {Car, CarFront, PlugZap} from "lucide-react";

interface CarType {
    id: string;
    name: string;
    imageUrl: string;
    icon: JSX.Element;
    filterType: 'cartype' | 'fueltype';
    filterValue: string;
}

const BrowseByType = () => {
    const carTypes: CarType[] = [
        {
            id: '1',
            name: 'Sedan',
            imageUrl: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&q=80',
            icon: <Car/>,
            filterType: 'cartype',
            filterValue: 'car'
        },
        {
            id: '2',
            name: 'SUV',
            imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
            icon: <CarFront/>,
            filterType: 'cartype',
            filterValue: 'suv'
        },
        {
            id: '3',
            name: 'Hatchback',
            imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z"/>
                </svg>
            ),
            filterType: 'cartype',
            filterValue: 'city-car'
        },
        {
            id: '4',
            name: 'Hybrid',
            imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
            icon: <PlugZap/>,
            filterType: 'fueltype',
            filterValue: 'Hybrid'
        },
        {
            id: '5',
            name: 'Coupe',
            imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5,9L6.5,5.5H17.5L19,9M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M20.57,9.66C20.43,9.26 20.05,9 19.6,9H18.41L16.46,4.73C16.19,4.29 15.74,4 15.23,4H8.77C8.26,4 7.81,4.29 7.54,4.73L5.59,9H4.4C3.95,9 3.57,9.26 3.43,9.66L2,14V20A1,1 0 0,0 3,21H4A1,1 0 0,0 5,20V19H19V20A1,1 0 0,0 20,21H21A1,1 0 0,0 22,20V14L20.57,9.66Z"/>
                </svg>
            ),
            filterType: 'cartype',
            filterValue: 'coupe'
        },
    ];

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                        Browse by Type
                    </h2>
                    <Link
                        href="/cars/inventory"
                        className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors group"
                    >
                        <span className="text-sm font-medium hidden sm:inline">View All</span>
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

                {/* Car Type Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
                    {carTypes.map((type, index) => (
                        <Link
                            key={type.id}
                            href={`/cars/inventory?${type.filterType}=${type.filterValue}`}
                            className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-300"
                            style={{
                                animationDelay: `${index * 100}ms`,
                            }}
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={type.imageUrl}
                                    alt={`${type.name} car`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 group-hover:to-black/80 transition-all duration-300" />
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5 z-10">
                                <div className="bg-white rounded-full inline-flex items-center gap-2 px-3 py-2 lg:px-4 lg:py-2.5 shadow-lg group-hover:scale-105 group-hover:shadow-xl transition-all duration-300">
                                    <span className="text-gray-700">{type.icon}</span>
                                    <span className="font-semibold text-gray-900 text-xs lg:text-sm">
                    {type.name}
                  </span>
                                </div>
                            </div>

                            {/* Hover Border Effect */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all duration-300" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrowseByType;