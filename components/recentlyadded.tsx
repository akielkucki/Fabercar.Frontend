'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Heart, ArrowRight, Car as CarIcon } from 'lucide-react';

interface CarSpecs {
    carType: string;
    fuelType: string;
    condition: number;
    color: string;
    cilinder: number;
    cc: number;
    km: number;
    year: number;
}

interface CarMedia {
    landingImage: string;
    images: string[];
}

interface Car {
    name: string;
    price: number;
    specs: CarSpecs;
    media: CarMedia;
    note: string;
    isLanding: boolean;
    carId: number;
    createdAt: string;
    updatedAt: string;
}

interface RecentlyAddedProps {
    cars: Car[];
}

const RecentlyAdded = ({ cars = [] }: RecentlyAddedProps) => {
    const [favorites, setFavorites] = useState<number[]>([]);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 4;

    const toggleFavorite = (carId: number) => {
        setFavorites((prev) =>
            prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]
        );
    };

    // Paginate cars
    const totalPages = Math.ceil(cars.length / itemsPerPage);
    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentCars = cars.slice(startIndex, endIndex);

    const goToNextPage = () => {
        setCurrentPage((prev) => (prev + 1) % totalPages);
    };

    const goToPrevPage = () => {
        setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
    };

    if (cars.length === 0) {
        return (
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
                        Recently Added
                    </h2>
                    <div className="text-center py-12 bg-gray-50 rounded-2xl">
                        <CarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-600">No recently added cars available.</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                        Recently Added
                    </h2>
                    <Link
                        href="/cars/inventory"
                        className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors group"
                    >
                        <span className="text-sm font-medium">View All</span>
                        <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Car Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {currentCars.map((car) => (
                        <div
                            key={car.carId}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                {car.media?.landingImage ? (
                                    <img
                                        src={car.media.landingImage}
                                        alt={car.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <CarIcon className="w-16 h-16 text-gray-300" />
                                    </div>
                                )}

                                {/* New Arrival Badge */}
                                <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                                    New Arrival
                                </div>

                                {/* Favorite Button */}
                                <button
                                    onClick={() => toggleFavorite(car.carId)}
                                    className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                                    aria-label="Add to favorites"
                                >
                                    <Heart
                                        className={`w-4 h-4 ${
                                            favorites.includes(car.carId)
                                                ? 'fill-red-500 text-red-500'
                                                : 'text-gray-600'
                                        }`}
                                    />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                {/* Car Name */}
                                <h3 className="text-lg font-bold text-gray-900 mb-2">
                                    {car.name}
                                </h3>

                                {/* Specs */}
                                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                                    <span>{car.specs.km.toLocaleString()} km</span>
                                    <span>•</span>
                                    <span>{car.specs.fuelType}</span>
                                    <span>•</span>
                                    <span>{car.specs.year}</span>
                                </div>

                                {/* Price and CTA */}
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold text-gray-900">
                                        €{car.price.toLocaleString()}
                                    </span>
                                    <Link
                                        href={`/cars/inventory/${car.carId}`}
                                        className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 group/link"
                                    >
                                        View Details
                                        <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-4">
                        <button
                            onClick={goToPrevPage}
                            disabled={totalPages <= 1}
                            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Previous"
                        >
                            <ChevronLeft className="w-5 h-5 text-gray-600" />
                        </button>
                        <span className="text-sm text-gray-600">
                            {currentPage + 1} / {totalPages}
                        </span>
                        <button
                            onClick={goToNextPage}
                            disabled={totalPages <= 1}
                            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Next"
                        >
                            <ChevronRight className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default RecentlyAdded;
