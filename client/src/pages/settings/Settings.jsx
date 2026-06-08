import { useState } from 'react';
import {
  User,
  Building,
  Bell,
  Lock,
  Palette,
  Save,
} from 'lucide-react';
import { PageHeader } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'company', label: 'Company', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="First Name"
                type="text"
                defaultValue="John"
              />
              <Input
                label="Last Name"
                type="text"
                defaultValue="Doe"
              />
              <Input
                label="Email"
                type="email"
                defaultValue="john.doe@company.com"
              />
              <Input
                label="Phone"
                type="tel"
                defaultValue="+1 (555) 123-4567"
              />
            </div>
          </div>
        );

      case 'company':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Input
                  label="Company Name"
                  type="text"
                  defaultValue="WarehousePro Inc."
                />
              </div>
              <div className="md:col-span-2">
                <Input
                  label="Address"
                  type="text"
                  defaultValue="123 Warehouse District, Suite 100"
                />
              </div>
              <Input
                label="City"
                type="text"
                defaultValue="San Francisco"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <select className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all">
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-4">
            {[
              { label: 'Email Notifications', description: 'Receive email updates for important events', enabled: true },
              { label: 'Low Stock Alerts', description: 'Get notified when inventory is running low', enabled: true },
              { label: 'Order Updates', description: 'Receive notifications for new orders', enabled: true },
              { label: 'Shipping Updates', description: 'Get notified about shipment status changes', enabled: false },
              { label: 'Marketing Emails', description: 'Receive product updates and marketing content', enabled: false },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{item.label}</p>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={item.enabled} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <Input
              label="Current Password"
              type="password"
              placeholder="Enter current password"
            />
            <Input
              label="New Password"
              type="password"
              placeholder="Enter new password"
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm new password"
            />
            <div className="pt-4 border-t border-gray-100">
              <h4 className="font-medium text-gray-900 mb-3">Two-Factor Authentication</h4>
              <p className="text-sm text-gray-500 mb-4">
                Add an extra layer of security to your account by enabling two-factor authentication.
              </p>
              <Button variant="outline">Enable 2FA</Button>
            </div>
          </div>
        );

      case 'appearance':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Theme
              </label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: 'Light', value: 'light' },
                  { name: 'Dark', value: 'dark' },
                  { name: 'System', value: 'system' },
                ].map((theme) => (
                  <button
                    key={theme.value}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      theme.value === 'light' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`h-8 rounded mb-2 ${theme.value === 'light' ? 'bg-white border border-gray-200' : theme.value === 'dark' ? 'bg-gray-800' : 'bg-gradient-to-r from-white to-gray-800'}`}></div>
                    <p className="text-sm font-medium text-gray-900">{theme.name}</p>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Language
              </label>
              <select className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all">
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
      <div className="space-y-6 lg:space-y-8">
        {/* Header */}
        <PageHeader
          title="Settings"
          subtitle="Manage your account and application preferences"
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card padding="md">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary/10 text-primary'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <tab.icon className={`h-5 w-5 ${activeTab === tab.id ? 'text-primary' : 'text-gray-400'}`} />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </Card>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <Card padding="lg">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {tabs.find(t => t.id === activeTab)?.label}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Manage your {activeTab} settings
                </p>
              </div>
              
              {renderTabContent()}

              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
                <Button variant="outline">Cancel</Button>
                <Button variant="primary">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
  );
};

export default Settings;