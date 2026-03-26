import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCartApi, getAddressesApi, createAddressApi, createOrderApi } from '@/app/utils/api';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { toast } from 'sonner';

function CheckoutPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<any>(null);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [note, setNote] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    recipient_name: '',
    phone: '',
    address: '',
    ward: '',
    district: '',
    city: '',
    is_default: false,
  });

  useEffect(() => {
    Promise.all([getCartApi(), getAddressesApi().catch(() => [])])
      .then(([cartData, addrData]) => {
        setCart(cartData);
        setAddresses(addrData);
        if (addrData.length > 0) setSelectedAddressId(addrData[0].address_id);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleAddAddress = async () => {
    try {
      const created = await createAddressApi(newAddress);
      setAddresses((prev) => [...prev, created]);
      setSelectedAddressId(created.address_id);
      setShowAddAddress(false);
      setNewAddress({
        recipient_name: '',
        phone: '',
        address: '',
        ward: '',
        district: '',
        city: '',
        is_default: false,
      });
      toast.success('Address added');
    } catch (error: any) {
      toast.error(error.message || 'Failed to add address');
    }
  };

  const handleCheckout = async () => {
    if (!selectedAddressId) {
      toast.error('Please select a shipping address');
      return;
    }
    if (!cart || !cart.items?.length) {
      toast.error('Cart is empty');
      return;
    }

    const selected = addresses.find((a) => a.address_id === selectedAddressId);

    try {
      const order = await createOrderApi({
        customer_name: selected?.recipient_name || 'Customer',
        customer_phone: selected?.phone || '',
        shipping_address: selected?.address || '',
        note: note || undefined,
        payment_method: paymentMethod,
        items: cart.items.map((item: any) => ({
          variant_id: item.variant_id,
          quantity: item.quantity,
        })),
      });

      toast.success('Order placed successfully!');
      navigate(`/orders/${order.order_id}`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    }
  };

  if (loading) return <div>Loading...</div>;

  if (!cart || !cart.items?.length) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Button onClick={() => navigate('/products')}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="font-bold mb-3">Shipping Address</h2>
          <RadioGroup value={selectedAddressId || ''} onValueChange={setSelectedAddressId}>
            {addresses.map((addr) => (
              <Card key={addr.address_id} className="mb-2">
                <CardContent className="p-3 flex items-center gap-3">
                  <RadioGroupItem value={addr.address_id} id={addr.address_id} />
                  <Label htmlFor={addr.address_id} className="flex-1">
                    <div className="font-semibold">{addr.recipient_name}</div>
                    <div className="text-sm">{addr.phone} - {addr.address}</div>
                    {addr.is_default && <span className="text-xs text-blue-600">Default</span>}
                  </Label>
                </CardContent>
              </Card>
            ))}
          </RadioGroup>

          <Button variant="outline" className="mt-2" onClick={() => setShowAddAddress((v) => !v)}>
            {showAddAddress ? 'Cancel' : '+ Add New Address'}
          </Button>

          {showAddAddress && (
            <Card className="mt-3">
              <CardContent className="p-4 space-y-3">
                <h3 className="font-bold">New Address</h3>
                <div>
                  <Label>Recipient Name</Label>
                  <Input value={newAddress.recipient_name} onChange={(e) => setNewAddress({ ...newAddress, recipient_name: e.target.value })} />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} />
                </div>
                <div>
                  <Label>Address</Label>
                  <Input value={newAddress.address} onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label>Ward</Label>
                    <Input value={newAddress.ward} onChange={(e) => setNewAddress({ ...newAddress, ward: e.target.value })} />
                  </div>
                  <div>
                    <Label>District</Label>
                    <Input value={newAddress.district} onChange={(e) => setNewAddress({ ...newAddress, district: e.target.value })} />
                  </div>
                </div>
                <div>
                  <Label>City</Label>
                  <Input value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newAddress.is_default}
                    onChange={(e) => setNewAddress({ ...newAddress, is_default: e.target.checked })}
                  />
                  <Label>Set as default</Label>
                </div>
                <Button onClick={handleAddAddress}>Save Address</Button>
              </CardContent>
            </Card>
          )}
        </div>

        <div>
          <h2 className="font-bold mb-3">Payment Method</h2>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            {['COD', 'VNPAY', 'MOMO', 'ZALOPAY', 'CREDIT_CARD'].map((method) => (
              <Card key={method} className="mb-2">
                <CardContent className="p-3 flex items-center gap-3">
                  <RadioGroupItem value={method} id={method} />
                  <Label htmlFor={method} className="flex-1">{method}</Label>
                </CardContent>
              </Card>
            ))}
          </RadioGroup>

          <div className="mt-3">
            <Label>Order Note</Label>
            <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Delivery instructions..." className="mt-1" />
          </div>
        </div>
      </div>

      <Card className="mt-6">
        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex justify-between"><span>Subtotal:</span><span>${(cart.subtotal || 0).toFixed(2)}</span></div>
            {cart.coupon && <div className="flex justify-between text-green-600"><span>Discount:</span><span>-${(cart.discount || 0).toFixed(2)}</span></div>}
            <div className="flex justify-between font-bold"><span>Total:</span><span>${(cart.total || 0).toFixed(2)}</span></div>
          </div>
          <Button className="w-full mt-4" onClick={handleCheckout}>Place Order</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export { CheckoutPage };
export default CheckoutPage;
