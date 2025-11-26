'use client';

import {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import {ArrowLeft, Heart, Mail, Phone, Share2} from 'lucide-react';
import {Car} from '@/lib/types';

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

const CarDetailPage = ({ params }: PageProps) => {
    const [car, setCar] = useState<Car | null>(null);
    const [isFavorite, setIsFavorite] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const [carId, setCarId] = useState<string | null>(null);

    useEffect(() => {
        const resolveParams = async () => {
            const resolvedParams = await params;
            setCarId(resolvedParams.id);
        };
        resolveParams();
    }, [params]);

    useEffect(() => {
        if (!carId) return;

        const fetchCar = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/cars/${carId}`);

                if (!response.ok) {
                    setError('Car not found');
                    setCar(null);
                    setLoading(false);
                    return;
                }

                const foundCar = await response.json();

                if (foundCar) {
                    setCar(foundCar);
                    setError(null);
                } else {
                    setError('Car not found');
                    setCar(null);
                }
            } catch (err) {
                console.error('Error fetching car:', err);
                setError('Failed to load car details');
                setCar(null);
            } finally {
                setLoading(false);
            }
        };

        fetchCar();
    }, [carId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-lg text-gray-600">Loading car details...</p>
                </div>
            </div>
        );
    }

    if (error || !car) {
        return (
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back
                    </button>
                    <div className="text-center">
                        <p className="text-lg font-semibold text-gray-900 mb-2">
                            {error || 'Car not found'}
                        </p>
                        <p className="text-gray-600 mb-6">
                            The car you're looking for doesn't exist or has been removed.
                        </p>
                        <button
                            onClick={() => router.push('/cars/inventory')}
                            className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            Back to Inventory
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const displayImage = car.media?.landingImage || car.media?.images?.[0] || '/placeholder.jpg';

    const handleFavoriteToggle = () => {
        setIsFavorite(!isFavorite);
    };
    const capitalizeFirst = (string: string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header with Back Button */}
            <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-6">
                <div className="max-w-7xl mx-auto">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back to Inventory
                    </button>
                    <h1 className="text-4xl font-bold text-gray-900">{car.name}</h1>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Images and Main Info */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Main Image */}
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                            <img
                                src={displayImage}
                                alt={car.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Image Gallery */}
                        {car.media?.images && car.media.images.length > 0 && (
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Gallery</h3>
                                <div className="grid grid-cols-4 gap-4">
                                    {car.media.images.map((image, idx) => (
                                        <div
                                            key={idx}
                                            className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-80 transition-opacity"
                                        >
                                            <img
                                                src={image}
                                                alt={`Gallery ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        {car.note && (
                            <div className="bg-white rounded-lg p-6 border border-gray-200">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">About This Car</h3>
                                <p className="text-gray-600 leading-relaxed">{car.note}</p>
                            </div>
                        )}

                        {/* Full Specifications */}
                        <div className="bg-white rounded-lg p-6 border border-gray-200">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Specifications</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Car Type</p>
                                    <p className="font-semibold text-gray-900">{car.specs.carType}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Fuel Type</p>
                                    <p className="font-semibold text-gray-900">{car.specs.fuelType}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Year</p>
                                    <p className="font-semibold text-gray-900">{car.specs.year}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Color</p>
                                    <p className="font-semibold text-gray-900">{car.specs.color}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Cylinders</p>
                                    <p className="font-semibold text-gray-900">{car.specs.cilinder}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Engine (CC)</p>
                                    <p className="font-semibold text-gray-900">{car.specs.cc}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Mileage</p>
                                    <p className="font-semibold text-gray-900">{car.specs.km.toLocaleString()} km</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Condition</p>
                                    <p className="font-semibold text-gray-900">{car.specs.condition}/100</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Price and Contact */}
                    <div className="space-y-6 ">
                        <div className={"sticky top-6"}>
                        {/* Price Card */}
                        <div className="bg-white rounded-lg p-6 border border-gray-200 ">
                            <p className="text-sm text-gray-600 mb-2">Price</p>
                            <p className="text-4xl font-bold text-gray-900 mb-6">
                                {typeof car.price === 'number' ? car.price.toLocaleString() : parseInt(car.price).toLocaleString()}
                            </p>

                            {/* Quick Stats */}
                            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Mileage</span>
                                    <span className="font-semibold">{car.specs.km.toLocaleString()} km</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Year</span>
                                    <span className="font-semibold">{car.specs.year}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Condition</span>
                                    <span className="font-semibold">{car.specs.condition}%</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                <button
                                    onClick={handleFavoriteToggle}
                                    className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors font-semibold text-gray-900"
                                >
                                    <Heart
                                        className={`w-5 h-5 ${
                                            isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                                        }`}
                                    />
                                    {isFavorite ? 'Saved' : 'Save'}
                                </button>
                                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors font-semibold text-gray-900">
                                    <Share2 className="w-5 h-5" />
                                    Share
                                </button>
                                <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                                    Request Test Drive
                                </button>
                            </div>
                        </div>

                        {/* Contact Card */}
                        <div className="bg-white rounded-lg p-6 border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-4">Contact Dealer</h3>
                            <div className="space-y-3">
                                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors text-blue-900 font-medium">
                                    <Phone className="w-4 h-4" />
                                    Call Dealer
                                </button>
                                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-gray-900 font-medium">
                                    <Mail className="w-4 h-4" />
                                    Email Inquiry
                                </button>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarDetailPage;
