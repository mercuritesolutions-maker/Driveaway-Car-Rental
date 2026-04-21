import { motion } from "motion/react";
import { ShieldCheck, Clock, MapPin, BadgePercent } from "lucide-react";

const features = [
  {
    title: "Trusted Local Service",
    description: "Proudly serving Bogo City and nearby areas with a reputation for reliability and honesty.",
    icon: ShieldCheck,
  },
  {
    title: "Fast & Easy Booking",
    description: "Skip the paperwork. Book in minutes via Messenger or a quick phone call.",
    icon: Clock,
  },
  {
    title: "Flexible Pickup",
    description: "We deliver to your location in Gairan, Maharat Bungtod, or anywhere in Bogo City.",
    icon: MapPin,
  },
  {
    title: "Affordable Rates",
    description: "Competitive pricing with no hidden fees. Special discounts for weekly and monthly rentals.",
    icon: BadgePercent,
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6 leading-tight">
                Why Choose <span className="text-brand-primary">Driveaway Car Rental?</span>
              </h2>
              <p className="text-brand-gray text-lg mb-10 leading-relaxed">
                We are more than just a car rental service. We are your partners in exploring the beauty of Northern Cebu. Our commitment to quality and customer satisfaction is what sets us apart.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                      <feature.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold mb-2">{feature.title}</h3>
                      <p className="text-brand-gray text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000"
                alt="Road trip in Cebu"
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl">
                <p className="text-white text-xl font-display font-bold mb-2 italic">
                  "The best car rental experience in Bogo! The car was clean and the process was so fast."
                </p>
                <p className="text-brand-primary font-bold">— Happy Customer</p>
              </div>
            </motion.div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/10 rounded-full blur-3xl -z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-accent/10 rounded-full blur-3xl -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
