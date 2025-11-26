'use client';

import React, { useEffect, useState } from 'react';
import {
    Car as CarIcon,
    Plus,
    Search,
    Edit2,
    Trash2,
    X,
    Save,
    Upload,
    DollarSign,
    Calendar,
    Gauge,
    Fuel,
    Users,
    ArrowLeft,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { getAllCars, createCar, updateCar, deleteCar, uploadCarImage, type Car, type CarFormData } from '@/lib/cars';

export default function CarsPanelPage() {
    const router = useRouter();
    const [cars, setCars] = useState<Car[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCar, setEditingCar] = useState<Car | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState<CarFormData>({
        name: '',
        price: 0,
        isLanding: false,
        note: '',

        media: {
            landingImage: '',
            images: [],
        },

        specs: {
            carType: '',
            fuelType: 'Gasoline',
            condition: 0,
            color: '',
            cilinder: 0,
            cc: 0,
            km: 0,
            year: new Date().getFullYear(),
        },
    });

    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>('');
    const [isUploadingImage, setIsUploadingImage] = useState(false);

    // ---------- IMAGE HANDLING ----------
    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setSelectedImage(null);
        setImagePreview('');
    };

    // ---------- CRUD API HANDLERS ----------
    async function loadCars() {
        try {
            setIsLoading(true);
            setError('');
            const data = await getAllCars();
            setCars(data);
            console.log('data', data);
        } catch (err) {
            setError('Failed to load cars');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleCreateCar() {
        try {
            setIsSaving(true);
            setError('');

            // Create the car first
            const createdCar = await createCar(formData);

            // Upload image if one is selected
            if (selectedImage && createdCar.carId) {
                setIsUploadingImage(true);
                try {
                    const { url } = await uploadCarImage(String(createdCar.carId), selectedImage);
                    // Update the car with the new image URL
                    await updateCar(String(createdCar.carId), {
                        media: {
                            ...formData.media,
                            landingImage: url,
                        },
                    });
                } catch (uploadErr) {
                    console.error('Image upload failed:', uploadErr);
                    setError('Car created but image upload failed');
                } finally {
                    setIsUploadingImage(false);
                }
            }

            await loadCars();
            setIsModalOpen(false);
        } catch (err) {
            setError('Failed to create car');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    }

    async function handleUpdateCar() {
        if (!editingCar) return;

        try {
            setIsSaving(true);
            setError('');
            const carId = editingCar.carId;
            if (!carId) throw new Error('Car ID not found');

            let updatedFormData = { ...formData };

            // Upload image if a new one is selected
            if (selectedImage) {
                setIsUploadingImage(true);
                try {
                    const { url } = await uploadCarImage(String(carId), selectedImage);
                    updatedFormData = {
                        ...updatedFormData,
                        media: {
                            ...updatedFormData.media,
                            landingImage: url,
                        },
                    };
                } catch (uploadErr) {
                    console.error('Image upload failed:', uploadErr);
                    setError('Image upload failed');
                    setIsUploadingImage(false);
                    setIsSaving(false);
                    return;
                } finally {
                    setIsUploadingImage(false);
                }
            }

            await updateCar(String(carId), updatedFormData);
            await loadCars();
            setIsModalOpen(false);
        } catch (err) {
            setError('Failed to update car');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    }

    async function handleDeleteCar(carId: number) {
        if (!confirm('Are you sure you want to delete this car?')) return;

        try {
            await deleteCar(String(carId));
            await loadCars();
        } catch (err) {
            setError('Failed to delete car');
            console.error(err);
        }
    }

    // ---------- LOAD ON MOUNT ----------
    useEffect(() => {
        loadCars();
    }, []);

    // ---------- UPDATE IMAGE PREVIEW FROM URL ----------
    useEffect(() => {
        if (formData.media.landingImage && !selectedImage) {
            setImagePreview(formData.media.landingImage);
        }
    }, [formData.media.landingImage, selectedImage]);

    // ---------- SEARCH FILTER ----------
    const filteredCars = cars.filter(
        (car) =>
            car.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // ---------- OPEN ADD ----------
    const handleAdd = () => {
        setEditingCar(null);
        setFormData({
            name: '',
            price: 0,
            isLanding: false,
            note: '',

            media: {
                landingImage: '',
                images: [],
            },

            specs: {
                carType: '',
                fuelType: 'Gasoline',
                condition: 0,
                color: '',
                cilinder: 0,
                cc: 0,
                km: 0,
                year: new Date().getFullYear(),
            },
        });
        setSelectedImage(null);
        setImagePreview('');
        setIsModalOpen(true);
    };

    // ---------- OPEN EDIT ----------
    const handleEdit = (car: Car) => {
        setEditingCar(car);
        setFormData({
            name: car.name,
            price: car.price,
            isLanding: car.isLanding,
            note: car.note,
            media: car.media,
            specs: car.specs,
        });
        setSelectedImage(null);
        setImagePreview(car.media?.landingImage || '');
        setIsModalOpen(true);
    };

    // ---------- FORM SUBMIT ----------
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (editingCar) await handleUpdateCar();
        else await handleCreateCar();
    };

    // ---------- INPUT HANDLER ----------
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {

        const { name, value, type } = e.target;
        console.log(name, value, type)
        const checked = (e.target as HTMLInputElement).checked;

        // Handle nested fields
        if (name.startsWith('specs.')) {
            const key = name.replace('specs.', '') as keyof typeof formData.specs;

            const numericFields = ['condition', 'cilinder', 'cc', 'km', 'year'];

            setFormData((prev) => ({
                ...prev,
                specs: {
                    ...prev.specs,
                    [key]: numericFields.includes(key) ? Number(value) || 0 : value
                },
            }));
            return;
        }

        if (name.startsWith('media.')) {
            const key = name.replace('media.', '');
            setFormData((prev) => ({
                ...prev,
                media: { ...prev.media, [key]: value },
            }));
            return;
        }

        // Handle price as number
        if (name === 'price') {
            setFormData((prev) => ({
                ...prev,
                price: Number(value) || 0,
            }));
            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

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
                                <CarIcon className="w-10 h-10 text-blue-600" />
                                Manage Cars
                            </h1>
                            <p className="text-slate-600">Add, edit, or remove vehicles.</p>
                        </div>

                        <button
                            onClick={handleAdd}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
                        >
                            <Plus className="w-5 h-5" />
                            Add New Car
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
                            placeholder="Search by car name or model..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200 bg-white"
                        />
                    </div>
                </div>

                {/* LOADING STATE */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                        <span className="ml-3 text-slate-600">Loading cars...</span>
                    </div>
                ) : (
                    <>
                        {/* CARS GRID */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredCars.map((car, index) => {
                                    return (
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
                                        className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 group"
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

                                    {car.isLanding && (
                                        <div className="absolute top-3 right-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                            Featured
                                        </div>
                                    )}
                                </div>

                                {/* DETAILS */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-slate-800 mb-1">
                                        {car.name}
                                    </h3>
                                    <p className="text-2xl font-bold text-blue-600 mb-4">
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

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleEdit(car)}
                                            className="flex-1 bg-slate-100 hover:bg-blue-600 hover:text-white py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                                        >
                                            <Edit2 className="w-4 h-4" /> Edit
                                        </button>
                                            <button
                                                onClick={() => handleDeleteCar(car.carId)}
                                                className="flex-1 bg-slate-100 hover:bg-red-600 hover:text-white py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                                            >
                                                <Trash2 className="w-4 h-4" /> Delete
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* EMPTY STATE */}
                {filteredCars.length === 0 && (
                    <div className="text-center py-16">
                        <CarIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-600 mb-2">
                            No cars found
                        </h3>
                        <p className="text-slate-500">
                            {searchQuery ? 'Try adjusting your search.' : 'Add your first car to get started.'}
                        </p>
                    </div>
                )}
                    </>
                )}
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between p-6 border-b">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <CarIcon className="w-7 h-7 text-blue-600" />
                                {editingCar ? 'Edit Car' : 'Add New Car'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-6 h-6 text-slate-600" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">

                            {/* NAME */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">Car Name (Brand & Model)</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="e.g., BMW M3, Mercedes-Benz C300"
                                    className="input"
                                />
                            </div>

                            {/* PRICE / FEATURED */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold mb-1">
                                        <DollarSign className="inline w-4 h-4 mr-1" />
                                        Price (€)
                                    </label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                        className="input"
                                    />
                                </div>

                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="isLanding"
                                        checked={formData.isLanding}
                                        onChange={handleInputChange}
                                        className="w-5 h-5"
                                    />
                                    <span className="font-semibold">Featured on Landing</span>
                                </label>
                            </div>

                            {/* SPECS */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Fuel Type</label>
                                    <select
                                        name="specs.fuelType"
                                        value={formData.specs.fuelType}
                                        onChange={handleInputChange}
                                        className="input"
                                    >
                                        <option>Gasoline</option>
                                        <option>Diesel</option>
                                        <option>Hybrid</option>
                                        <option>Electric</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Year</label>
                                    <input
                                        type="number"
                                        name="specs.year"
                                        value={formData.specs.year}
                                        onChange={handleInputChange}
                                        className="input"
                                        min="1950"
                                        max={new Date().getFullYear() + 1}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Kilometers</label>
                                    <input
                                        type="number"
                                        name="specs.km"
                                        value={formData.specs.km}
                                        onChange={handleInputChange}
                                        className="input"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Engine CC</label>
                                    <input
                                        type="number"
                                        name="specs.cc"
                                        value={formData.specs.cc}
                                        onChange={handleInputChange}
                                        className="input"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Cylinders</label>
                                    <input
                                        type="number"
                                        name="specs.cilinder"
                                        value={formData.specs.cilinder}
                                        onChange={handleInputChange}
                                        className="input"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Color</label>
                                    <input
                                        type="text"
                                        name="specs.color"
                                        value={formData.specs.color}
                                        onChange={handleInputChange}
                                        className="input"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Car Type</label>
                                    <select name="specs.carType" className={"input"} onChange={handleInputChange}>
                                        {["car", "suv", "station-wagon", "coupe", "convertible", "minivan", "sports-car", "city-car", "van", "small-truck", "pickup", "minibus", "cargo-van", "street-bike", "sport-bike", "crossover-bike", "touring-bike", "scooter"].map((type,i)=>(<option key={i} value={formData.specs.carType} >{type}</option>))}
                                    </select>

                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-1">Condition (1-10)</label>
                                    <input
                                        type="number"
                                        name="specs.condition"
                                        value={formData.specs.condition}
                                        onChange={handleInputChange}
                                        className="input"
                                        min="1"
                                        max="10"
                                    />
                                </div>
                            </div>

                            {/* MEDIA */}
                            <div className="space-y-4">
                                <label className="block text-sm font-semibold mb-2">
                                    <Upload className="inline w-4 h-4 mr-1" />
                                    Landing Image
                                </label>

                                {/* Image Preview */}
                                {imagePreview && (
                                    <div className="relative w-full h-48 bg-slate-100 rounded-lg overflow-hidden border-2 border-slate-200">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="w-full h-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleRemoveImage}
                                            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}

                                {/* File Upload */}
                                <div className="flex flex-col gap-2">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageSelect}
                                        className="block w-full text-sm text-slate-500
                                            file:mr-4 file:py-2 file:px-4
                                            file:rounded-lg file:border-0
                                            file:text-sm file:font-semibold
                                            file:bg-blue-50 file:text-blue-700
                                            hover:file:bg-blue-100
                                            cursor-pointer"
                                    />
                                    <p className="text-xs text-slate-500">
                                        Upload a new image or keep the existing one
                                    </p>
                                </div>

                                {/* Manual URL Input (Optional fallback) */}
                                <div>
                                    <label className="block text-xs text-slate-500 mb-1">
                                        Or enter image URL manually:
                                    </label>
                                    <input
                                        type="text"
                                        name="media.landingImage"
                                        value={formData.media.landingImage}
                                        onChange={handleInputChange}
                                        className="input text-sm"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                            </div>

                            {/* NOTE */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">Description</label>
                                <textarea
                                    name="note"
                                    value={formData.note}
                                    onChange={handleInputChange}
                                    className="w-full min-h-[100px] p-3 rounded-lg border border-slate-200"
                                />
                            </div>

                            {/* ACTIONS */}
                            <div className="flex gap-3 pt-6 border-t">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving || isUploadingImage}
                                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isUploadingImage ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Uploading image...
                                        </>
                                    ) : isSaving ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5" />
                                            {editingCar ? 'Update Car' : 'Add Car'}
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
