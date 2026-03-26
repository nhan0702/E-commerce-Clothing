import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMyOrderDetailApi, cancelOrderApi, returnRequestApi } from '@/app/utils/api';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { toast } from 'sonner';

function OrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnReason, setReturnReason] = useState('');

  useEffect(() => {
    if (!orderId) return;
    getMyOrderDetailApi(orderId)
      .then((data) => {
        setOrder(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [orderId]);

  const handleCancelOrder = async () => {
    if (!confirm('Are you sure you want to cancel this order?')) return;
    try {
      await cancelOrderApi(orderId!);
      toast.success('Order cancelled');
      setOrder({ ...order, order_status: 'CANCELLED' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel order');
    }
  };

  const handleSubmitReturn = async () => {
    if (!returnReason.trim()) {
      toast.error('Please provide a reason');
      return;
    }
    try {
      await returnRequestApi(orderId!, returnReason);
      toast.success('Return request submitted');
      setShowReturnModal(false);
      setOrder({ ...order, order_status: 'RETURN_REQUESTED' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit return');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!order) return <div>Order not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Button variant="outline" onClick={() => navigate('/orders')} className="mb-4">← Back to Orders</Button>
      
      <h1 className="text-2xl font-bold mb-4">Order #{order.order_code}</h1>
      
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <Badge variant={order.order_status === 'DELIVERED' ? 'default' : 'secondary'}>{order.order_status}</Badge>
              <p className="text-sm text-gray-500 mt-1">{new Date(order.created_at).toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="font-bold">${order.total_amount?.toFixed(2)}</p>
              <p className="text-sm text-gray-500">{order.payment_method}</p>
            </div>
          </div>
          
          <div className="border-t pt-3">
            <h3 className="font-semibold mb-2">Shipping Information</h3>
            <p className="text-sm">{order.customer_name} - {order.customer_phone}</p>
            <p className="text-sm text-gray-600">{order.shipping_address}</p>
            {order.note && <p className="text-sm text-gray-500 mt-1">Note: {order.note}</p>}
          </div>
        </CardContent>
      </Card>

      <h2 className="font-bold mb-3">Order Items</h2>
      <div className="space-y-3">
        {order.items.map((item: any) => (
          <Card key={item.item_id}>
            <CardContent className="p-3 flex items-center gap-3">
              <img src={item.product_variant.product.images[0]?.url} alt={item.product_variant.product.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <p className="font-semibold">{item.product_variant.product.name}</p>
                <p className="text-sm text-gray-500">Size: {item.product_variant.size.name}, Color: {item.product_variant.color.name}</p>
                <p className="text-sm">Qty: {item.quantity} × ${item.product_variant.price.toFixed(2)}</p>
              </div>
              <p className="font-bold">${(item.product_variant.price * item.quantity).toFixed(2)}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        {['PENDING', 'CONFIRMED'].includes(order.order_status) && (
          <Button variant="outline" onClick={handleCancelOrder}>Cancel Order</Button>
        )}
        {['DELIVERED', 'COMPLETED'].includes(order.order_status) && (
          <Button variant="outline" onClick={() => setShowReturnModal(true)}>Return / Exchange</Button>
        )}
      </div>

      {showReturnModal && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <h3 className="font-bold mb-2">Return / Exchange Request</h3>
            <div>
              <Label>Reason</Label>
              <Input
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                placeholder="Please describe the issue..."
                className="mt-1"
              />
            </div>
            <div className="flex gap-2 mt-3">
              <Button onClick={handleSubmitReturn}>Submit Request</Button>
              <Button variant="outline" onClick={() => { setShowReturnModal(false); setReturnReason(''); }}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default OrderDetailPage;