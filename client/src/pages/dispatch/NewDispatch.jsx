import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, Save, X } from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';

const NewDispatch = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    orderId: '',
    warehouseId: 'WH-01', // Example default
    courierPartner: '',
    awbNumber: '',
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
      // For a robust system we would pick the actual warehouseId from auth or list
      // For this implementation, pass the data directly
      // Note: orderId must be a valid Mongo ObjectId if required by schema, but we'll try catching errors
      
      const ordersRes = await api.get('/orders', { headers: { Authorization: `Bearer ${token}` }});
      const orderMatch = ordersRes.data.length > 0 ? ordersRes.data[0]._id : formData.orderId;
      
      await api.post('/dispatch', {
        ...formData,
        orderId: formData.orderId || orderMatch, 
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate('/dispatch');
    } catch (error) {
      console.error('Error creating dispatch:', error);
      alert('Error creating dispatch: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        title="Create Shipment"
        subtitle="Dispatch an order to courier"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate('/dispatch')}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit} disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Saving...' : 'Create Shipment'}
            </Button>
          </>
        }
      />

      <ContentSection spacing="sm">
        <form onSubmit={handleSubmit}>
          <Card padding="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Shipment Details</h3>
              </div>
              
              <Input
                label="Order ID"
                name="orderId"
                value={formData.orderId}
                onChange={handleChange}
                placeholder="Select or Paste Order ID"
                required
                icon={Truck}
              />
              
              <Input
                label="Warehouse ID"
                name="warehouseId"
                value={formData.warehouseId}
                onChange={handleChange}
                placeholder="WH-01"
              />

              <Input
                label="Courier Partner"
                name="courierPartner"
                value={formData.courierPartner}
                onChange={handleChange}
                placeholder="FedEx, UPS, etc."
                required
              />

              <Input
                label="AWB Tracking Number"
                name="awbNumber"
                value={formData.awbNumber}
                onChange={handleChange}
                placeholder="123456789"
                required
              />
            </div>
          </Card>
        </form>
      </ContentSection>
    </div>
  );
};

export default NewDispatch;
