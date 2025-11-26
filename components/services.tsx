'use client';

import {CarIcon, Contact, DollarSignIcon, StoreIcon, Settings} from "lucide-react";
import Image from "next/image";

interface Service {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

const ServicesSection = () => {
    const services: Service[] = [
        {
            id: '1',
            title: 'Pre-Orders',
            description: 'Pre-order your cars from the USA to Lagos Nigeria and get it delivered within 6-7 weeks.',
            icon: <CarIcon/>
        },
        {
            id: '2',
            title: 'Sell Your Car',
            description: "Let's help you sell your car. Get the best deals on your cars with just the click of a button.",
            icon: <DollarSignIcon/>
        },
        {
            id: '3',
            title: 'Dealership',
            description: 'We are a top dealer company in Lagos Nigeria with partners allover the world.',
            icon: <StoreIcon/>
        },
        {
            id: '4',
            title: 'Auto Services',
            description: 'We offer automobile sales and servicing at our physical locations in Lagos and Abuja.',
            icon: <Settings/>
        },
    ];

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-2 items-start ">
                    {/* Left Side - Text and Car Image */}

                    <div>
                        {/* Heading */}
                        <h2 className="py-1 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                            This is what we do and
                            <br />
                            we do it perfectly
                        </h2>
                        {/* Car Image */}
                        <div className={""}>
                            <Image
                                src={"/ferrari_mirror.png"}
                                alt={"Luxury Ferrari car"}
                                className="drop-shadow-xl mt-32"
                                width={800}
                                height={301}
                                quality={100}
                                style={{ width: '100%', height: 'auto' }}
                            />
                        </div>
                    </div>

                    {/* Right Side - Service Cards */}
                    <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                        {services.map((service, index) => (
                            <div
                                key={service.id}
                                className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl hover:border-gray-300 hover:-translate-y-1 transition-all duration-300 group"
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                {/* Icon */}
                                <div className="text-gray-700 group-hover:text-gray-900 mb-6 transition-colors group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;