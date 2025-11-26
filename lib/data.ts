import {Car, Testimonial} from "@/lib/types";

export const MockCars: Car[] = [
    {
        name: 'Mercedes-Benz C Class',
        price: 400000,
        carId: 1,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        isLanding: true,
        note: 'Premium sedan with advanced technology',
        specs: {
            carType: 'Sedan',
            fuelType: 'Diesel',
            condition: 95,
            color: 'Red',
            cilinder: 4,
            cc: 1600,
            km: 5000,
            year: 2023,
        },
        media: {
            landingImage: '/images/cars/mercedes-c-class.jpg',
            images: ['/images/cars/mercedes-c-class-1.jpg', '/images/cars/mercedes-c-class-2.jpg'],
        },
    }, {
        name: 'Fiat 500',
        price: 18000,
        carId: 2,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        isLanding: true,
        note: 'Compact city car, perfect for urban driving',
        specs: {

            carType: 'City Car',
            fuelType: 'Petrol',
            condition: 88,
            color: 'White',
            cilinder: 2,
            cc: 1242,
            km: 12000,
            year: 2022,
        },
        media: {
            landingImage: '/images/cars/fiat-500.jpg',
            images: ['/images/cars/fiat-500-1.jpg', '/images/cars/fiat-500-2.jpg'],
        },
    }, {
        name: 'Alfa Romeo Giulia',
        price: 45000,
        carId: 3,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        isLanding: true,
        note: 'Sporty Italian sedan with elegant design',
        specs: {
            carType: 'Sedan',
            fuelType: 'Petrol',
            condition: 98,
            color: 'Red',
            cilinder: 4,
            cc: 1995,
            km: 8000,
            year: 2023,
        },
        media: {
            landingImage: '/images/cars/alfa-romeo-giulia.jpg',
            images: ['/images/cars/alfa-romeo-giulia-1.jpg', '/images/cars/alfa-romeo-giulia-2.jpg'],
        },
    }, {
        name: 'Ferrari F8 Tributo',
        price: 236000,
        carId: 4,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        isLanding: false,
        note: 'Exceptional supercar with legendary performance',
        specs: {
            carType: 'Supercar',
            fuelType: 'Petrol',
            condition: 100,
            color: 'Red',
            cilinder: 8,
            cc: 3902,
            km: 2000,
            year: 2023,
        },
        media: {
            landingImage: '/images/cars/ferrari-f8.jpg',
            images: ['/images/cars/ferrari-f8-1.jpg', '/images/cars/ferrari-f8-2.jpg'],
        },
    }, {
        name: 'Lamborghini Huracán',
        price: 184000,
        carId: 5,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        isLanding: false,
        note: 'High-performance supercar with striking design',
        specs: {
            carType: 'Supercar',
            fuelType: 'Petrol',
            condition: 99,
            color: 'Green',
            cilinder: 10,
            cc: 5204,
            km: 3000,
            year: 2023,
        },
        media: {
            landingImage: '/images/cars/lamborghini-huracan.jpg',
            images: ['/images/cars/lamborghini-huracan-1.jpg', '/images/cars/lamborghini-huracan-2.jpg'],
        },
    }];
export const Testimonials: Testimonial[] = [
    {
        name: "John, D",
        image: "",
        text: "Bought a car from here, service was amazing and fast!"
    },
    {
        name: "Sarah M.",
        image: "",
        text: "Outstanding selection of luxury vehicles. The staff was knowledgeable and professional."
    },
    {
        name: "Michael R.",
        image: "",
        text: "Great experience from start to finish. Found my dream car at a competitive price."
    },
    {
        name: "Emma L.",
        image: "",
        text: "The financing process was smooth and transparent. Highly recommend their services!"
    },
    {
        name: "David P.",
        image: "",
        text: "Incredible inventory of premium cars. The test drive experience was exceptional."
    }
]; //static data no api


export const Cars: Car[] = [];