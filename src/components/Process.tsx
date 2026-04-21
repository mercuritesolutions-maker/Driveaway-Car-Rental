import { motion } from "motion/react";
import { Search, MessageCircle, FileCheck, Key } from "lucide-react";

const steps = [
  {
    title: "Browse Real-Time Fleet",
    description: "View our current fleet with live availability status. No need to ask if a car is free!",
    icon: Search,
  },
  {
    title: "Fill Booking Form",
    description: "Provide your details and schedule directly on the site. It's fast and secure.",
    icon: MessageCircle,
  },
  {
    title: "Instant Email Confirmation",
    description: "Our team receives your request via email and prepares your vehicle immediately.",
    icon: FileCheck,
  },
  {
    title: "Pick Up & Drive",
    description: "Meet us at your location, sign the quick digital waiver, and you're good to go!",
    icon: Key,
  },
];

export default function Process() {
  return (
    <section className="py-24 bg-brand-secondary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-extrabold mb-4"
          >
            How It <span className="text-brand-primary">Works</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Renting a car shouldn't be complicated. We've simplified the process so you can get on the road faster.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-brand-primary/0 via-brand-primary/30 to-brand-primary/0 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl flex items-center justify-center mb-8 transition-all duration-500 group-hover:bg-brand-primary group-hover:border-brand-primary group-hover:shadow-2xl group-hover:shadow-brand-primary/40">
                  <step.icon size={40} className="text-brand-primary group-hover:text-white transition-colors" />
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center text-brand-secondary font-bold text-lg shadow-lg">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-brand-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/60 leading-relaxed px-4">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
