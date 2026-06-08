import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X, Receipt } from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';

const NewInvoice = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    sellerId: '',
    month: '2026-05',
    storageRate: 5,
    packagingRate: 10,
    handlingRate: 2,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      // Helper to fetch actual seller
      const sellers = await api.get('/sellers', { headers: { Authorization: `Bearer ${token}` }});
      const actualSellerId = sellers.data.length > 0 ? sellers.data[0]._id : formData.sellerId;

      await api.post('/billing/generate', {
        ...formData,
        sellerId: formData.sellerId || actualSellerId,
        storageRate: Number(formData.storageRate),
        packagingRate: Number(formData.packagingRate),
        handlingRate: Number(formData.handlingRate),
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate('/billing');
    } catch (error) {
      console.error('Error generating invoice:', error);
      alert('Error generating invoice: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        title="Generate Invoice"
        subtitle="Create a new billing invoice for a seller"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate('/billing')}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit} disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Generating...' : 'Generate Invoice'}
            </Button>
          </>
        }
      />

      <ContentSection spacing="sm">
        <form onSubmit={handleSubmit}>
          <Card padding="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Invoice Information</h3>
              </div>
              
              <Input
                label="Seller ID"
                name="sellerId"
                value={formData.sellerId}
                onChange={handleChange}
                placeholder="Leave blank to use first seller"
                icon={Receipt}
              />
              
              <Input
                label="Billing Month (YYYY-MM)"
                name="month"
                value={formData.month}
                onChange={handleChange}
                placeholder="2026-05"
                required
              />

              <div className="col-span-1 md:col-span-2 mt-4">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Pricing Configuration ($)</h3>
              </div>

              <Input
                label="Storage Rate (per unit)"
                name="storageRate"
                type="number"
                step="0.1"
                value={formData.storageRate}
                onChange={handleChange}
                placeholder="5"
                required
              />

              <Input
                label="Packaging Rate (per order)"
                name="packagingRate"
                type="number"
                step="0.1"
                value={formData.packagingRate}
                onChange={handleChange}
                placeholder="10"
                required
              />

              <Input
                label="Handling Rate (per order)"
                name="handlingRate"
                type="number"
                step="0.1"
                value={formData.handlingRate}
                onChange={handleChange}
                placeholder="2"
                required
              />
            </div>
          </Card>
        </form>
      </ContentSection>
    </div>
  );
};

export default NewInvoice;
