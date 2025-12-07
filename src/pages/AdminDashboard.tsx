import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Package, Users, DollarSign, ShoppingCart } from 'lucide-react';
import { analyticsAPI, productAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductManagement } from '@/components/products/ProductManagement';
import { useNavigate } from 'react-router-dom';

interface SalesData {
  totalSales: { revenue: number; orders: number };
  todaySales: { revenue: number; orders: number };
  weekSales: { revenue: number; orders: number };
  monthSales: { revenue: number; orders: number };
  lastMonthSales: { revenue: number; orders: number };
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [salesData, setSalesData] = useState<SalesData | null>(null);
  const [revenueChart, setRevenueChart] = useState<any[]>([]);
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [userStats, setUserStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [sales, revenue, products, users]: any = await Promise.all([
        analyticsAPI.getSalesAnalytics(),
        analyticsAPI.getRevenueChart(30),
        analyticsAPI.getTopProducts(5),
        analyticsAPI.getUserStats(),
      ]);

      if (sales.success) setSalesData(sales.data);
      if (revenue.success) setRevenueChart(revenue.data);
      if (products.success) setTopProducts(products.data);
      if (users.success) setUserStats(users.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Revenue',
      value: `₹${salesData?.totalSales.revenue.toLocaleString('en-IN') || 0}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-500',
    },
    {
      title: 'Total Orders',
      value: salesData?.totalSales.orders || 0,
      change: '+8.2%',
      icon: ShoppingCart,
      color: 'text-blue-500',
    },
    {
      title: 'Total Users',
      value: userStats?.totalUsers || 0,
      change: '+15.3%',
      icon: Users,
      color: 'text-purple-500',
    },
    {
      title: 'Total Products',
      value: '12',
      change: '+2',
      icon: Package,
      color: 'text-orange-500',
    },
  ];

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

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="products">Product Management</TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="space-y-6">

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-card border border-border/50 rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-background ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-green-500">{stat.change}</span>
              </div>
              <h3 className="text-sm text-muted-foreground mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-card border border-border/50 rounded-xl p-6"
          >
            <h3 className="text-xl font-serif font-semibold mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gold" />
              Revenue Trend (Last 30 Days)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid #c9a962' }}
                  labelStyle={{ color: '#c9a962' }}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#c9a962" strokeWidth={2} name="Revenue (₹)" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Orders Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-card border border-border/50 rounded-xl p-6"
          >
            <h3 className="text-xl font-serif font-semibold mb-6">Orders Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid #c9a962' }}
                  labelStyle={{ color: '#c9a962' }}
                />
                <Legend />
                <Bar dataKey="orders" fill="#c9a962" name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Top Products and Quick Actions */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Top Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2 bg-gradient-card border border-border/50 rounded-xl p-6"
          >
            <h3 className="text-xl font-serif font-semibold mb-6">Top Selling Products</h3>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product._id}
                  className="flex items-center gap-4 p-4 rounded-lg bg-background/50 border border-border/30"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center font-bold text-gold">
                    #{index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{product.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {product.totalQuantity} units sold
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gold">
                      ₹{product.totalRevenue.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-muted-foreground">Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-card border border-border/50 rounded-xl p-6"
          >
            <h3 className="text-xl font-serif font-semibold mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => navigate('/admin/products')}
              >
                <Package className="w-4 h-4 mr-2" />
                Manage Products
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => navigate('/admin/orders')}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                View Orders
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => navigate('/admin/users')}
              >
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </Button>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="font-semibold mb-4">User Statistics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Users:</span>
                  <span className="font-semibold">{userStats?.totalUsers || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Verified:</span>
                  <span className="font-semibold">{userStats?.verifiedUsers || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Admins:</span>
                  <span className="font-semibold">{userStats?.roleStats?.admin || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Staff:</span>
                  <span className="font-semibold">{userStats?.roleStats?.staff || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customers:</span>
                  <span className="font-semibold">{userStats?.roleStats?.user || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Wholesalers:</span>
                  <span className="font-semibold">{userStats?.roleStats?.wholesaler || 0}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sales Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 bg-gradient-card border border-border/50 rounded-xl p-6"
        >
          <h3 className="text-xl font-serif font-semibold mb-6">Sales Comparison</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Today</p>
              <p className="text-2xl font-bold text-gold">₹{salesData?.todaySales.revenue.toLocaleString('en-IN') || 0}</p>
              <p className="text-xs text-muted-foreground">{salesData?.todaySales.orders || 0} orders</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">This Week</p>
              <p className="text-2xl font-bold">₹{salesData?.weekSales.revenue.toLocaleString('en-IN') || 0}</p>
              <p className="text-xs text-muted-foreground">{salesData?.weekSales.orders || 0} orders</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">This Month</p>
              <p className="text-2xl font-bold">₹{salesData?.monthSales.revenue.toLocaleString('en-IN') || 0}</p>
              <p className="text-xs text-muted-foreground">{salesData?.monthSales.orders || 0} orders</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Last Month</p>
              <p className="text-2xl font-bold">₹{salesData?.lastMonthSales.revenue.toLocaleString('en-IN') || 0}</p>
              <p className="text-xs text-muted-foreground">{salesData?.lastMonthSales.orders || 0} orders</p>
            </div>
          </div>
        </motion.div>
          </TabsContent>

          <TabsContent value="products">
            <ProductManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
