'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Filter, X, ChevronDown } from 'lucide-react';
import CarCard from '@/components/carcard';
import CarPreviewPanel from '@/components/carpreviewpanel';
import { Car } from '@/lib/types';

interface FilterState {
    search: string;
    carType: string[];
    fuelType: string[];
    color: string[];
    priceMin: number;
    priceMax: number;
    yearMin: number;
    yearMax: number;
}

const InventoryPage = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [cars, setCars] = useState<Car[]>([]);
    const [selectedCar, setSelectedCar] = useState<Car | null>(null);
    const [favorites, setFavorites] = useState<number[]>([]);
    const [showFilters, setShowFilters] = useState(true);
    const [expandedFilters, setExpandedFilters] = useState<Record<string, boolean>>({
        search: true,
        carType: true,
        fuelType: true,
        color: true,
        priceRange: true,
        yearRange: true,
    });

    const [filters, setFilters] = useState<FilterState>({
        search: '',
        carType: [],
        fuelType: [],
        color: [],
        priceMin: 0,
        priceMax: 500000,
        yearMin: 2000,
        yearMax: 2024,
    });

    const [isInitialized, setIsInitialized] = useState(false);

    // Fetch cars
    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await fetch('/api/cars');
                const data = await response.json();

                // Handle API response structure: { code, status, body }
                if (data.body && Array.isArray(data.body)) {
                    setCars(data.body);
                } else if (Array.isArray(data)) {
                    setCars(data);
                } else {
                    setCars([]);
                }
            } catch (error) {
                console.error('Error fetching cars:', error);
                setCars([]);
            }
        };

        fetchCars();
    }, []);

    // Initialize filters from URL parameters on mount
    useEffect(() => {
        const search = searchParams.get('search') || '';
        const carType = searchParams.get('cartype')?.split(',').filter(Boolean) || [];
        const fuelType = searchParams.get('fueltype')?.split(',').filter(Boolean) || [];
        const color = searchParams.get('color')?.split(',').filter(Boolean) || [];
        const priceMin = parseInt(searchParams.get('pricemin') || '0');
        const priceMax = parseInt(searchParams.get('pricemax') || '500000');
        const yearMin = parseInt(searchParams.get('yearmin') || '2000');
        const yearMax = parseInt(searchParams.get('yearmax') || '2024');

        setFilters({
            search,
            carType,
            fuelType,
            color,
            priceMin: isNaN(priceMin) ? 0 : priceMin,
            priceMax: isNaN(priceMax) ? 500000 : priceMax,
            yearMin: isNaN(yearMin) ? 2000 : yearMin,
            yearMax: isNaN(yearMax) ? 2024 : yearMax,
        });

        setIsInitialized(true);
    }, [searchParams]);

    // Update URL when filters change (after initialization)
    useEffect(() => {
        if (!isInitialized) return;

        const params = new URLSearchParams();

        if (filters.search) params.set('search', filters.search);
        if (filters.carType.length > 0) params.set('cartype', filters.carType.join(','));
        if (filters.fuelType.length > 0) params.set('fueltype', filters.fuelType.join(','));
        if (filters.color.length > 0) params.set('color', filters.color.join(','));
        if (filters.priceMin > 0) params.set('pricemin', filters.priceMin.toString());
        if (filters.priceMax < 500000) params.set('pricemax', filters.priceMax.toString());
        if (filters.yearMin > 2000) params.set('yearmin', filters.yearMin.toString());
        if (filters.yearMax < 2024) params.set('yearmax', filters.yearMax.toString());

        const queryString = params.toString();
        const newUrl = queryString ? `?${queryString}` : '/cars/inventory';

        router.push(newUrl, { scroll: false });
    }, [filters, isInitialized, router]);

    // Extract unique values for filters
    const uniqueCarTypes = useMemo(() => {
        return [...new Set(cars.map(car => car.specs.carType))].filter(Boolean).sort();
    }, [cars]);

    const uniqueFuelTypes = useMemo(() => {
        return [...new Set(cars.map(car => car.specs.fuelType))].filter(Boolean).sort();
    }, [cars]);

    const uniqueColors = useMemo(() => {
        return [...new Set(cars.map(car => car.specs.color))].filter(Boolean).sort();
    }, [cars]);

    // Filter cars based on selected filters
    const filteredCars = useMemo(() => {
        return cars.filter(car => {
            const searchTerm = filters.search.toLowerCase();
            const carPrice = typeof car.price === 'number' ? car.price : parseInt(car.price);
            const carYear = car.specs.year;

            const carTypeMatch =
                filters.carType.length === 0 || filters.carType.includes(car.specs.carType);
            const fuelTypeMatch =
                filters.fuelType.length === 0 || filters.fuelType.includes(car.specs.fuelType);
            const colorMatch =
                filters.color.length === 0 || filters.color.includes(car.specs.color);
            const priceMatch = carPrice >= filters.priceMin && carPrice <= filters.priceMax;
            const yearMatch = carYear >= filters.yearMin && carYear <= filters.yearMax;
            const searchMatch =
                searchTerm === '' ||
                car.name.toLowerCase().includes(searchTerm) ||
                `${car.specs.year} ${car.name}`.toLowerCase().includes(searchTerm);

            return (
                carTypeMatch &&
                fuelTypeMatch &&
                colorMatch &&
                priceMatch &&
                yearMatch &&
                searchMatch
            );
        });
    }, [cars, filters]);

    const toggleFilter = (filterType: keyof FilterState, value: string | number) => {
        setFilters((prev) => {
            const filterArray = prev[filterType] as (string | number)[];
            const newArray = filterArray.includes(value)
                ? filterArray.filter((item) => item !== value)
                : [...filterArray, value];
            return { ...prev, [filterType]: newArray };
        });
    };

    const toggleFavorite = (carId: number) => {
        setFavorites((prev) =>
            prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]
        );
    };

    const toggleFilterExpanded = (filterType: string) => {
        setExpandedFilters((prev) => ({ ...prev, [filterType]: !prev[filterType] }));
    };

    const clearAllFilters = () => {
        setFilters({
            search: '',
            carType: [],
            fuelType: [],
            color: [],
            priceMin: 0,
            priceMax: 500000,
            yearMin: 2000,
            yearMax: 2024,
        });
    };

    const hasActiveFilters =
        filters.search !== '' ||
        filters.carType.length > 0 ||
        filters.fuelType.length > 0 ||
        filters.color.length > 0 ||
        filters.priceMin > 0 ||
        filters.priceMax < 500000 ||
        filters.yearMin > 2000 ||
        filters.yearMax < 2024;

    return (
        <div className="min-h-screen bg-gray-50 pt-1">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-6">
                <div className="max-w-full mx-auto">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                            Car Inventory
                        </h1>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            <Filter className="w-5 h-5" />
                            Filters
                        </button>
                    </div>
                    <p className="text-gray-600">
                        Showing {filteredCars.length} of {cars.length} vehicles
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex h-[calc(100vh-240px)]">
                {/* Filters Sidebar */}
                <div
                    className={`${
                        showFilters ? 'block' : 'hidden'
                    } lg:block w-full lg:w-80 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0`}
                >
                    <div className="p-6 space-y-6">
                        {/* Header */}
                        <div className="flex items-center justify-between lg:hidden">
                            <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                            <button
                                onClick={() => setShowFilters(false)}
                                className="text-gray-600 hover:text-gray-900"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Clear Button */}
                        {hasActiveFilters && (
                            <button
                                onClick={clearAllFilters}
                                className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg font-semibold transition-colors text-sm"
                            >
                                Clear All Filters
                            </button>
                        )}

                        {/* Search */}
                        <div>
                            <button
                                onClick={() => toggleFilterExpanded('search')}
                                className="w-full flex items-center justify-between mb-3"
                            >
                                <h3 className="font-semibold text-gray-900">Search</h3>
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-500 transition-transform ${
                                        expandedFilters.search ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {expandedFilters.search && (
                                <input
                                    type="text"
                                    placeholder="e.g., BMW 3 Series"
                                    value={filters.search}
                                    onChange={(e) =>
                                        setFilters((prev) => ({ ...prev, search: e.target.value }))
                                    }
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                                />
                            )}
                        </div>

                        {/* Car Type Filter */}
                        <div className="border-t border-gray-200 pt-6">
                            <button
                                onClick={() => toggleFilterExpanded('carType')}
                                className="w-full flex items-center justify-between mb-3"
                            >
                                <h3 className="font-semibold text-gray-900">Car Type</h3>
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-500 transition-transform ${
                                        expandedFilters.carType ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {expandedFilters.carType && (
                                <div className="space-y-2">
                                    {uniqueCarTypes.map((type) => (
                                        <label key={type} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.carType.includes(type)}
                                                onChange={() => toggleFilter('carType', type)}
                                                className="w-4 h-4 rounded border-gray-300 text-gray-900"
                                            />
                                            <span className="text-sm text-gray-700">{type}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Fuel Type Filter */}
                        <div className="border-t border-gray-200 pt-6">
                            <button
                                onClick={() => toggleFilterExpanded('fuelType')}
                                className="w-full flex items-center justify-between mb-3"
                            >
                                <h3 className="font-semibold text-gray-900">Fuel Type</h3>
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-500 transition-transform ${
                                        expandedFilters.fuelType ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {expandedFilters.fuelType && (
                                <div className="space-y-2">
                                    {uniqueFuelTypes.map((fuel) => (
                                        <label key={fuel} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.fuelType.includes(fuel)}
                                                onChange={() => toggleFilter('fuelType', fuel)}
                                                className="w-4 h-4 rounded border-gray-300 text-gray-900"
                                            />
                                            <span className="text-sm text-gray-700">{fuel}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Color Filter */}
                        <div className="border-t border-gray-200 pt-6">
                            <button
                                onClick={() => toggleFilterExpanded('color')}
                                className="w-full flex items-center justify-between mb-3"
                            >
                                <h3 className="font-semibold text-gray-900">Color</h3>
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-500 transition-transform ${
                                        expandedFilters.color ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {expandedFilters.color && (
                                <div className="space-y-2">
                                    {uniqueColors.map((color) => (
                                        <label key={color} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.color.includes(color)}
                                                onChange={() => toggleFilter('color', color)}
                                                className="w-4 h-4 rounded border-gray-300 text-gray-900"
                                            />
                                            <span className="text-sm text-gray-700">{color}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Price Range Filter */}
                        <div className="border-t border-gray-200 pt-6">
                            <button
                                onClick={() => toggleFilterExpanded('priceRange')}
                                className="w-full flex items-center justify-between mb-3"
                            >
                                <h3 className="font-semibold text-gray-900">Price Range</h3>
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-500 transition-transform ${
                                        expandedFilters.priceRange ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {expandedFilters.priceRange && (
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs text-gray-600 mb-2 block">
                                            Min: ${filters.priceMin.toLocaleString()}
                                        </label>
                                        <input
                                            type="range"
                                            min="0"
                                            max="500000"
                                            step="10000"
                                            value={filters.priceMin}
                                            onChange={(e) =>
                                                setFilters((prev) => ({
                                                    ...prev,
                                                    priceMin: parseInt(e.target.value),
                                                }))
                                            }
                                            className="w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-gray-600 mb-2 block">
                                            Max: ${filters.priceMax.toLocaleString()}
                                        </label>
                                        <input
                                            type="range"
                                            min="0"
                                            max="500000"
                                            step="10000"
                                            value={filters.priceMax}
                                            onChange={(e) =>
                                                setFilters((prev) => ({
                                                    ...prev,
                                                    priceMax: parseInt(e.target.value),
                                                }))
                                            }
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Year Range Filter */}
                        <div className="border-t border-gray-200 pt-6">
                            <button
                                onClick={() => toggleFilterExpanded('yearRange')}
                                className="w-full flex items-center justify-between mb-3"
                            >
                                <h3 className="font-semibold text-gray-900">Year Range</h3>
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-500 transition-transform ${
                                        expandedFilters.yearRange ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {expandedFilters.yearRange && (
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs text-gray-600 mb-2 block">
                                            Min: {filters.yearMin}
                                        </label>
                                        <input
                                            type="range"
                                            min="2000"
                                            max="2024"
                                            value={filters.yearMin}
                                            onChange={(e) =>
                                                setFilters((prev) => ({
                                                    ...prev,
                                                    yearMin: parseInt(e.target.value),
                                                }))
                                            }
                                            className="w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-gray-600 mb-2 block">
                                            Max: {filters.yearMax}
                                        </label>
                                        <input
                                            type="range"
                                            min="2000"
                                            max="2024"
                                            value={filters.yearMax}
                                            onChange={(e) =>
                                                setFilters((prev) => ({
                                                    ...prev,
                                                    yearMax: parseInt(e.target.value),
                                                }))
                                            }
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Grid and Preview */}
                <div className="flex-1 flex overflow-hidden">
                    {/* Car Grid */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {filteredCars.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredCars.map((car) => (
                                    <div key={car.carId} onClick={() => setSelectedCar(car)}>
                                        <CarCard
                                            car={car}
                                            isFavorite={favorites.includes(car.carId)}
                                            onFavoriteToggle={() => String(toggleFavorite)}
                                            onSelect={() => setSelectedCar(car)}
                                            badge={car.isLanding ? 'Featured' : undefined}
                                            carId={String(car.carId)}
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <div className="text-center">
                                    <p className="text-lg font-semibold text-gray-900 mb-2">
                                        No cars found
                                    </p>
                                    <p className="text-gray-600 mb-4">
                                        Try adjusting your filters
                                    </p>
                                    {hasActiveFilters && (
                                        <button
                                            onClick={clearAllFilters}
                                            className="text-gray-900 font-semibold hover:underline"
                                        >
                                            Clear all filters
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Preview Panel */}
                    <div className="hidden lg:block w-96 bg-white border-l border-gray-200 overflow-hidden">
                        <CarPreviewPanel
                            car={selectedCar}
                            onClose={() => setSelectedCar(null)}
                            isFavorite={
                                selectedCar
                                    ? favorites.includes(selectedCar.carId)
                                    : false
                            }
                            onFavoriteToggle={()=>toggleFavorite}
                            carId={
                                String(selectedCar
                                    ? selectedCar.carId
                                    : 0)
                            }
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default InventoryPage;