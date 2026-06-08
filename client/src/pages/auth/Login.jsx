import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, reset } from '../../features/auth/authSlice';
import { Package, Eye, EyeOff, Loader2, AlertCircle, ShieldCheck, Truck, Boxes } from 'lucide-react';
import Input from '../../components/ui/Input';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isLoading, isError, message } = useSelector((s) => s.auth);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (user) navigate('/dashboard');
    dispatch(reset());
  }, [user, navigate, dispatch]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <div className="auth-shell text-white">
      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-10 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <div className="hidden space-y-8 lg:block">
          <div className="max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-sm font-semibold text-cyan-100">
              <ShieldCheck size={16} />
              Enterprise warehouse control
            </div>
            <h2 className="text-5xl font-black leading-tight tracking-tight">
              Fulfillment operations with real-time clarity.
            </h2>
            <p className="text-base leading-7 text-slate-300">
              Manage inventory, packing, dispatch, sellers, billing, and order flow from one secure operations dashboard.
            </p>
          </div>
          <div className="grid max-w-xl grid-cols-2 gap-4">
            {[
              { label: 'Live inventory', value: '99.9%', icon: Boxes },
              { label: 'Dispatch ready', value: '24/7', icon: Truck },
            ].map((item) => (
              <div key={item.label} className="auth-card animate-soft-float rounded-lg p-5">
                <item.icon className="h-6 w-6 text-cyan-300" />
                <p className="mt-5 text-3xl font-black">{item.value}</p>
                <p className="mt-1 text-sm text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="auth-card mx-auto w-full max-w-md space-y-8 rounded-lg p-8">
          <div className="space-y-3 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-xl shadow-cyan-500/20">
              <Package size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight">WMS<span className="text-cyan-400">Pro</span></h1>
              <p className="mt-2 text-sm text-slate-300">Fulfillment Center Management</p>
            </div>
          </div>

          {isError && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
              <div className="flex items-start gap-2">
                <AlertCircle size={18} />
                <p>{message}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email address"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@example.com"
            />

            <div className="relative">
              <Input
                label="Password"
                name="password"
                type={showPass ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-9 text-slate-400 transition hover:text-indigo-500 z-20"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? <><Loader2 size={18} className="animate-spin" /> Signing in...</> : 'Sign in'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400">
            Need an account?{' '}
            <Link to="/register" className="font-semibold text-cyan-400 transition hover:text-cyan-300">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
