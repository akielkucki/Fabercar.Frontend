import Hero from "@/components/homepage";
import {Car} from "@/lib/types";
import BrowseByType from "@/components/browsebytype";
import PremiumBrands from "@/components/premiumbrands";
import ServicesSection from "@/components/services";
import FeaturedListings from "@/components/featured";
import RecentlyAdded from "@/components/recentlyadded";
import Cta from "@/components/cta";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";

const BACKEND_URL = process.env.BACKEND_API_URL || 'http://localhost:4000';

export default async function Page() {
  // Fetch all cars for hero
  const carsRes = await fetch(`${BACKEND_URL}/v1/cars/list/all`, {
    method: 'GET',
    cache: 'no-store', // Disable caching for fresh data
  });
  const carsData = await carsRes.json();
  const allCars = carsData.body || [];

  // Fetch featured cars (isLanding: true)
  const featuredRes = await fetch(`${BACKEND_URL}/v1/cars/list/window`, {
    method: 'GET',
    cache: 'no-store',
  });
  const featuredData = await featuredRes.json();
  const featuredCars = featuredData.body || [];

  // Get recently added cars (sort by createdAt, take last 8)
  const recentCars = [...allCars]
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  return <>
    <Hero cars={allCars as Car[]}/>
    <BrowseByType/>
    <PremiumBrands/>
    <FeaturedListings cars={featuredCars}/>
    <ServicesSection/>
    <RecentlyAdded cars={recentCars}/>
    <Cta/>
    <Testimonials/>
    <Footer/>
  </>
}