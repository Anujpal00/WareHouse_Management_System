import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Filter,
  Download,
  Edit,
  Trash2,
  Users,
  Mail,
  Phone,
  Package,
  CheckCircle2,
  Slash,
} from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';

const SellerList = () => {
  const navigate = useNavigate();
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  useEffect(() => {
    const loadSellers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get('/sellers', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSellers(response.data);
      } catch (error) {
        console.error('Error fetching sellers:', error);
      } finally {
        setLoading(false);
      }
    };

    void loadSellers();
  }, []);


  const filteredSellers = sellers.filter(seller => {
    const matchesSearch = seller.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seller.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || seller.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const statusMap = {
      active: { label: 'Active', variant: 'success' },
      inactive: { label: 'Inactive', variant: 'secondary' },
      pending: { label: 'Pending', variant: 'warning' },
    };
    return statusMap[status] || { label: status, variant: 'info' };
  };

  const statuses = ['all', 'active', 'inactive', 'pending'];

  if (loading) {
    return (
        <div className="space-y-6 lg:space-y-8">
          <PageHeader
            title="Sellers"
            subtitle="Manage your seller partnerships and accounts"
            actions={
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button variant="outline" disabled>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="primary" disabled>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Seller
                </Button>
              </div>
            }
          />

          <ContentSection spacing="sm">
            <Card padding="md">
              <div className="space-y-4 p-6">
                <div className="h-4 w-2/5 rounded-full bg-slate-200 animate-pulse" />
                <div className="h-4 w-full rounded-full bg-slate-200 animate-pulse" />
                <div className="h-4 w-3/4 rounded-full bg-slate-200 animate-pulse" />
              </div>
            </Card>
          </ContentSection>
        </div>
    );
  }

  return (
      <div className="space-y-6 lg:space-y-8">
        {/* Header */}
        <PageHeader
          title="Sellers"
          subtitle="Manage your seller partnerships and accounts"
          actions={
            <>
              <Button variant="outline" onClick={() => {}}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="primary" onClick={() => navigate('/sellers/new')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Seller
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
                  placeholder="Search by name or email..."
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
                      {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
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
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Sellers</p>
                <p className="text-2xl font-bold text-gray-900">{sellers.length}</p>
              </div>
            </div>
          </Card>
          <Card padding="md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-50">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Active Sellers</p>
                <p className="text-2xl font-bold text-gray-900">
                  {sellers.filter(s => s.status === 'active').length}
                </p>
              </div>
            </div>
          </Card>
          <Card padding="md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-50">
                <Slash className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Inactive</p>
                <p className="text-2xl font-bold text-gray-900">
                  {sellers.filter(s => s.status === 'inactive').length}
                </p>
              </div>
            </div>
          </Card>
          <Card padding="md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-50">
                <Package className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">
                  {sellers.reduce((sum, s) => sum + (s.productCount || 0), 0)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sellers Grid */}
        <ContentSection spacing="md">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSellers.length > 0 ? (
              filteredSellers.map((seller) => {
                const statusBadge = getStatusBadge(seller.status);
                return (
                  <Card key={seller._id} padding="lg" className="hover:shadow-medium transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                          <span className="text-primary font-semibold text-lg">
                            {seller.name?.charAt(0).toUpperCase() || 'S'}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{seller.name}</h3>
                          <Badge variant={statusBadge.variant} className="mt-1">
                            {statusBadge.label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span>{seller.email || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{seller.phone || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Package className="h-4 w-4 text-gray-400" />
                        <span>{seller.productCount || 0} products</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-4 border-t border-gray-100">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/sellers/${seller._id}/edit`)}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </Card>
                );
              })
            ) : (
              <div className="col-span-full">
                <Card padding="lg">
                  <div className="text-center py-12">
                    <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium text-gray-900">No sellers found</p>
                    <p className="text-sm text-gray-500 mt-1">Try adjusting your search or filters</p>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </ContentSection>
      </div>
  );
};

export default SellerList;