import { useEffect, useState } from 'react';
import { getAddressesApi, createAddressApi, updateAddressApi, deleteAddressApi } from '@/app/utils/api';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Badge } from './components/ui/badge';
import { toast } from 'sonner';

function AddressesPage() {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    recipient_name: '',
    phone: '',
    address: '',
    ward: '',
    district: '',
    city: '',
    is_default: false
  });

  useEffect(() => {
    getAddressesApi()
      .then((data) => {
        setAddresses(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const resetForm = () => {
    setFormData({ recipient_name: '', phone: '', address: '', ward: '', district: '', city: '', is_default: false });
    setEditingId(null);
    setShowAddForm(false);
  };

  const handleAdd = async () => {
    try {
      const newAddr = await createAddressApi(formData);
      setAddresses([...addresses, newAddr]);
      toast.success('Address added');
      resetForm();
    } catch (error: any) {
      toast.error(error.message || 'Failed to add address');
    }
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    try {
      const updated = await updateAddressApi(editingId, formData);
      setAddresses(addresses.map(a => a.address_id === editingId ? updated : a));
      toast.success('Address updated');
      resetForm();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update address');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this address?')) return;
    try {
      await deleteAddressApi(id);
      setAddresses(addresses.filter(a => a.address_id !== id));
      toast.success('Address deleted');
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete address');
    }
  };

  const handleEdit = (addr: any) => {
    setEditingId(addr.address_id);
    setFormData({
      recipient_name: addr.recipient_name,
      phone: addr.phone,
      address: addr.address,
      ward: addr.ward,
      district: addr.district,
      city: addr.city,
      is_default: addr.is_default
    });
    setShowAddForm(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Addresses</h1>
      
      <Button onClick={() => { resetForm(); setShowAddForm(true); }} className="mb-4">
        + Add New Address
      </Button>

      {(showAddForm || editingId) && (
        <Card className="mb-6">
          <CardContent className="p-4 space-y-3">
            <h3 className="font-bold">{editingId ? 'Edit Address' : 'New Address'}</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Recipient Name</Label>
                <Input value={formData.recipient_name} onChange={(e) => setFormData({ ...formData, recipient_name: e.target.value })} />
              </div>
              <div>
                <Label>Phone</Label>
                <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
            </div>
            <div>
              <Label>Address</Label>
              <Input value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Ward</Label>
                <Input value={formData.ward} onChange={(e) => setFormData({ ...formData, ward: e.target.value })} />
              </div>
              <div>
                <Label>District</Label>
                <Input value={formData.district} onChange={(e) => setFormData({ ...formData, district: e.target.value })} />
              </div>
            </div>
            <div>
              <Label>City</Label>
              <Input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_default}
                onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
              />
              <Label>Set as default</Label>
            </div>
            <div className="flex gap-2">
              <Button onClick={editingId ? handleUpdate : handleAdd}>
                {editingId ? 'Update' : 'Add'} Address
              </Button>
              <Button variant="outline" onClick={resetForm}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {addresses.map((addr) => (
          <Card key={addr.address_id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold">{addr.recipient_name}</div>
                  <div className="text-sm text-gray-600">{addr.phone}</div>
                  <div className="text-sm mt-1">{addr.address}</div>
                  <div className="text-sm text-gray-500">{addr.ward}, {addr.district}, {addr.city}</div>
                  {addr.is_default && <Badge className="mt-2 bg-blue-100 text-blue-800">Default</Badge>}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(addr)}>Edit</Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(addr.address_id)}>Delete</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default AddressesPage;