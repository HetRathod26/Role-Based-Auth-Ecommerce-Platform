import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, Check, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/hooks/use-toast';

export default function Checkout() {
  const navigate = useNavigate();
  const { state, cartTotal, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  // Wholesaler logic: Minimum purchase ₹2,00,000, Mumbai free shipping
  const isWholesaler = user?.role === 'wholesaler';
  const WHOLESALER_MINIMUM = 200000;
  const isMumbai = formData.city.toLowerCase().includes('mumbai');
  
  // Calculate shipping based on role and location
  let shipping = 0;
  if (isWholesaler) {
    shipping = isMumbai ? 0 : 500; // Free for Mumbai, ₹500 for others
  } else {
    shipping = cartTotal >= 999 ? 0 : 99;
  }
  
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Wholesaler minimum purchase validation
    if (isWholesaler && cartTotal < WHOLESALER_MINIMUM) {
      toast({
        title: "Minimum Order Not Met",
        description: `Wholesalers must order a minimum of ₹${WHOLESALER_MINIMUM.toLocaleString('en-IN')}. Current total: ₹${cartTotal.toLocaleString('en-IN')}`,
        variant: "destructive",
      });
      return;
    }
    
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Add order if user is logged in
    if (user) {
      const result = await addOrder({
        items: state.items.map(item => ({
          productId: (item.product as any)._id || item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.images[0],
        })),
        subtotal: cartTotal,
        shipping,
        tax,
        total,
        shippingAddress: {
          name: `${formData.firstName} ${formData.lastName}`,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
        },
        isWholesaleOrder: isWholesaler,
      });
      
      if (!result.success) {
        toast({
          title: "Order Failed",
          description: result.message || "Failed to create order",
          variant: "destructive",
        });
        setIsProcessing(false);
        return;
      }
    }

    clearCart();
    setIsProcessing(false);
    
    toast({
      title: "Order placed successfully!",
      description: "Thank you for your purchase. You will receive a confirmation email shortly.",
    });

    navigate(user ? '/account' : '/');
  };

  if (state.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-serif font-bold mb-8"
        >
          <span className="text-gradient-gold">Checkout</span>
        </motion.h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-xl bg-gradient-card border border-border/50"
              >
                <h2 className="text-xl font-serif font-semibold mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Shipping */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="p-6 rounded-xl bg-gradient-card border border-border/50"
              >
                <div className="flex items-center gap-2 mb-6">
                  <Truck className="w-5 h-5 text-gold" />
                  <h2 className="text-xl font-serif font-semibold">Shipping Address</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="zip">ZIP</Label>
                      <Input
                        id="zip"
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Payment */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-6 rounded-xl bg-gradient-card border border-border/50"
              >
                <div className="flex items-center gap-2 mb-6">
                  <CreditCard className="w-5 h-5 text-gold" />
                  <h2 className="text-xl font-serif font-semibold">Payment</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      placeholder="4242 4242 4242 4242"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        name="expiry"
                        placeholder="MM/YY"
                        value={formData.expiry}
                        onChange={handleInputChange}
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvc">CVC</Label>
                      <Input
                        id="cvc"
                        name="cvc"
                        placeholder="123"
                        value={formData.cvc}
                        onChange={handleInputChange}
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="p-6 rounded-xl bg-gradient-card border border-border/50 sticky top-28">
                <h2 className="text-xl font-serif font-semibold mb-6">Order Summary</h2>
                
                {/* Wholesaler Minimum Notice */}
                {isWholesaler && (
                  <div className={`mb-4 p-3 rounded-lg border ${
                    cartTotal >= WHOLESALER_MINIMUM 
                      ? 'bg-green-500/10 border-green-500/30 text-green-600' 
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-600'
                  }`}>
                    <div className="text-xs font-medium">
                      {cartTotal >= WHOLESALER_MINIMUM ? (
                        <>✓ Minimum order requirement met</>
                      ) : (
                        <>Minimum: ₹{WHOLESALER_MINIMUM.toLocaleString('en-IN')}</>
                      )}
                    </div>
                    <div className="text-xs mt-1 opacity-80">
                      {cartTotal >= WHOLESALER_MINIMUM ? (
                        <>Free shipping in Mumbai</>
                      ) : (
                        <>Add ₹{(WHOLESALER_MINIMUM - cartTotal).toLocaleString('en-IN')} more</>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="space-y-4 mb-6">
                  {state.items.map((item, index) => (
                    <div key={`checkout-item-${item.product.id}-${index}`} className="flex gap-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm text-gold">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 text-sm border-t border-border pt-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3">
                    <span className="font-semibold">Total</span>
                    <span className="text-2xl font-serif font-bold text-gold">
                      ₹{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  className="w-full mt-6"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Place Order
                    </>
                  )}
                </Button>

                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                  <Lock className="w-3 h-3" />
                  <span>Secured by 256-bit SSL encryption</span>
                </div>
              </div>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
