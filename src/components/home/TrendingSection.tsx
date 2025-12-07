import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/ProductCard';
import { productAPI } from '@/lib/api';

export function TrendingSection() {
  const [trendingProducts, setTrendingProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await productAPI.getAllProducts();
        const trending = (response.data || []).filter((p: any) => p.trending);
        setTrendingProducts(trending);
      } catch (error) {
        console.error('Error fetching trending products:', error);
      }
    };
    fetchTrending();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-background to-charcoal">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 mb-4"
            >
              <TrendingUp className="w-4 h-4 text-gold" />
              <span className="text-sm text-gold font-medium">Hot Right Now</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-3">
              Trending <span className="text-gradient-gold">Pieces</span>
            </h2>
            <p className="text-muted-foreground max-w-md">
              Discover what our customers are loving right now. These bestsellers are flying off the shelves.
            </p>
          </div>
          <Button variant="outline" className="group" asChild>
            <Link to="/shop">
              View All Products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
