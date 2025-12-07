import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, Heart, LogOut, ChevronRight, Truck, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { format } from 'date-fns';

const statusIcons = {
  pending: Clock,
  processing: Package,
  shipped: Truck,
  delivered: CheckCircle,
};

const statusColors = {
  pending: 'bg-yellow-500/10 text-yellow-500',
  processing: 'bg-blue-500/10 text-blue-500',
  shipped: 'bg-purple-500/10 text-purple-500',
  delivered: 'bg-green-500/10 text-green-500',
};

export default function Account() {
  const navigate = useNavigate();
  const { user, orders, logout, isLoading } = useAuth();
  const { items: wishlistItems } = useWishlist();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-gold border-t-transparent rounded-full" />
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-copper flex items-center justify-center text-2xl font-serif font-bold text-navy">
                {(user.firstName?.charAt(0) || user.email.charAt(0)).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold">
                  {user.firstName && user.lastName 
                    ? `${user.firstName} ${user.lastName}` 
                    : user.email}
                </h1>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12"
          >
            <div className="p-6 rounded-xl bg-gradient-card border border-border/50 text-center">
              <Package className="w-8 h-8 mx-auto mb-2 text-gold" />
              <div className="text-2xl font-serif font-bold">{orders.length}</div>
              <div className="text-sm text-muted-foreground">Orders</div>
            </div>
            <div className="p-6 rounded-xl bg-gradient-card border border-border/50 text-center">
              <Heart className="w-8 h-8 mx-auto mb-2 text-gold" />
              <div className="text-2xl font-serif font-bold">{wishlistItems.length}</div>
              <div className="text-sm text-muted-foreground">Wishlist Items</div>
            </div>
            <div className="hidden md:block p-6 rounded-xl bg-gradient-card border border-border/50 text-center">
              <User className="w-8 h-8 mx-auto mb-2 text-gold" />
              <div className="text-2xl font-serif font-bold">Gold</div>
              <div className="text-sm text-muted-foreground">Member Status</div>
            </div>
          </motion.div>

          {/* Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-serif font-bold">
                Your <span className="text-gradient-gold">Orders</span>
              </h2>
              {orders.length > 0 && (
                <Link to="/shop" className="text-sm text-gold hover:underline flex items-center gap-1">
                  Continue Shopping <ChevronRight className="w-4 h-4" />
                </Link>
              )}
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-16 rounded-xl bg-gradient-card border border-border/50">
                <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
                <h3 className="text-xl font-serif mb-2">No orders yet</h3>
                <p className="text-muted-foreground mb-6">
                  When you place an order, it will appear here
                </p>
                <Button variant="gold" asChild>
                  <Link to="/shop">Start Shopping</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order, index) => {
                  const StatusIcon = statusIcons[order.orderStatus];
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      className="p-6 rounded-xl bg-gradient-card border border-border/50"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-mono text-sm text-muted-foreground">
                              {order.id}
                            </span>
                            <Badge className={statusColors[order.orderStatus]}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Placed on {format(new Date(order.createdAt), 'MMMM d, yyyy')}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-xl font-serif font-bold text-gold">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-3 overflow-x-auto pb-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 pt-4 border-t border-border/50 text-sm text-muted-foreground">
                        <p>
                          Shipping to: {order.shippingAddress.name}, {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
