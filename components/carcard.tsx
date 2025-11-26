'use client';

import { Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Car } from '@/lib/types';
import Image from "next/image";

interface CarCardProps {
    car: Car;
    isFavorite?: boolean;
    onFavoriteToggle?: (carId: string) => void;
    onSelect?: (car: Car) => void;
    badge?: string;
    carId?: string;
}

const CarCard = ({
    car,
    isFavorite = false,
    onFavoriteToggle,
    onSelect,
    badge,
    carId,
}: CarCardProps) => {
    const displayImage = car.media?.landingImage || car.media?.images?.[0] || '/placeholder.jpg';
    //eslint-disable-next-line
    //@ts-ignore
    const carIdValue = carId || car.id;

    const handleCardClick = () => {
        if (onSelect) {
            onSelect(car);
        }
    };

    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (onFavoriteToggle) {
            onFavoriteToggle(carIdValue);
        }
    };

    return (
        <Link
            href={`/cars/inventory/${carIdValue}`}
            className="block"
        >
            <div
                onClick={handleCardClick}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer h-full flex flex-col"
            >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <Image
                        src={displayImage}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        fill
                    />

                    {/* Badge */}
                    {badge && (
                        <div className="absolute top-4 left-4 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                            {badge}
                        </div>
                    )}

                    {/* Favorite Button */}
                    <button
                        onClick={handleFavoriteClick}
                        className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                        <Heart
                            className={`w-4 h-4 ${
                                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                            }`}
                        />
                    </button>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                    {/* Car Name */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {car.name}
                    </h3>

                    {/* Specs */}
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 flex-wrap">
                        <span>{car.specs.km.toLocaleString()} km</span>
                        <span>•</span>
                        <span>{car.specs.fuelType}</span>
                        <span>•</span>
                        <span>{car.specs.color}</span>
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between mt-auto">
                        <span className="text-xl font-bold text-gray-900">
                            €{typeof car.price === 'number' ? car.price.toLocaleString() : parseInt(car.price).toLocaleString()}
                        </span>
                        <div className="text-sm text-gray-600 group-hover:text-gray-900 flex items-center gap-1 group/link">
                            View Details
                            <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CarCard;
