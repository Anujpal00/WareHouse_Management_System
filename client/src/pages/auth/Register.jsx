import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, reset } from '../../features/auth/authSlice';
import { Package, Loader2, AlertCircle, CheckCircle2, ShieldCheck, Users, Boxes } from 'lucide-react';
import Input from '../../components/ui/Input';

const ROLES = [
  { value: 'InventoryStaff', label: 'Inventory Staff' },
  { value: 'PackingStaff', label: 'Packing Staff' },
  { value: 'DispatchStaff', label: 'Dispatch Staff' },
  { value: 'Seller', label: 'Seller' },
  { value: 'Manager', label: 'Warehouse Manager' },
];

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, isError, isSuccess, message } = useSelector((s) => s.auth);

  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'InventoryStaff' });

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => navigate('/login'), 1500);
      return () => clearTimeout(timer);
    }
    return () => {
      dispatch(reset());
    };
  }, [isSuccess, navigate, dispatch]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(formData));
  };

  return (
    <div className="auth-shell text-white">
      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-10 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <div className="hidden space-y-8 lg:block">
          <div className="max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-sm font-semibold text-cyan-100">
              <ShieldCheck size={16} />
              Role-based warehouse access
            </div>
            <h2 className="text-5xl font-black leading-tight tracking-tight">
              Invite every operations team into one workflow.
            </h2>
            <p className="text-base leading-7 text-slate-300">
              Create accounts for inventory, packing, dispatch, seller, and manager roles with a focused WMS experience.
            </p>
          </div>
          <div className="grid max-w-xl grid-cols-2 gap-4">
            {[
              { label: 'Operational roles', value: '5+', icon: Users },
              { label: 'Warehouse modules', value: '8', icon: Boxes },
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
              <p className="mt-2 text-sm text-slate-300">Create your account</p>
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

          {isSuccess && (
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              <div className="flex items-start gap-2">
                <CheckCircle2 size={18} />
                <p>Account created! Redirecting to login...</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Full Name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
            <Input
              label="Email address"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
            />
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-200">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                {ROLES.map((role) => (
                  <option key={role.value} value={role.value} className="bg-slate-950 text-slate-100">
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading || isSuccess}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? <><Loader2 size={18} className="animate-spin" /> Creating account...</> : 'Register'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-cyan-400 transition hover:text-cyan-300">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
