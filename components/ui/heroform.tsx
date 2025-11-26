import {motion, AnimatePresence} from "framer-motion";
import {ChevronDown, Check, Car as CarIcon, Settings, Search} from "lucide-react";
import {useEffect, useRef, useState} from "react";
import {Car} from "@/lib/types";

interface SelectOption {
    value: string;
    label: string;
}

function AnimatedSelect({
                            options,
                            placeholder,
                            value,
                            onChange,
                            label,
                            icon: Icon
                        }: {
    options: SelectOption[];
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    label?: string;
    icon?: React.ElementType;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.value === value);

    const filteredOptions = options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearchTerm('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
        setSearchTerm('');
    };

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {label && (
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                    {label}
                </label>
            )}

            {/* Select Button */}
            <motion.button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.99 }}
                className={`w-full p-4 ${Icon ? 'pl-12' : 'px-6'} pr-12 bg-white border-2 rounded-xl font-medium text-left flex items-center justify-between transition-all ${
                    isOpen
                        ? 'border-gray-900 bg-white shadow-lg ring-2 ring-gray-900/10'
                        : 'border-gray-300 hover:border-gray-400 hover:shadow-md'
                }`}
            >
                {Icon && (
                    <div className="absolute left-4">
                        <Icon className={`w-5 h-5 transition-colors ${isOpen ? 'text-gray-900' : 'text-gray-500'}`} />
                    </div>
                )}
                <span className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                </motion.div>
            </motion.button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-300 rounded-xl shadow-2xl overflow-hidden"
                    >
                        {/* Search Input */}
                        {options.length > 5 && (
                            <div className="p-3 border-b border-gray-200 bg-gray-50">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Options List */}
                        <div className="max-h-64 overflow-y-auto custom-scrollbar">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((option, index) => (
                                    <motion.button
                                        key={option.value}
                                        type="button"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.2, delay: index * 0.03 }}
                                        onClick={() => handleSelect(option.value)}
                                        className={`w-full px-6 py-3 text-left flex items-center justify-between transition-colors ${
                                            value === option.value
                                                ? 'bg-gray-100 text-gray-900 font-semibold'
                                                : 'hover:bg-gray-50 text-gray-700'
                                        }`}
                                    >
                                        <span>{option.label}</span>
                                        {value === option.value && (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ duration: 0.3, type: 'spring' }}
                                            >
                                                <Check className="w-5 h-5 text-gray-900" />
                                            </motion.div>
                                        )}
                                    </motion.button>
                                ))
                            ) : (
                                <div className="px-6 py-8 text-center text-gray-400">
                                    No results found
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function HeroForm({ cars }: { cars: Car[] }) {
    const [selectedName, setSelectedName] = useState('');
    const [selectedYear, setSelectedYear] = useState('');
    const [priceRange, setPriceRange] = useState('');

    // Extract unique car names (since there's no brand/model separation in the type)
    const carNames = [...new Set(cars.map(car => car.name))].map(name => ({
        value: name.toLowerCase().replace(/\s+/g, '-'),
        label: name
    }));

    // Unique years (numeric sort)
    const years = [...new Set(cars.map(car => Number(car.specs.year)))]
        .sort((a, b) => b - a)
        .map(year => ({
            value: String(year),
            label: String(year)
        }));

    const priceRanges = [
        { value: "0-30000", label: "€0 - €30,000" },
        { value: "30000-50000", label: "€30,000 - €50,000" },
        { value: "50000-80000", label: "€50,000 - €80,000" },
        { value: "80000-120000", label: "€80,000 - €120,000" },
        { value: "120000+", label: "€120,000+" },
    ];

    // Search Handler
    const handleSearch = () => {
        const params = new URLSearchParams();
        if (selectedName) params.set('name', selectedName);
        if (selectedYear) params.set('year', selectedYear);
        if (priceRange) params.set('price', priceRange);

        // Navigate to inventory page with search params
        window.location.href = `/inventory?${params.toString()}`;
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative w-full md:w-1/2 lg:w-fit lg:-top-[4.25rem]"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="w-full lg:w-[420px] bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-200"
                >
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">
                            Find Your Vehicle
                        </h3>
                        <p className="text-sm text-gray-600">
                            Search our extensive inventory
                        </p>
                    </div>

                    <div className="mb-6 flex flex-col gap-4">
                        <AnimatedSelect
                            options={carNames}
                            placeholder="Select vehicle"
                            value={selectedName}
                            onChange={setSelectedName}
                            label="Vehicle"
                            icon={CarIcon}
                        />
                        <AnimatedSelect
                            options={years}
                            placeholder="Year"
                            value={selectedYear}
                            onChange={setSelectedYear}
                            label="Year"
                        />
                        <AnimatedSelect
                            options={priceRanges}
                            placeholder="Price range"
                            value={priceRange}
                            onChange={setPriceRange}
                            label="Price"
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSearch}
                        className="w-full bg-black text-white py-4 rounded-xl font-semibold text-base shadow-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                    >
                        <Search className="w-5 h-5" />
                        Search Inventory
                    </motion.button>

                    <p className="text-xs text-gray-500 text-center mt-4">
                        Over 200+ vehicles in stock
                    </p>
                </motion.div>
            </motion.div>
        </>
    );
}