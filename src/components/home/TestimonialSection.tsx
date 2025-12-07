import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Interior Designer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    content: "The quality of LUXE furniture is unmatched. Every piece I've purchased has exceeded my expectations. My clients are always impressed.",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    role: "Architect",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
    content: "From the seamless ordering process to the white-glove delivery, LUXE delivers a premium experience that matches their exceptional products.",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    role: "Homeowner",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    content: "My living room transformation is complete thanks to LUXE. The velvet sectional is the centerpiece everyone asks about. Worth every penny.",
    rating: 5,
  },
];

export function TestimonialSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-charcoal to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            What Our <span className="text-gradient-gold">Customers</span> Say
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Join thousands of satisfied customers who've transformed their spaces with LUXE
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-gradient-card border border-border/50 relative group hover:border-gold/30 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/20" />
              
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold/30"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
