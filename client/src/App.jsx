import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import InventoryList from './pages/inventory/InventoryList';
import SellerList from './pages/sellers/SellerList';
import OrderList from './pages/orders/OrderList';
import PackingModule from './pages/orders/PackingModule';
import DispatchList from './pages/dispatch/DispatchList';
import Billing from './pages/billing/Billing';
import Settings from './pages/settings/Settings';
import NewProduct from './pages/inventory/NewProduct';
import NewOrder from './pages/orders/NewOrder';
import NewSeller from './pages/sellers/NewSeller';
import NewDispatch from './pages/dispatch/NewDispatch';
import NewInvoice from './pages/billing/NewInvoice';
import Reports from './pages/reports/Reports';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes Wrapper */}
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="inventory" element={<InventoryList />} />
        <Route path="inventory/new" element={<NewProduct />} />
        <Route path="sellers" element={<SellerList />} />
        <Route path="sellers/new" element={<NewSeller />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="orders/new" element={<NewOrder />} />
        <Route path="packing" element={<PackingModule />} />
        <Route path="dispatch" element={<DispatchList />} />
        <Route path="dispatch/new" element={<NewDispatch />} />
        <Route path="billing" element={<Billing />} />
        <Route path="billing/new" element={<NewInvoice />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
