import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X, ShoppingCart } from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';

const NewOrder = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    marketplace: 'Shopify',
    marketplaceOrderId: '',
    totalAmount: '',
    paymentType: 'Credit Card',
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
      // For demo, fetch a seller
      const sellers = await api.get('/sellers', { headers: { Authorization: `Bearer ${token}` }});
      const actualSellerId = sellers.data.length > 0 ? sellers.data[0]._id : null;

      await api.post('/orders', {
        sellerId: actualSellerId,
        marketplace: formData.marketplace,
        marketplaceOrderId: formData.marketplaceOrderId,
        customerDetails: {
          name: formData.customerName,
          email: formData.email,
        },
        items: [], // Mock items
        totalAmount: Number(formData.totalAmount),
        paymentType: formData.paymentType,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate('/orders');
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Error creating order: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        title="Add New Order"
        subtitle="Manually create a new order"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate('/orders')}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit} disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Saving...' : 'Create Order'}
            </Button>
          </>
        }
      />

      <ContentSection spacing="sm">
        <form onSubmit={handleSubmit}>
          <Card padding="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Customer Details</h3>
              </div>
              
              <Input
                label="Customer Name"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="John Doe"
                required
                icon={ShoppingCart}
              />
              
              <Input
                label="Customer Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />

              <div className="col-span-1 md:col-span-2 mt-4">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Order Information</h3>
              </div>

              <Input
                label="Marketplace"
                name="marketplace"
                value={formData.marketplace}
                onChange={handleChange}
                placeholder="e.g. Amazon, Shopify"
                required
              />

              <Input
                label="Marketplace Order ID"
                name="marketplaceOrderId"
                value={formData.marketplaceOrderId}
                onChange={handleChange}
                placeholder="ORD-XXX"
                required
              />

              <Input
                label="Total Amount ($)"
                name="totalAmount"
                type="number"
                step="0.01"
                value={formData.totalAmount}
                onChange={handleChange}
                placeholder="0.00"
                required
              />

              <Input
                label="Payment Type"
                name="paymentType"
                value={formData.paymentType}
                onChange={handleChange}
                placeholder="Credit Card"
                required
              />
            </div>
          </Card>
        </form>
      </ContentSection>
    </div>
  );
};

export default NewOrder;
