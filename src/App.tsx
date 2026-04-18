import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Fleet from "./components/Fleet";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import MobileStickyBar from "./components/MobileStickyBar";
import { useState, useEffect } from "react";

export default function App() {
  const [selectedCar, setSelectedCar] = useState<string>("");
  const [availability, setAvailability] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const res = await fetch("/api/availability");
        const data = await res.json();
        const parsedData: Record<string, boolean> = {};
        Object.keys(data).forEach(key => {
          parsedData[key] = data[key] === "true" || data[key] === true;
        });
        setAvailability(parsedData);
      } catch (e) {
        console.error("Failed to fetch availability", e);
      }
    };
    fetchAvailability();
  }, []);

  const handleBookCar = (carName: string) => {
    setSelectedCar(carName);
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-brand-pink selection:text-white">
      <Navbar onBook={handleBookCar} />
      
      <main>
        <Hero />
        <Fleet onBook={handleBookCar} availability={availability} />
        <WhyUs />
        <Process />
        <Pricing onBook={handleBookCar} />
        <Testimonials />
        <BookingForm selectedCar={selectedCar} availability={availability} />
      </main>
      
      <Footer />
      
      {/* Interactive Elements */}
      <FloatingActions />
      <MobileStickyBar />
      <Analytics />
    </div>
  );
}
