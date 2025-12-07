import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: "What is your shipping policy?",
    answer: "We offer free shipping on all orders over ₹9,999. Standard delivery takes 5-7 business days, while express delivery is available for 2-3 business days at an additional cost. All furniture is carefully packaged and insured during transit."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day hassle-free return policy. If you're not completely satisfied with your purchase, you can return it within 30 days of delivery for a full refund. Items must be in original condition with all packaging intact. Please contact our support team to initiate a return."
  },
  {
    question: "Do you offer a warranty on your furniture?",
    answer: "Yes! All LUXE furniture comes with a comprehensive 5-year warranty covering manufacturing defects and structural issues. This warranty ensures your investment is protected and demonstrates our commitment to quality craftsmanship."
  },
  {
    question: "How do I care for and maintain my furniture?",
    answer: "Each piece comes with specific care instructions. Generally, we recommend dusting regularly with a soft cloth, avoiding direct sunlight, and using appropriate cleaning products for the material. For leather, use leather conditioner every 6 months. For wood, use furniture polish as needed. Detailed care guides are included with your purchase."
  },
  {
    question: "Can I customize furniture pieces?",
    answer: "Yes! Many of our furniture pieces can be customized in terms of fabric, color, and finish. Contact our design team at 7211036294 or visit our showroom to discuss customization options. Custom orders typically require 6-8 weeks for production and delivery."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[300px] overflow-hidden bg-gradient-to-br from-charcoal via-background to-charcoal"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-20 -right-20 w-96 h-96 bg-gold/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        <div className="absolute inset-0 bg-[linear-gradient(rgba(201,169,98,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(201,169,98,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        <div className="container mx-auto px-4 h-full flex flex-col justify-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-4"
          >
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl"
          >
            Find answers to common questions about our products, shipping, returns, and more.
          </motion.p>
        </div>
      </motion.div>

      {/* FAQ Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-border rounded-lg overflow-hidden bg-card"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold pr-8">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-gold flex-shrink-0" />
                  </motion.div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 text-muted-foreground">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 p-8 rounded-lg bg-gradient-to-br from-gold/10 to-copper/10 border border-gold/20"
          >
            <h3 className="text-2xl font-serif font-bold mb-3">Still have questions?</h3>
            <p className="text-muted-foreground mb-4">
              Our customer support team is here to help. Contact us and we'll get back to you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7211036294"
                className="inline-flex items-center justify-center px-6 py-3 bg-gold text-navy font-semibold rounded-lg hover:bg-gold/90 transition-colors"
              >
                Call Us: 7211036294
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
              >
                Visit About Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
