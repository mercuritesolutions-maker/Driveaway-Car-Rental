import { motion } from "motion/react";
import { Users, Fuel, Settings, Wind, Car } from "lucide-react";

const vehicles = [
  {
    id: 1,
    name: "Toyota Vios",
    type: "Sedan",
    price: "1,500",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800",
    seats: 5,
    transmission: "Auto/Manual",
    fuel: "Gasoline",
    ac: "Aircon",
  },
  {
    id: 2,
    name: "Toyota Wigo",
    type: "Hatchback",
    price: "1,200",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
    seats: 5,
    transmission: "Auto/Manual",
    fuel: "Gasoline",
    ac: "Aircon",
  },
  {
    id: 3,
    name: "Toyota Avanza",
    type: "MPV",
    price: "2,000",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=800",
    seats: 7,
    transmission: "Automatic",
    fuel: "Gasoline",
    ac: "Dual Aircon",
  },
  {
    id: 4,
    name: "Mitsubishi Xpander",
    type: "MPV",
    price: "2,200",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    seats: 7,
    transmission: "Automatic",
    fuel: "Gasoline",
    ac: "Dual Aircon",
  },
  {
    id: 5,
    name: "Toyota Rush",
    type: "SUV",
    price: "2,500",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800",
    seats: 7,
    transmission: "Automatic",
    fuel: "Gasoline",
    ac: "Dual Aircon",
  },
  {
    id: 6,
    name: "Toyota Hi-Ace Grandia",
    type: "Van",
    price: "3,500",
    image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=800",
    seats: 12,
    transmission: "Manual",
    fuel: "Diesel",
    ac: "Dual Aircon",
  },
  {
    id: 7,
    name: "Toyota Fortuner",
    type: "Premium SUV",
    price: "3,500",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800",
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    ac: "Dual Aircon",
  },
  {
    id: 8,
    name: "Mitsubishi Montero",
    type: "Premium SUV",
    price: "3,500",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    ac: "Dual Aircon",
  },
  {
    id: 9,
    name: "Suzuki Ertiga",
    type: "MPV",
    price: "1,800",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800",
    seats: 7,
    transmission: "Manual",
    fuel: "Gasoline",
    ac: "Dual Aircon",
  },
  {
    id: 10,
    name: "Nissan Navara",
    type: "Pickup",
    price: "3,000",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    ac: "Aircon",
  },
];

export default function Fleet({ onBook, availability = {} }: { onBook: (carName: string) => void, availability?: Record<string, boolean> }) {
  return (
    <section id="fleet" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-extrabold mb-4"
          >
            Our <span className="text-brand-primary">Fleet</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-gray max-w-2xl mx-auto text-lg"
          >
            Choose from our wide range of well-maintained vehicles. Whether it's a quick city trip or a long island adventure, we have the perfect car for you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => {
            const isAvailable = availability[vehicle.name] ?? true;
            return (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-500 ${isAvailable ? 'hover:shadow-2xl hover:shadow-brand-primary/10' : 'opacity-75 grayscale-[0.3]'}`}
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${isAvailable ? 'group-hover:scale-110' : ''}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Booked Overlay */}
                {!isAvailable && (
                  <div className="absolute inset-0 bg-brand-secondary/40 backdrop-blur-[2px] flex items-center justify-center z-10">
                    <div className="bg-brand-secondary/80 text-white font-extrabold px-6 py-2 rounded-full uppercase tracking-widest shadow-xl transform -rotate-6 border border-white/20">
                      Currently Booked
                    </div>
                  </div>
                )}

                <div className={`absolute top-4 left-4 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider z-20 ${isAvailable ? 'bg-brand-primary' : 'bg-gray-600'}`}>
                  {vehicle.type}
                </div>
                <div className={`absolute bottom-4 right-4 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg z-20 ${isAvailable ? 'bg-white/90' : 'bg-white/70'}`}>
                  <span className={`font-extrabold text-xl ${isAvailable ? 'text-brand-primary' : 'text-gray-500'}`}>₱{vehicle.price}</span>
                  <span className="text-brand-gray text-xs font-medium ml-1">/day</span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-display font-bold mb-6 group-hover:text-brand-primary transition-colors">
                  {vehicle.name}
                </h3>

                <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-8">
                  <div className="flex items-center gap-2 text-brand-gray">
                    <Users size={18} className="text-brand-primary/60" />
                    <span className="text-sm font-medium">{vehicle.seats} Seats</span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-gray">
                    <Settings size={18} className="text-brand-primary/60" />
                    <span className="text-sm font-medium">{vehicle.transmission}</span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-gray">
                    <Fuel size={18} className="text-brand-primary/60" />
                    <span className="text-sm font-medium">{vehicle.fuel}</span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-gray">
                    <Wind size={18} className="text-brand-primary/60" />
                    <span className="text-sm font-medium">{vehicle.ac}</span>
                  </div>
                </div>

                <button
                  onClick={() => isAvailable && onBook(vehicle.name)}
                  disabled={!isAvailable}
                  className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${isAvailable ? 'bg-brand-secondary hover:bg-brand-primary text-white group-hover:shadow-lg group-hover:shadow-brand-primary/20' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                >
                  <Car size={20} />
                  {isAvailable ? "Book This Car" : "Unavailable"}
                </button>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
