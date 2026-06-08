import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Truck,
  PackageCheck,
  Receipt,
  BarChart3,
  Settings,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Bell,
  Search,
  Warehouse,
  Moon,
  Sun,
} from 'lucide-react';
import { PageContainer } from '../components/Layout';
import VoiceAssistant from '../components/VoiceAssistant';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('wms_theme') === 'dark');
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Inventory', href: '/inventory', icon: Package },
    { name: 'Orders', href: '/orders', icon: ShoppingCart },
    { name: 'Sellers', href: '/sellers', icon: Users },
    { name: 'Dispatch', href: '/dispatch', icon: Truck },
    { name: 'Packing', href: '/packing', icon: PackageCheck },
    { name: 'Billing', href: '/billing', icon: Receipt },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('wms_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100 font-sans transition-colors duration-500">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside 
        initial={false}
        animate={{ 
          width: collapsed ? 80 : 280,
          x: sidebarOpen ? 0 : (window.innerWidth < 1024 ? -280 : 0)
        }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className={`
          sidebar-shell fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-slate-200/50 bg-white/80
          dark:border-slate-800/50 dark:bg-slate-950/80 shadow-2xl backdrop-blur-2xl
        `}
      >
        <div className="relative flex h-20 items-center gap-3 border-b border-slate-200/50 dark:border-slate-800/50 px-5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 shadow-glow">
            <Warehouse className="h-5 w-5 text-white" />
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="min-w-0"
              >
                <p className="truncate bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-300 bg-clip-text text-lg font-black tracking-tight text-transparent">WMSPro</p>
                <p className="truncate text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Enterprise</p>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-6 custom-scrollbar">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                title={collapsed ? item.name : undefined}
                className="relative block"
              >
                <motion.div
                  className={`
                    group flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold
                    transition-colors duration-200
                    ${active 
                      ? 'text-indigo-600 dark:text-indigo-400' 
                      : 'text-slate-500 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100'}
                    ${collapsed ? 'justify-center' : ''}
                  `}
                  whileHover={{ scale: active ? 1 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-xl bg-indigo-50/80 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 shadow-sm"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                  <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${active ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 shadow-sm' : ''}`}>
                    <item.icon className="h-4 w-4" />
                  </span>
                  <AnimatePresence mode="wait">
                    {!collapsed && (
                      <motion.span 
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="relative z-10 whitespace-nowrap"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-200/50 dark:border-slate-800/50 p-4">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="mb-4 hidden w-full items-center justify-center rounded-xl border border-slate-200/50 bg-slate-50 px-3 py-2 text-xs font-bold uppercase tracking-widest text-slate-500 transition hover:bg-slate-100 dark:border-slate-800/50 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 lg:flex"
          >
            {collapsed ? 'Expand' : 'Collapse'}
          </button>
          
          <div className={`flex items-center rounded-xl border border-slate-200/50 bg-white/50 p-2 shadow-sm dark:border-slate-800/50 dark:bg-slate-900/50 backdrop-blur-md ${collapsed ? 'justify-center' : ''}`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 shadow-md">
              <span className="text-white font-bold text-xs">JD</span>
            </div>
            {!collapsed && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="ml-3 min-w-0 flex-1"
              >
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">John Doe</p>
                <p className="truncate text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Admin</p>
              </motion.div>
            )}
            {!collapsed && (
              <button
                onClick={handleLogout}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200/50 bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50 dark:border-slate-800/50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 ${collapsed ? 'px-2' : ''}`}
          >
            <motion.div animate={{ rotate: darkMode ? 180 : 0 }}>
              {darkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
            </motion.div>
            {!collapsed && (darkMode ? 'Light Mode' : 'Dark Mode')}
          </button>
        </div>
      </motion.aside>

      <motion.div 
        animate={{ paddingLeft: window.innerWidth >= 1024 ? (collapsed ? 80 : 280) : 0 }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className="transition-all duration-300 ease-out"
      >
        <header className="sticky top-0 z-30 border-b border-slate-200/50 bg-white/70 shadow-sm backdrop-blur-2xl dark:border-slate-800/50 dark:bg-slate-950/70">
          <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="hidden min-w-0 flex-1 md:block max-w-xl">
              <div className="relative group">
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-0 blur transition duration-500 group-focus-within:opacity-30 dark:group-focus-within:opacity-40"></div>
                <div className="relative flex items-center">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors duration-300 group-focus-within:text-indigo-500 dark:text-slate-500 dark:group-focus-within:text-indigo-400" />
                  <input
                    type="text"
                    placeholder="Search orders, products..."
                    className="peer h-10 w-full rounded-xl border border-slate-200/80 bg-slate-50/50 pl-10 pr-12 text-sm text-slate-900 outline-none transition-all duration-300 hover:bg-slate-100/50 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800/80 dark:bg-slate-900/50 dark:text-slate-100 dark:hover:bg-slate-800/50 dark:focus:border-indigo-500/50 dark:focus:bg-slate-900"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 opacity-100 transition-opacity peer-focus:opacity-0 dark:border-slate-700 dark:bg-slate-800">
                    <span className="text-xs">⌘</span>K
                  </div>
                </div>
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2 sm:gap-4">
              <button className="relative rounded-xl border border-slate-200/50 bg-white p-2.5 text-slate-500 shadow-sm transition hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-800/50 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400">
                <Bell className="h-5 w-5" />
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900"></span>
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200/50 bg-white p-1.5 pr-3 shadow-sm transition hover:bg-slate-50 dark:border-slate-800/50 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400">JD</span>
                  <span className="hidden text-sm font-semibold text-slate-700 dark:text-slate-200 sm:inline">John</span>
                  <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200/50 bg-white/90 p-2 shadow-xl backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/90"
                    >
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-200 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main className="relative min-h-[calc(100vh-72px)] overflow-hidden p-4 md:p-6 lg:p-8">
          <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-500/5" />
          <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] translate-x-1/3 rounded-full bg-purple-500/10 blur-[100px] dark:bg-purple-500/5" />
          
          <div className="mx-auto max-w-[1600px] relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {children || <Outlet />}
              </motion.div>
            </AnimatePresence>
          </div>
          <VoiceAssistant />
        </main>
      </motion.div>
    </div>
  );
};

export default DashboardLayout;
