import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Package, Users } from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import api from '../../services/api';

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get('/analytics/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(response.data);
      } catch (error) {
        console.error('Failed to load reports:', error);
      } finally {
        setLoading(false);
      }
    };
    void loadStats();
  }, []);

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Business intelligence and key metrics"
      />

      <ContentSection spacing="md">
        {loading ? (
          <div className="flex justify-center py-20"><p className="text-gray-500">Loading reports data...</p></div>
        ) : !stats ? (
          <div className="flex justify-center py-20"><p className="text-red-500">Failed to load data</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card padding="md" className="border-l-4 border-l-primary">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalOrders}</p>
                </div>
                <div className="p-3 rounded-full bg-blue-50 text-blue-600">
                  <BarChart3 className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card padding="md" className="border-l-4 border-l-green-500">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Inventory Units</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalInventory}</p>
                </div>
                <div className="p-3 rounded-full bg-green-50 text-green-600">
                  <Package className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card padding="md" className="border-l-4 border-l-purple-500">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Registered Sellers</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalSellers}</p>
                </div>
                <div className="p-3 rounded-full bg-purple-50 text-purple-600">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card padding="md" className="border-l-4 border-l-orange-500">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Delivered Orders</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.deliveredOrders}</p>
                </div>
                <div className="p-3 rounded-full bg-orange-50 text-orange-600">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <div className="lg:col-span-4 mt-6">
              <Card padding="md">
                <h3 className="text-lg font-semibold mb-4">Weekly Trend (Last 7 Days)</h3>
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {stats.weeklyTrend?.map((day, idx) => (
                    <div key={idx} className="flex flex-col items-center flex-1 bg-gray-50 p-4 rounded-lg min-w-[80px]">
                      <span className="text-sm text-gray-500 capitalize">{day.day}</span>
                      <span className="text-xl font-bold mt-2">{day.orders}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            
            <div className="lg:col-span-2 mt-2">
              <Card padding="md">
                <h3 className="text-lg font-semibold mb-4 text-red-600">Low Stock Items Alerts</h3>
                <p className="text-4xl font-bold text-gray-800">{stats.lowStockItems}</p>
                <p className="text-sm text-gray-500 mt-2">Products require immediate restocking attention.</p>
              </Card>
            </div>
          </div>
        )}
      </ContentSection>
    </div>
  );
};

export default Reports;
