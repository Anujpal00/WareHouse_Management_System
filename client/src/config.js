/**
 * Centralized Configuration for WMS Application
 * All hardcoded values, branding, and settings are defined here
 * Modify this file to customize the application without touching component code
 */

export const config = {
    // Application Branding
    app: {
        name: 'WMSPro',
        tagline: 'Fulfillment OS',
        description: 'Fulfillment Center Management',
        version: '1.0.0',
    },

    // API Configuration
    api: {
        // Base URL for API requests - uses Vite proxy in dev, configure for production
        baseURL: '/api',
        // Socket.io server URL
        socketURL: window.location.origin || 'http://localhost:5000',
        // Timeout for API requests in milliseconds
        timeout: 30000,
    },

    // Storage Keys (localStorage)
    storage: {
        user: 'wms_user',
        theme: 'wms_theme',
        preferences: 'wms_preferences',
    },

    // Navigation Configuration
    navigation: {
        sidebar: [
            { name: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
            { name: 'Inventory', path: '/inventory', icon: 'Package' },
            { name: 'Sellers', path: '/sellers', icon: 'Store' },
            { name: 'Orders', path: '/orders', icon: 'ShoppingCart' },
            { name: 'Packing', path: '/packing', icon: 'Box' },
            { name: 'Dispatch', path: '/dispatch', icon: 'Truck' },
            { name: 'Billing', path: '/billing', icon: 'Receipt' },
            { name: 'Settings', path: '/settings', icon: 'Settings' },
        ],
    },

    // Status Configurations
    status: {
        inventory: {
            Available: { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200' },
            Reserved: { bg: 'bg-cyan-50', text: 'text-cyan-700', ring: 'ring-cyan-200' },
            Damaged: { bg: 'bg-red-50', text: 'text-red-700', ring: 'ring-red-200' },
            Expired: { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200' },
        },
        seller: {
            Active: { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200' },
            Pending: { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200' },
            Suspended: { bg: 'bg-red-50', text: 'text-red-700', ring: 'ring-red-200' },
        },
        order: {
            Received: { bg: 'bg-cyan-50', text: 'text-cyan-700', ring: 'ring-cyan-200' },
            Picking: { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200' },
            Packed: { bg: 'bg-violet-50', text: 'text-violet-700', ring: 'ring-violet-200' },
            ReadyForDispatch: { bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-200' },
            Dispatched: { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200' },
            Delivered: { bg: 'bg-green-50', text: 'text-green-700', ring: 'ring-green-200' },
            Cancelled: { bg: 'bg-red-50', text: 'text-red-700', ring: 'ring-red-200' },
            Returned: { bg: 'bg-slate-100', text: 'text-slate-700', ring: 'ring-slate-200' },
        },
        shipment: {
            ReadyForPickup: { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200' },
            PickedUp: { bg: 'bg-cyan-50', text: 'text-cyan-700', ring: 'ring-cyan-200' },
            InTransit: { bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-200' },
            OutForDelivery: { bg: 'bg-violet-50', text: 'text-violet-700', ring: 'ring-violet-200' },
            Delivered: { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200' },
            RTO: { bg: 'bg-red-50', text: 'text-red-700', ring: 'ring-red-200' },
        },
        invoice: {
            Paid: { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200' },
            Pending: { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200' },
            Overdue: { bg: 'bg-red-50', text: 'text-red-700', ring: 'ring-red-200' },
        },
    },

    // Role Definitions
    roles: [
        { name: 'SuperAdmin', description: 'Full platform control, billing, users, warehouse setup' },
        { name: 'Manager', description: 'Operational control for orders, inventory, dispatch, and billing' },
        { name: 'InventoryStaff', description: 'Stock-in, bin allocation, cycle count, and low-stock actions' },
        { name: 'PackingStaff', description: 'Picking, packing, barcode validation, label generation' },
        { name: 'DispatchStaff', description: 'Shipment creation, manifesting, and courier updates' },
        { name: 'Seller', description: 'Seller-scoped catalog, orders, inventory, and invoices' },
    ],

    // UI Layout Configuration
    layout: {
        sidebar: {
            width: 'w-72',
            collapsedWidth: 'w-20',
        },
        header: {
            height: 'h-16',
        },
    },

    // Default Values
    defaults: {
        lowStockThreshold: 10,
        pageSize: 10,
        dateFormat: 'dd/MMM/yyyy',
        currency: 'INR',
    },

    // Feature Flags
    features: {
        enableBarcodeScanning: true,
        enableMarketplaceIntegration: true,
        enableCourierIntegration: true,
        enableInvoiceGeneration: true,
        enableCycleCounting: true,
    },
};

// Export individual parts for convenience
export const { app, api, storage, navigation, status, roles, layout, defaults, features } = config;

// Helper function to get status classes
export const getStatusClasses = (type, statusValue) => {
    const typeConfig = status[type];
    if (!typeConfig) return { bg: 'bg-slate-50', text: 'text-slate-700', ring: 'ring-slate-200' };
    return typeConfig[statusValue] || { bg: 'bg-slate-50', text: 'text-slate-700', ring: 'ring-slate-200' };
};

export default config;