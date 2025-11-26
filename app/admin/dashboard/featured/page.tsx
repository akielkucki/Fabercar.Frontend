'use client';

import { useState, useEffect } from 'react';
import { Star, Plus, Search, X, ArrowLeft, Loader2, Car as CarIcon, Calendar, Gauge, Fuel, Users, DollarSign } from 'lucide-react';
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from 'next/navigation';
import { getAllCars, updateCar, type Car } from '@/lib/cars';

export default function FeaturedEditPage() {
    const router = useRouter();
    const [featuredCars, setFeaturedCars] = useState<Car[]>([]);
    const [allCars, setAllCars] = useState<Car[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    // ---------- LOAD DATA ----------
    async function loadCars() {
        try {
            setIsLoading(true);
            setError('');
            const data = await getAllCars();
            setAllCars(data);

            // Filter cars that are featured (isLanding: true)
            const featured = data.filter(car => car.isLanding);
            setFeaturedCars(featured);
        } catch (err) {
            setError('Failed to load cars');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadCars();
    }, []);

    // ---------- TOGGLE FEATURED STATUS ----------
    async function handleToggleFeatured(car: Car) {
        try {
            setIsSaving(true);
            setError('');

            // Toggle isLanding status
            await updateCar(String(car.carId), {
                isLanding: !car.isLanding
            });

            await loadCars();
        } catch (err) {
            setError('Failed to update featured status');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    }

    // ---------- ADD TO FEATURED ----------
    async function handleAddToFeatured(car: Car) {
        if (confirm(`Add "${car.name}" to featured cars?`)) {
            await handleToggleFeatured(car);
        }
    }

    // ---------- REMOVE FROM FEATURED ----------
    async function handleRemoveFromFeatured(car: Car) {
        if (confirm(`Remove "${car.name}" from featured cars?`)) {
            await handleToggleFeatured(car);
        }
    }

    // ---------- SEARCH FILTERS ----------
    const filteredFeatured = featuredCars.filter(car =>
        car.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredAllCars = allCars.filter(car =>
        !car.isLanding && car.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* HEADER */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <button
                                onClick={() => router.push('/admin/dashboard')}
                                className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4 transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                Back to Dashboard
                            </button>
                            <h1 className="text-4xl font-bold text-slate-800 mb-2 flex items-center gap-3">
                                <Star className="w-10 h-10 text-amber-500 fill-amber-500" />
                                Manage Featured Cars
                            </h1>
                            <p className="text-slate-600">
                                Showcase your best vehicles on the homepage by toggling their featured status
                            </p>
                        </div>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
                        >
                            <Plus className="w-5 h-5" />
                            Add from Inventory
                        </button>
                    </div>

                    {/* ERROR MESSAGE */}
                    {error && (
                        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    {/* SEARCH BAR */}
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search cars by name..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all duration-200 bg-white"
                        />
                    </div>
                </div>

                {/* LOADING STATE */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
                        <span className="ml-3 text-slate-600">Loading featured cars...</span>
                    </div>
                ) : (
                    <>
                        {/* FEATURED CARS SECTION */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                                Currently Featured ({featuredCars.length})
                            </h2>

                            {filteredFeatured.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    <AnimatePresence mode="popLayout">
                                        {filteredFeatured.map((car, index) => (
                                            <motion.div
                                                key={car.carId}
                                                layout
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                transition={{
                                                    duration: 0.3,
                                                    delay: index * 0.04,
                                                    layout: {
                                                        type: 'spring',
                                                        stiffness: 350,
                                                        damping: 25,
                                                    },
                                                }}
                                                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-amber-200"
                                            >
                                                {/* IMAGE */}
                                                <div className="relative h-48 bg-slate-200">
                                                    {car.media?.landingImage ? (
                                                        <img
                                                            src={car.media.landingImage}
                                                            className="object-cover w-full h-full"
                                                            alt={car.name}
                                                        />
                                                    ) : (
                                                        <CarIcon className="w-20 h-20 text-slate-400 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                                                    )}

                                                    <div className="absolute top-3 right-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                                        Featured
                                                    </div>
                                                </div>

                                                {/* DETAILS */}
                                                <div className="p-6">
                                                    <h3 className="text-xl font-bold text-slate-800 mb-1">
                                                        {car.name}
                                                    </h3>
                                                    <p className="text-2xl font-bold text-amber-600 mb-4">
                                                        €{car.price.toLocaleString()}
                                                    </p>

                                                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-slate-600">
                                                        <div className="flex items-center gap-2">
                                                            <Calendar className="w-4 h-4 text-slate-400" />
                                                            <span>{car.specs.year}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Gauge className="w-4 h-4 text-slate-400" />
                                                            <span>{car.specs.km.toLocaleString()} km</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Fuel className="w-4 h-4 text-slate-400" />
                                                            <span>{car.specs.fuelType}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Users className="w-4 h-4 text-slate-400" />
                                                            <span>{car.specs.cilinder} Cyl</span>
                                                        </div>
                                                    </div>

                                                    <button
                                                        onClick={() => handleRemoveFromFeatured(car)}
                                                        disabled={isSaving}
                                                        className="w-full bg-red-100 hover:bg-red-600 hover:text-white text-red-700 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        {isSaving ? (
                                                            <Loader2 className="w-4 h-4 animate-spin" />
                                                        ) : (
                                                            <X className="w-4 h-4" />
                                                        )}
                                                        Remove from Featured
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
                                    <Star className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                    <p className="text-slate-600">
                                        {searchQuery ? 'No featured cars match your search' : 'No cars are currently featured'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>

            {/* ADD FROM INVENTORY MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white z-10">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <Plus className="w-7 h-7 text-amber-500" />
                                Add Car to Featured
                            </h2>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-6 h-6 text-slate-600" />
                            </button>
                        </div>

                        <div className="p-6">
                            {/* SEARCH IN MODAL */}
                            <div className="relative mb-6">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search available cars..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all duration-200"
                                />
                            </div>

                            {/* AVAILABLE CARS GRID */}
                            {filteredAllCars.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
                                    {filteredAllCars.map((car) => (
                                        <div
                                            key={car.carId}
                                            className="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-amber-300 transition-all"
                                        >
                                            <div className="flex gap-4">
                                                <div className="w-24 h-24 bg-slate-200 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
                                                    {car.media?.landingImage ? (
                                                        <img
                                                            src={car.media.landingImage}
                                                            className="object-cover w-full h-full"
                                                            alt={car.name}
                                                        />
                                                    ) : (
                                                        <CarIcon className="w-12 h-12 text-slate-400" />
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-bold text-slate-800 truncate">{car.name}</h3>
                                                    <p className="text-lg font-bold text-amber-600 mb-2">
                                                        €{car.price.toLocaleString()}
                                                    </p>
                                                    <div className="flex items-center gap-3 text-xs text-slate-600 mb-3">
                                                        <span>{car.specs.year}</span>
                                                        <span>•</span>
                                                        <span>{car.specs.km.toLocaleString()} km</span>
                                                    </div>
                                                    <button
                                                        onClick={() => {
                                                            handleAddToFeatured(car);
                                                            setIsModalOpen(false);
                                                        }}
                                                        disabled={isSaving}
                                                        className="w-full bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        {isSaving ? (
                                                            <Loader2 className="w-4 h-4 animate-spin" />
                                                        ) : (
                                                            <Star className="w-4 h-4" />
                                                        )}
                                                        Add to Featured
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <CarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                    <p className="text-slate-600">
                                        {searchQuery
                                            ? 'No available cars match your search'
                                            : 'All cars are already featured!'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
