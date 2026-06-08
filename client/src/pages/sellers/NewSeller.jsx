import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X, User } from 'lucide-react';
import { PageHeader, ContentSection } from '../../components/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';

const NewSeller = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    businessName: '',
    gstNumber: '',
    contactInfo: '',
    billingDetails: '',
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
      await api.post('/sellers', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate('/sellers');
    } catch (error) {
      console.error('Error creating seller:', error);
      alert('Error creating seller: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        title="Onboard New Seller"
        subtitle="Create a new seller profile"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate('/sellers')}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit} disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Saving...' : 'Create Seller'}
            </Button>
          </>
        }
      />

      <ContentSection spacing="sm">
        <form onSubmit={handleSubmit}>
          <Card padding="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">User Details</h3>
              </div>
              
              <Input
                label="Admin Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Admin Name"
                required
                icon={User}
              />
              
              <Input
                label="Login Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seller@example.com"
                required
              />

              <Input
                label="Login Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <div className="col-span-1 md:col-span-2 mt-4">
                <h3 className="text-lg font-semibold border-b pb-2 mb-4">Business Information</h3>
              </div>

              <Input
                label="Business Name"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Acme Corp"
                required
              />

              <Input
                label="GST Number"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                placeholder="GSTIN..."
              />

              <Input
                label="Contact Info"
                name="contactInfo"
                value={formData.contactInfo}
                onChange={handleChange}
                placeholder="Phone or Address"
              />

              <Input
                label="Billing Details"
                name="billingDetails"
                value={formData.billingDetails}
                onChange={handleChange}
                placeholder="Bank or Card Info"
              />
            </div>
          </Card>
        </form>
      </ContentSection>
    </div>
  );
};

export default NewSeller;
