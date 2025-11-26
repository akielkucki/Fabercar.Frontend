import {Cars} from "@/lib/data";
import {Car} from "@/lib/types"

export interface CarData {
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
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface ApiResponse {
  code: number;
  status: string;
  body: CarData[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/v1';

let lastFetchedData: CarData[] = [];

export const fetchCarsData = async (): Promise<ApiResponse> => {
  const res = await fetch(`${API_BASE_URL}/cars/list/all`, {next: {revalidate: 60}});
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }

  const data = await res.json();
  if (JSON.stringify(lastFetchedData) !== JSON.stringify(data.body)) {
    Cars.length = 0;
    Cars.push(...data.body);
    lastFetchedData = data.body;
  }
  return data;
};
export const addEmailToList = async (email: string) => {
  const res = await fetch(`${API_BASE_URL}/subscribe`, {method: 'POST', body: JSON.stringify({email})});
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
}
export const getCarById = async (id: number) => {
  if (Cars.length === 0) await fetchCarsData();
  return Cars.find((c: Car) => c.carId === id);
}
