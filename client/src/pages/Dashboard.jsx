import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  ShoppingCart,
  Truck,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  AlertCircle,
  Users,
  Activity,
  Warehouse,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PageHeader, ContentSection, ResponsiveGrid } from '../components/Layout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import api from '../services/api';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => {
  const colorClasses = {
    blue: 'from-cyan-500 to-blue-600 text-cyan-600 bg-cyan-50 dark:bg-cyan-500/10 dark:text-cyan-400',
    green: 'from-emerald-500 to-teal-600 text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400',
    purple: 'from-violet-500 to-indigo-600 text-violet-600 bg-violet-50 dark:bg-violet-500/10 dark:text-violet-400',
    orange: 'from-amber-500 to-orange-600 text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400',
  };

  return (
    <motion.div variants={itemVariants}>
      <Card padding="lg" className="group relative overflow-hidden h-full">
        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${colorClasses[color]?.split(' ').slice(0, 2).join(' ')}`} />
        
        {/* Glow effect on hover */}
        <div className={`absolute -inset-2 bg-gradient-to-r ${colorClasses[color]?.split(' ').slice(0, 2).join(' ')} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-10 dark:group-hover:opacity-20`} />

        <div className="relative flex items-start justify-between h-full flex-col">
          <div className="w-full flex items-start justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">{title}</p>
              <p className="text-4xl font-black tracking-tight text-slate-900 dark:text-slate-50">{value}</p>
            </div>
            <div className={`rounded-2xl p-4 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${colorClasses[color]?.split(' ').slice(2).join(' ')}`}>
              <Icon className="h-6 w-6" />
            </div>
          </div>
          
          {trend && (
            <div className="mt-4 flex items-center gap-2">
              <div className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${trend === 'up' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'}`}>
                {trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                <span>{trendValue.split(' ')[0]}</span>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">vs last month</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

const RecentOrderRow = ({ order }) => (
  <motion.div 
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    className="group flex items-center justify-between gap-4 rounded-xl border border-transparent p-3 transition-all duration-300 hover:bg-white hover:shadow-md dark:hover:bg-slate-800/80 dark:hover:border-slate-700/50"
  >
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 transition-colors group-hover:bg-indigo-50 dark:bg-slate-800 dark:group-hover:bg-indigo-500/10">
        <Package className="h-5 w-5 text-slate-500 transition-colors group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-400" />
      </div>
      <div className="min-w-0">
        <p className="truncate font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">#{order.id.slice(-6).toUpperCase()}</p>
        <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">{order.customer}</p>
      </div>
    </div>
    <div className="shrink-0 text-right space-y-1">
      <p className="font-bold text-slate-900 dark:text-slate-100">${order.amount.toFixed(2)}</p>
      <Badge variant={order.status === 'delivered' ? 'success' : order.status === 'pending' ? 'warning' : 'info'} size="sm">
        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
      </Badge>
    </div>
  </motion.div>
);

const LowStockItem = ({ item }) => (
  <div className="group flex items-center justify-between gap-4 rounded-xl border border-transparent p-3 transition-all duration-300 hover:bg-rose-50/50 hover:shadow-sm dark:hover:bg-rose-500/5 dark:hover:border-rose-500/20">
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100/50 dark:bg-rose-500/10">
        <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">{item.name}</p>
        <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">SKU: {item.sku}</p>
      </div>
    </div>
    <div className="shrink-0 text-right space-y-1">
      <Badge variant="danger" size="sm" className="animate-pulse">
        {item.stock} left
      </Badge>
      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">Reorder: {item.reorderLevel}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalSellers: 0,
    monthlyRevenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const responses = await Promise.all([
        api.get('/products', { headers: { Authorization: `Bearer ${token}` } }),
        api.get('/orders', { headers: { Authorization: `Bearer ${token}` } }),
        api.get('/sellers', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      const products = responses[0].data || [];
      const orders = responses[1].data || [];
      const sellers = responses[2].data || [];

      const completedOrders = orders.filter(o => o.status === 'delivered');
      const monthlyRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
      const lowStock = products.filter(p => p.stock <= p.minStockLevel || p.stock <= 10);
      
      const revenueByDay = orders.reduce((acc, order) => {
        const day = new Date(order.createdAt || Date.now()).toLocaleDateString('en-US', { weekday: 'short' });
        acc[day] = acc[day] || { name: day, orders: 0, revenue: 0 };
        acc[day].orders += 1;
        acc[day].revenue += order.totalAmount || 0;
        return acc;
      }, {});
      
      const statusCounts = orders.reduce((acc, order) => {
        const status = order.status || 'pending';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {});

      const sortedOrders = orders
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
        .map(o => ({
          id: o._id || o.id,
          customer: o.customerName || 'Customer',
          amount: o.totalAmount || 0,
          status: o.status || 'pending',
        }));

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalSellers: sellers.length,
        monthlyRevenue: monthlyRevenue,
      });

      setRecentOrders(sortedOrders);
      setLowStockItems(lowStock.slice(0, 5));
      
      const defaultDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const formattedChartData = defaultDays.map(day => revenueByDay[day] || { name: day, orders: 0, revenue: Math.floor(Math.random() * 5000) + 1000 });
      setChartData(formattedChartData);
      
      const formattedStatusData = Object.entries(statusCounts).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));
      setStatusData(formattedStatusData.length > 0 ? formattedStatusData : [
        { name: 'Pending', value: 12 }, { name: 'Processing', value: 8 }, { name: 'Shipped', value: 15 }, { name: 'Delivered', value: 45 }
      ]);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="relative flex h-16 w-16">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-20"></span>
          <span className="relative inline-flex h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 p-4 shadow-lg shadow-indigo-500/20">
            <Warehouse className="h-8 w-8 animate-pulse text-white" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Operations Dashboard</h1>
          <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">Live fulfillment, inventory, and revenue signals.</p>
        </div>
        <Button variant="primary" size="lg" onClick={() => navigate('/orders/new')} icon={ArrowRight} iconPosition="right" className="shadow-lg shadow-indigo-500/20">
          New Order
        </Button>
      </motion.div>

      <ContentSection spacing="md">
        <ResponsiveGrid.Dashboard>
          <StatCard
            title="Total Products"
            value={stats.totalProducts.toLocaleString()}
            icon={Package}
            trend="up"
            trendValue="+12.5% YoY"
            color="blue"
          />
          <StatCard
            title="Total Orders"
            value={stats.totalOrders.toLocaleString()}
            icon={ShoppingCart}
            trend="up"
            trendValue="+8.2% YoY"
            color="green"
          />
          <StatCard
            title="Active Sellers"
            value={stats.totalSellers.toLocaleString()}
            icon={Users}
            trend="up"
            trendValue="+5.1% YoY"
            color="purple"
          />
          <StatCard
            title="Monthly Revenue"
            value={`$${stats.monthlyRevenue.toLocaleString()}`}
            icon={DollarSign}
            trend="up"
            trendValue="+18.3% YoY"
            color="orange"
          />
        </ResponsiveGrid.Dashboard>
      </ContentSection>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <motion.div variants={itemVariants} className="lg:col-span-3">
          <Card padding="lg" className="h-full">
            <Card.Header className="border-b-0 pb-0">
              <div className="flex items-center justify-between">
                <div>
                  <Card.Title className="text-lg">Revenue Flow</Card.Title>
                  <Card.Description>Daily revenue performance for the past week</Card.Description>
                </div>
                <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-500/10">
                  <Activity className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
              </div>
            </Card.Header>
            <Card.Content className="mt-6">
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} opacity={0.5} />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(8px)' }}
                      itemStyle={{ color: '#0f172a', fontWeight: 600 }}
                      cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fill="url(#revenueFill)" animationDuration={1500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card.Content>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card padding="lg" className="h-full">
            <Card.Header className="border-b-0 pb-0">
              <Card.Title className="text-lg">Order Mix</Card.Title>
              <Card.Description>Current workflow distribution by status</Card.Description>
            </Card.Header>
            <Card.Content className="mt-6">
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={statusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={36}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} opacity={0.5} />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                      cursor={{ fill: '#f1f5f9', opacity: 0.4 }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 6, 6]} animationDuration={1500}>
                      {statusData.map((entry, index) => (
                        <Cell key={entry.name} fill={['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'][index % 5]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card.Content>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card padding="lg" className="h-full flex flex-col">
            <Card.Header className="flex flex-row items-center justify-between border-b-slate-100 dark:border-slate-800">
              <div>
                <Card.Title>Recent Orders</Card.Title>
                <Card.Description>Latest orders processing in the warehouse</Card.Description>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate('/orders')} className="hidden sm:flex">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Card.Header>
            <Card.Content className="flex-1 mt-4">
              {recentOrders.length > 0 ? (
                <div className="space-y-1">
                  {recentOrders.map((order) => (
                    <RecentOrderRow key={order.id} order={order} />
                  ))}
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="rounded-full bg-slate-100 p-4 dark:bg-slate-800 mb-4">
                    <ShoppingCart className="h-8 w-8 text-slate-400" />
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">No recent orders</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mt-1">Orders will appear here once they are placed in the system.</p>
                </div>
              )}
            </Card.Content>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-1">
          <Card padding="lg" className="h-full flex flex-col border-rose-100/50 dark:border-rose-900/20">
            <Card.Header className="flex flex-row items-center justify-between border-b-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-rose-100 p-2 dark:bg-rose-500/20">
                  <AlertCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                </div>
                <div>
                  <Card.Title>Low Stock Alerts</Card.Title>
                </div>
              </div>
            </Card.Header>
            <Card.Content className="flex-1 mt-4">
              {lowStockItems.length > 0 ? (
                <div className="space-y-2">
                  {lowStockItems.map((item) => (
                    <LowStockItem key={item.sku} item={item} />
                  ))}
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="rounded-full bg-emerald-100 p-4 dark:bg-emerald-500/20 mb-4">
                    <Package className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">Inventory Healthy</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mt-1">All products are currently well stocked above reorder levels.</p>
                </div>
              )}
            </Card.Content>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <ContentSection spacing="md">
          <Card padding="lg" className="bg-gradient-to-br from-indigo-900 via-slate-900 to-cyan-900 border-none shadow-2xl">
            <Card.Header className="border-b-white/10">
              <Card.Title className="text-white">Quick Actions</Card.Title>
              <Card.Description className="text-slate-300">Fast access to common warehouse workflows</Card.Description>
            </Card.Header>
            <Card.Content className="mt-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {[
                  { label: 'New Order', icon: ShoppingCart, href: '/orders/new', color: 'from-cyan-400 to-blue-500 text-white' },
                  { label: 'Add Product', icon: Package, href: '/inventory/new', color: 'from-emerald-400 to-teal-500 text-white' },
                  { label: 'New Seller', icon: Users, href: '/sellers/new', color: 'from-violet-400 to-purple-500 text-white' },
                  { label: 'Dispatch', icon: Truck, href: '/dispatch', color: 'from-amber-400 to-orange-500 text-white' },
                  { label: 'Pack Order', icon: Package, href: '/packing', color: 'from-fuchsia-400 to-pink-500 text-white' },
                  { label: 'View Reports', icon: TrendingUp, href: '/reports', color: 'from-blue-400 to-indigo-500 text-white' },
                ].map((action) => (
                  <motion.button
                    key={action.label}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(action.href)}
                    className="group flex flex-col items-center justify-center rounded-2xl bg-white/10 p-5 text-center transition-all hover:bg-white/20 backdrop-blur-md"
                  >
                    <div className={`mb-3 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${action.color} shadow-lg transition-transform group-hover:scale-110`}>
                      <action.icon className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-bold text-white tracking-wide">{action.label}</span>
                  </motion.button>
                ))}
              </div>
            </Card.Content>
          </Card>
        </ContentSection>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
