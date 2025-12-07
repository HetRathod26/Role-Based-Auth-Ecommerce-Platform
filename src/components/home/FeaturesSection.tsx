import { motion } from 'framer-motion';
import { Truck, Shield, RotateCcw, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary shipping on all orders over ₹9,999",
  },
  {
    icon: Shield,
    title: "5-Year Warranty",
    description: "Every piece backed by our comprehensive warranty",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    description: "Not satisfied? Return within 30 days hassle-free",
  },
  {
    icon: HeartHandshake,
    title: "Expert Support",
    description: "Our design team is here to help you choose",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-secondary/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors"
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <feature.icon className="w-7 h-7 text-gold" />
              </motion.div>
              <h3 className="font-serif text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
