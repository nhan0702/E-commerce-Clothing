import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCartApi, updateCartItemApi, removeCartItemApi, removeCouponApi, applyCouponApi, clearCartApi } from '@/app/utils/api';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';

function CartPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<any>(null);
  const [couponCode, setCouponCode] = useState('');
  const [updating, setUpdating] = useState(false);

  const refreshCart = async () => {
    try {
      const data = await getCartApi();
      setCart(data);
    } catch (error) {
      console.error('Failed to fetch cart', error);
    }
  };

  useEffect(() => {
    refreshCart();
    setLoading(false);
  }, []);

  const handleUpdateQuantity = async (variantId: string, quantity: number) => {
    if (updating) return;
    setUpdating(true);
    try {
      await updateCartItemApi(variantId, { quantity });
      await refreshCart();
      toast.success('Cart updated');
    } catch (error) {
      toast.error('Failed to update cart');
    } finally {
      setUpdating(false);
    }
  };

  const handleRemoveItem = async (variantId: string) => {
    try {
      await removeCartItemApi(variantId);
      await refreshCart();
      toast.success('Item removed');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      await applyCouponApi({ coupon_code: couponCode.trim() });
      await refreshCart();
      toast.success('Coupon applied');
      setCouponCode('');
    } catch (error: any) {
      toast.error(error.message || 'Invalid coupon');
    }
  };

  const handleRemoveCoupon = async () => {
    try {
      await removeCouponApi();
      await refreshCart();
      toast.success('Coupon removed');
    } catch (error) {
      toast.error('Failed to remove coupon');
    }
  };

  const handleClearCart = async () => {
    if (!confirm('Clear entire cart?')) return;
    try {
      await clearCartApi();
      await refreshCart();
      toast.success('Cart cleared');
    } catch (error) {
      toast.error('Failed to clear cart');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
        <Button onClick={() => navigate('/products')}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      <div className="space-y-4">
        {cart.items.map((item: any) => (
          <Card key={item.variant_id}>
            <CardContent className="flex items-center gap-4 p-4">
              <img src={item.variant.product.images[0]?.url} alt={item.variant.product.name} className="w-20 h-20 object-cover" />
              <div className="flex-1">
                <h3 className="font-semibold">{item.variant.product.name}</h3>
                <p className="text-sm text-gray-500">Size: {item.variant.size.name}, Color: {item.variant.color.name}</p>
                <p className="text-lg font-bold">${(item.variant.price * item.quantity).toFixed(2)}</p>
                <Input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleUpdateQuantity(item.variant_id, parseInt(e.target.value) || 1)}
                  className="w-20 mt-2"
                />
              </div>
              <Button variant="outline" onClick={() => handleRemoveItem(item.variant_id)}>Remove</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardContent className="p-4">
          <h2 className="font-bold mb-2">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between"><span>Subtotal:</span><span>${cart.subtotal.toFixed(2)}</span></div>
            {cart.coupon && (
              <div className="flex justify-between text-green-600">
                <span>Coupon ({cart.coupon.code}):</span>
                <span>-${cart.discount?.toFixed(2)}</span>
                <Button variant="outline" size="sm" onClick={handleRemoveCoupon}>Remove</Button>
              </div>
            )}
            <div className="flex justify-between font-bold"><span>Total:</span><span>${cart.total.toFixed(2)}</span></div>
          </div>
          
          <div className="flex gap-2 mt-4">
            <Input
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Enter coupon code"
            />
            <Button variant="outline" onClick={handleApplyCoupon}>Apply</Button>
          </div>
          
          <Button className="w-full mt-4" onClick={() => navigate('/checkout')}>Proceed to Checkout</Button>
          <Button variant="outline" className="w-full mt-2" onClick={handleClearCart}>Clear Cart</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export type { CartItem } from '@/app/types/models';
export { CartPage };
export default CartPage;
