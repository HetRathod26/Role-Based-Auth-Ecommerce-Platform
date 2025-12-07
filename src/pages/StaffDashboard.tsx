import { motion } from 'framer-motion';
import { ProductManagement } from '@/components/products/ProductManagement';

export default function StaffDashboard() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 mt-2"
        >
          <h1 className="text-5xl font-serif font-bold">
            <span className="text-gradient-gold">LUXE</span> Furniture
          </h1>
        </motion.div>

        <ProductManagement />
      </div>
    </div>
  );
}
