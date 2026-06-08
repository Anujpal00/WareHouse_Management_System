import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Save, X } from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';

const NewProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    barcode: '',
    category: '',
    price: '',
    description: '',
    minStockLevel: '10',
    // Mock sellerId out since we don't have a user selector in this quick form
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
      // Adding a dummy sellerId for demo purposes, since it's required in schema
      const sellerId = localStorage.getItem('userId') || '5f8d0d55b54764421b7156c3'; // We would ideally query sellers
      
      // Let's get actual seller id if possible
      const sellers = await api.get('/sellers', { headers: { Authorization: `Bearer ${token}` }});
      const actualSellerId = sellers.data.length > 0 ? sellers.data[0]._id : sellerId;

      await api.post('/products', {
        ...formData,
        price: Number(formData.price),
        minStockLevel: Number(formData.minStockLevel),
        sellerId: actualSellerId
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate('/inventory');
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Error creating product: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        title="Add New Product"
        subtitle="Create a new product in the inventory catalog"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate('/inventory')}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit} disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Saving...' : 'Save Product'}
            </Button>
          </>
        }
      />

      <ContentSection spacing="sm">
        <form onSubmit={handleSubmit}>
          <Card padding="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Basic Information</h3>
              </div>
              
              <Input
                label="Product Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
                icon={Package}
              />
              
              <Input
                label="SKU"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="PROD-123"
                required
              />

              <Input
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Electronics"
              />

              <Input
                label="Barcode"
                name="barcode"
                value={formData.barcode}
                onChange={handleChange}
                placeholder="UPC/EAN"
              />

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  rows={4}
                  placeholder="Product description..."
                />
              </div>

              <div className="col-span-1 md:col-span-2 mt-4">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Pricing & Stock Rules</h3>
              </div>

              <Input
                label="Price ($)"
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                required
              />

              <Input
                label="Minimum Stock Level Alert"
                name="minStockLevel"
                type="number"
                value={formData.minStockLevel}
                onChange={handleChange}
                placeholder="10"
              />
            </div>
          </Card>
        </form>
      </ContentSection>
    </div>
  );
};

export default NewProduct;
