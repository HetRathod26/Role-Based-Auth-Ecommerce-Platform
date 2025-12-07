import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Leaf, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const values = [
  {
    icon: Award,
    title: "Exceptional Craftsmanship",
    description: "Every piece is meticulously crafted by skilled artisans using time-honored techniques and premium materials.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "We source responsibly, use eco-friendly materials, and maintain ethical partnerships throughout our supply chain.",
  },
  {
    icon: Heart,
    title: "Timeless Design",
    description: "Our designs transcend trends, creating pieces that become cherished parts of your home for generations.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "From selection to delivery, our team is dedicated to making your furniture journey exceptional.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80"
            alt="Luxury furniture showroom"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Our <span className="text-gradient-gold">Story</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              For over two decades, LUXE has been redefining what it means to live beautifully. 
              We believe your home should be a reflection of your finest self.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80"
                alt="Artisan crafting furniture"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold mb-6">
                Where <span className="text-gradient-gold">Passion</span> Meets Precision
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2003 by designer Maria Chen, LUXE began as a small workshop 
                  in Brooklyn with a singular vision: to create furniture that transforms 
                  houses into homes.
                </p>
                <p>
                  Today, we've grown into a global brand while staying true to our roots. 
                  Each piece in our collection still passes through the hands of master 
                  craftspeople who share our obsession with quality and detail.
                </p>
                <p>
                  We don't just make furniture—we create the backdrop for life's most 
                  precious moments. From the sofa where you'll share stories with loved 
                  ones to the dining table that will host generations of celebrations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif font-bold mb-4">
              Our <span className="text-gradient-gold">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              The principles that guide everything we create
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-gradient-card border border-border/50 text-center group hover:border-gold/30 transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-colors">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Transform <span className="text-gradient-gold">Your Space?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Discover our curated collection of premium furniture and start creating 
              the home you've always dreamed of.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/shop">
                Explore Collection
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
