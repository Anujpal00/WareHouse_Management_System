import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Filter,
  Truck,
  MapPin,
  CheckCircle,
  AlertCircle,
  Eye,
  Edit,
} from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';

const DispatchList = () => {
  const navigate = useNavigate();
  const [dispatches, setDispatches] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const fetchDispatches = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await api.get('/dispatches', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDispatches(response.data);
    } catch (error) {
      console.error('Error fetching dispatches:', error);
    }
  };

  useEffect(() => {
    const loadDispatches = async () => {
      await fetchDispatches();
    };
    void loadDispatches();
  }, []);

  const filteredDispatches = dispatches.filter(dispatch => {
    const matchesSearch = dispatch.trackingNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dispatch.destination?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || dispatch.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: 'Pending', variant: 'warning' },
      in_transit: { label: 'In Transit', variant: 'info' },
      out_for_delivery: { label: 'Out for Delivery', variant: 'info' },
      delivered: { label: 'Delivered', variant: 'success' },
      cancelled: { label: 'Cancelled', variant: 'danger' },
    };
    return statusMap[status] || { label: status, variant: 'info' };
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const statuses = ['all', 'pending', 'in_transit', 'out_for_delivery', 'delivered', 'cancelled'];

  return (
      <div className="space-y-6 lg:space-y-8">
        {/* Header */}
        <PageHeader
          title="Dispatch"
          subtitle="Track and manage shipment deliveries"
          actions={
            <>
              <Button variant="primary" onClick={() => navigate('/dispatch/new')}>
                <Plus className="h-4 w-4 mr-2" />
                New Dispatch
              </Button>
            </>
          }
        />

        {/* Filters */}
        <ContentSection spacing="sm">
          <Card padding="md">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  icon={Search}
                  iconPosition="left"
                  type="text"
                  placeholder="Search by tracking number or destination..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>
                      {status === 'all' ? 'All Statuses' : status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        </ContentSection>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card padding="md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50">
                <Truck className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Dispatches</p>
                <p className="text-2xl font-bold text-gray-900">{dispatches.length}</p>
              </div>
            </div>
          </Card>
          <Card padding="md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-50">
                <Truck className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">In Transit</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dispatches.filter(d => d.status === 'in_transit').length}
                </p>
              </div>
            </div>
          </Card>
          <Card padding="md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-50">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Delivered</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dispatches.filter(d => d.status === 'delivered').length}
                </p>
              </div>
            </div>
          </Card>
          <Card padding="md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-50">
                <AlertCircle className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dispatches.filter(d => d.status === 'pending').length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Dispatches List */}
        <ContentSection spacing="md">
          <Card padding="none">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50/50">
                    <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Tracking
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Destination
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Carrier
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Dispatch Date
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Est. Delivery
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredDispatches.length > 0 ? (
                    filteredDispatches.map((dispatch) => {
                      const statusBadge = getStatusBadge(dispatch.status);
                      return (
                        <tr key={dispatch._id} className="hover:bg-gray-50 transition-colors">
                          <td className="py-4 px-6">
                            <div>
                              <p className="font-medium text-gray-900 font-mono">
                                {dispatch.trackingNumber || 'N/A'}
                              </p>
                              <p className="text-sm text-gray-500">
                                {dispatch.items?.length || 1} packages
                              </p>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-900">{dispatch.destination || 'N/A'}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {dispatch.carrier || 'Standard'}
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {dispatch.dispatchDate ? formatDate(dispatch.dispatchDate) : 'N/A'}
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {dispatch.estimatedDelivery ? formatDate(dispatch.estimatedDelivery) : 'N/A'}
                          </td>
                          <td className="py-4 px-6">
                            <Badge variant={statusBadge.variant}>
                              {statusBadge.label}
                            </Badge>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => navigate(`/dispatch/${dispatch._id}`)}
                                className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => navigate(`/dispatch/${dispatch._id}/edit`)}
                                className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="7" className="py-12 text-center text-gray-500">
                        <Truck className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p className="text-lg font-medium">No dispatches found</p>
                        <p className="text-sm mt-1">Try adjusting your search or filters</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </ContentSection>
      </div>
  );
};

export default DispatchList;