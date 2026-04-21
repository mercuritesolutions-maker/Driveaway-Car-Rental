import { motion } from "motion/react";
import { Send, Calendar, User, Phone, Car, MapPin } from "lucide-react";
import { useState, FormEvent, useEffect } from "react";

export default function BookingForm({ selectedCar, availability = {} }: { selectedCar?: string, availability?: Record<string, boolean> }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickupDate: "",
    returnDate: "",
    vehicle: "Toyota Vios",
    withDriver: "No",
    message: "",
  });

  useEffect(() => {
    if (selectedCar) {
      setFormData((prev) => ({ ...prev, vehicle: selectedCar }));
    }
  }, [selectedCar]);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit booking');
      }

      setIsSubmitted(true);
      // Reset form on success
      setFormData({
        name: "",
        phone: "",
        pickupDate: "",
        returnDate: "",
        vehicle: selectedCar || "Toyota Vios",
        withDriver: "No",
        message: "",
      });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="booking" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-secondary rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Contact Info Side */}
          <div className="lg:w-2/5 p-12 lg:p-16 bg-gradient-to-br from-brand-secondary to-brand-secondary/80 text-white flex flex-col justify-between">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-display font-extrabold mb-6"
              >
                Ready to <span className="text-brand-primary">Book?</span>
              </motion.h2>
              <p className="text-white/60 text-lg mb-12">
                Fill out the form below to send your booking request directly to our team. We'll review your details and contact you shortly.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-brand-primary/20 rounded-2xl flex items-center justify-center text-brand-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-white/40 text-sm font-bold uppercase tracking-widest mb-1">Call Us</p>
                    <a href="tel:+630000000000" className="text-xl font-bold hover:text-brand-primary transition-colors">
                      +63 000 000 0000
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-brand-primary/20 rounded-2xl flex items-center justify-center text-brand-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-white/40 text-sm font-bold uppercase tracking-widest mb-1">Location</p>
                    <p className="text-xl font-bold">Bogo City, Cebu</p>
                    <p className="text-white/60">Gairan & Maharat Bungtod Areas</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-white/10">
              <p className="text-white/40 text-sm mb-4">Service Areas:</p>
              <div className="flex flex-wrap gap-2">
                {["Bogo City", "San Remigio", "Medellin", "Daanbantayan", "Tabogon"].map((city) => (
                  <span key={city} className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold border border-white/10">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-12 lg:p-16 bg-white">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mb-6">
                  <Send size={40} />
                </div>
                <h3 className="text-3xl font-display font-bold mb-4">Request Sent!</h3>
                <p className="text-brand-gray text-lg max-w-md">
                  Thank you for your booking request. Our team has received your email and will contact you shortly to confirm availability.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-brand-primary font-bold hover:underline"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-secondary flex items-center gap-2">
                      <User size={16} className="text-brand-primary" /> Full Name*
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Juan Dela Cruz"
                      className="w-full px-6 py-4 bg-brand-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-secondary flex items-center gap-2">
                      <Phone size={16} className="text-brand-primary" /> Phone Number*
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="0912 345 6789"
                      className="w-full px-6 py-4 bg-brand-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-secondary flex items-center gap-2">
                      <Calendar size={16} className="text-brand-primary" /> Pickup Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full px-6 py-4 bg-brand-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                      value={formData.pickupDate}
                      onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-secondary flex items-center gap-2">
                      <Calendar size={16} className="text-brand-primary" /> Return Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full px-6 py-4 bg-brand-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                      value={formData.returnDate}
                      onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-secondary flex items-center gap-2">
                      <Car size={16} className="text-brand-primary" /> Preferred Vehicle
                    </label>
                    <select
                      className="w-full px-6 py-4 bg-brand-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all appearance-none"
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    >
                      {[
                        "Toyota Vios", "Toyota Wigo", "Toyota Avanza", "Mitsubishi Xpander",
                        "Toyota Rush", "Toyota Hi-Ace Grandia", "Toyota Fortuner", 
                        "Mitsubishi Montero", "Suzuki Ertiga", "Nissan Navara"
                      ].map(car => (
                        <option key={car} value={car} disabled={availability[car] === false}>
                          {car} {availability[car] === false ? "(Booked)" : ""}
                        </option>
                      ))}
                      <option disabled>---</option>
                      <option>Standard Sedan</option>
                      <option>Family MPV / SUV</option>
                      <option>Premium Van</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-secondary flex items-center gap-2">
                      <User size={16} className="text-brand-primary" /> With Driver?
                    </label>
                    <select
                      className="w-full px-6 py-4 bg-brand-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all appearance-none"
                      value={formData.withDriver}
                      onChange={(e) => setFormData({ ...formData, withDriver: e.target.value })}
                    >
                      <option>No (Self-drive)</option>
                      <option>Yes (With driver)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-secondary">Additional Message</label>
                  <textarea
                    rows={4}
                    placeholder="Any special requests or instructions?"
                    className="w-full px-6 py-4 bg-brand-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
                    {error}
                  </div>
                )}

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-brand-secondary hover:bg-brand-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl hover:shadow-brand-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={24} />
                        Submit Booking Request
                      </>
                    )}
                  </button>
                  <p className="text-center text-brand-gray text-xs mt-4">
                    By submitting, you agree to our terms and conditions. We will contact you via phone or email.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
