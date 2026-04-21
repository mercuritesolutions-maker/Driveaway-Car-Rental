import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "John Doe",
    role: "Tourist from Manila",
    content: "Excellent service! The car was brand new and very clean. The owner was very accommodating with our pickup time.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Maria Santos",
    role: "Local Resident",
    content: "Driveaway Car Rental is my go-to whenever I need a car for family trips. Very affordable and reliable cars.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Robert Wilson",
    role: "Business Traveler",
    content: "Smooth transaction and great communication. Highly recommended for anyone visiting Bogo City.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-extrabold mb-4"
          >
            What Our <span className="text-brand-primary">Customers Say</span>
          </motion.h2>
          <div className="flex justify-center gap-1 text-brand-accent mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="currentColor" />
            ))}
          </div>
          <p className="text-brand-gray font-bold uppercase tracking-widest text-sm">
            4.9/5 Rating based on 100+ reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-brand-light p-10 rounded-[2.5rem] border border-gray-100 hover:border-brand-primary/30 transition-all group"
            >
              <Quote size={40} className="absolute top-8 right-8 text-brand-primary/10 group-hover:text-brand-primary/20 transition-colors" />
              
              <div className="flex gap-1 text-brand-accent mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-brand-secondary text-lg font-medium leading-relaxed mb-8 italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-display font-bold text-brand-secondary">{testimonial.name}</h4>
                  <p className="text-brand-gray text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
