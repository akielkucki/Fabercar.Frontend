'use client';

import { X, Heart, Share2, Phone, Mail } from 'lucide-react';
import { Car } from '@/lib/types';
import Link from 'next/link';

interface CarPreviewPanelProps {
    car: Car | null;
    onClose: () => void;
    isFavorite?: boolean;
    onFavoriteToggle?: (carId: string) => void;
    carId?: string;
}

const CarPreviewPanel = ({
    car,
    onClose,
    isFavorite = false,
    onFavoriteToggle,
    carId,
}: CarPreviewPanelProps) => {
    if (!car) {
        return (
            <div className="bg-white h-full flex items-center justify-center p-6">
                <div className="text-center">
                    <p className="text-gray-500 text-lg">Select a car to view details</p>
                </div>
            </div>
        );
    }

    const displayImage = car.media?.landingImage || car.media?.images?.[0] || '/placeholder.jpg';
    const carIdValue = carId || car.id;

    const handleFavoriteClick = () => {
        if (onFavoriteToggle) {
            onFavoriteToggle(carIdValue);
        }
    };

    return (
        <div className="bg-white h-full flex flex-col overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-bold text-gray-900">Car Details</h2>
                <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                    <X className="w-5 h-5 text-gray-600" />
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 space-y-6">
                {/* Image */}
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
                    <img
                        src={displayImage}
                        alt={car.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Title and Price */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        {car.name}
                    </h1>
                    <p className="text-3xl font-bold text-gray-900">
                        €{parseInt(car.price).toLocaleString()}
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Mileage</p>
                        <p className="font-bold text-gray-900">{parseInt(car.specs.km).toLocaleString()} km</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Year</p>
                        <p className="font-bold text-gray-900">{car.specs.year}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Color</p>
                        <p className="font-bold text-gray-900">{car.specs.color}</p>
                    </div>
                </div>

                {/* Specifications */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Specifications</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between py-3 border-b border-gray-200">
                            <span className="text-gray-600">Fuel Type</span>
                            <span className="font-semibold text-gray-900">{car.specs.fuelType}</span>
                        </div>
                        <div className="flex items-center justify-between py-3 border-b border-gray-200">
                            <span className="text-gray-600">Type</span>
                            <span className="font-semibold text-gray-900">{car.specs.carType}</span>
                        </div>
                        <div className="flex items-center justify-between py-3 border-b border-gray-200">
                            <span className="text-gray-600">Cylinders</span>
                            <span className="font-semibold text-gray-900">{car.specs.cilinder}</span>
                        </div>
                        <div className="flex items-center justify-between py-3 border-b border-gray-200">
                            <span className="text-gray-600">Engine (CC)</span>
                            <span className="font-semibold text-gray-900">{car.specs.cc}</span>
                        </div>
                        <div className="flex items-center justify-between py-3">
                            <span className="text-gray-600">Condition</span>
                            <span className="font-semibold text-gray-900">
                                {car.specs.condition}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Image Gallery */}
                {car.media?.images && car.media.images.length > 0 && (
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Gallery</h3>
                        <div className="grid grid-cols-4 gap-3">
                            {car.media.images.slice(0, 4).map((image, idx) => (
                                <div
                                    key={idx}
                                    className="aspect-square rounded-lg overflow-hidden bg-gray-100"
                                >
                                    <img
                                        src={image}
                                        alt={`Gallery ${idx + 1}`}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 cursor-pointer"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-200 p-6 bg-gray-50 space-y-3">
                <div className="flex gap-3">
                    <button
                        onClick={handleFavoriteClick}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors font-semibold text-gray-900"
                    >
                        <Heart
                            className={`w-5 h-5 ${
                                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                            }`}
                        />
                        {isFavorite ? 'Saved' : 'Save'}
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors font-semibold text-gray-900">
                        <Share2 className="w-5 h-5" />
                        Share
                    </button>
                </div>

                <Link
                    href={`/car/${carIdValue}`}
                    className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                    View Full Details
                </Link>

                <div className="space-y-2 pt-4 border-t border-gray-200">
                    <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-900 font-medium">
                        <Phone className="w-4 h-4" />
                        Call Dealer
                    </button>
                    <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-900 font-medium">
                        <Mail className="w-4 h-4" />
                        Email Inquiry
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CarPreviewPanel;
