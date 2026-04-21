import { motion } from "motion/react";
import { Check, Info } from "lucide-react";

const pricingPlans = [
  {
    name: "Standard Sedan",
    price: "1,500",
    period: "per day",
    features: [
      "Toyota Vios or similar",
      "Self-drive option",
      "Clean & sanitized",
      "24/7 Support",
      "Flexible pickup/dropoff",
    ],
    popular: false,
  },
  {
    name: "Family MPV / SUV",
    price: "2,200",
    period: "per day",
    features: [
      "Toyota Avanza / Xpander",
      "7-Seater capacity",
      "Perfect for families",
      "Self-drive or with driver",
      "Dual Aircon",
    ],
    popular: true,
  },
  {
    name: "Premium Van",
    price: "3,500",
    period: "per day",
    features: [
      "Toyota Hi-Ace Grandia",
      "Up to 12 passengers",
      "Ideal for group tours",
      "Spacious & comfortable",
      "Professional driver option",
    ],
    popular: false,
  },
];

export default function Pricing({ onBook }: { onBook: (carName: string) => void }) {
  return (
    <section id="pricing" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-extrabold mb-4"
            >
              Transparent <span className="text-brand-primary">Pricing</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-brand-gray max-w-2xl mx-auto text-lg"
            >
              No hidden fees. What you see is what you pay. Contact us for special weekly or monthly rates.
            </motion.p>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-[2.5rem] p-10 shadow-sm border transition-all duration-500 hover:shadow-2xl ${
                  plan.popular ? "border-brand-primary ring-4 ring-brand-primary/5 scale-105 z-10" : "border-gray-100"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-bold px-6 py-2 rounded-full uppercase tracking-widest shadow-lg">
                    Most Popular
                  </div>
                )}
  
                <div className="mb-8">
                  <h3 className="text-2xl font-display font-bold mb-4">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-extrabold text-brand-secondary">₱{plan.price}</span>
                    <span className="text-brand-gray font-medium">{plan.period}</span>
                  </div>
                </div>
  
                <div className="space-y-4 mb-10">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-brand-accent/20 rounded-full flex items-center justify-center text-brand-accent">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-brand-gray font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
  
                <button
                  onClick={() => onBook(plan.name)}
                  className={`w-full py-5 rounded-2xl font-bold text-center transition-all flex items-center justify-center gap-2 ${
                    plan.popular
                      ? "bg-brand-primary text-white hover:bg-brand-primary/90 shadow-xl shadow-brand-primary/20"
                      : "bg-brand-secondary text-white hover:bg-brand-primary"
                  }`}
                >
                  Book This Car
                </button>
              </motion.div>
            ))}
          </div>
  
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-white border border-gray-100 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                <Info size={24} />
              </div>
              <div>
                <h4 className="text-xl font-display font-bold">Need a custom quote?</h4>
                <p className="text-brand-gray">Prices may vary depending on vehicle model and availability.</p>
              </div>
            </div>
            <a
              href="tel:+630000000000"
              className="text-brand-primary font-bold text-lg hover:underline flex items-center gap-2"
            >
              Call +63 000 000 0000
            </a>
        </motion.div>
      </div>
    </section>
  );
}
