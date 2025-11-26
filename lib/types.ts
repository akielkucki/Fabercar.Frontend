interface CarSpecs {
    carType: string;
    fuelType: string;
    condition: number;
    color: string;
    cilinder: number;
    cc: number;
    year: number;
    km: number;
}

interface CarMedia {
    landingImage: string;
    images: string[];
}

export interface Car {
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

interface APIResponse {
    code: number;
    status: string;
    body: Car[];
}

export interface Testimonial {
    name: string;
    text: string;
    image: string;
}
export interface ApiCar {
    name: string;
    price: number;
    specs: {
        carType: string;
        fuelType: string;
        condition: number;
        color: string;
        cilinder: number;
        cc: number;
        year: number;
        km: number;
    };
    media: {
        landingImage: string;
        images: string[];
    };
    note: string;
    isLanding: boolean;
    carId: number;
    createdAt: string;   // ISO date string
    updatedAt: string;   // ISO date string
}
