import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import {
  Package,
  Search,
  ChevronRight,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react';
import type { User } from '@/app/utils/authApi';

interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: {
    id: number;
    name: string;
    image: string;
    quantity: number;
    price: number;
    size: string;
    color: string;
  }[];
  shippingAddress: string;
  trackingNumber?: string;
}

interface MyOrdersPageProps {
  cartCount: number;
  onNavigateToAuth: () => void;
  onNavigateToCart: () => void;
  onNavigateToHome: () => void;
  onNavigateToProduct: (productId: number) => void;
  onNavigateToProfile: () => void;
  onNavigateToOrders: () => void;
  currentUser: User;
  onLogout: () => void;
}

export function MyOrdersPage({
  cartCount,
  onNavigateToAuth,
  onNavigateToCart,
  onNavigateToHome,
  onNavigateToProduct,
  onNavigateToProfile,
  onNavigateToOrders,
  currentUser,
  onLogout,
}: MyOrdersPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Mock orders data
  const mockOrders: Order[] = [
    {
      id: 'ORD-2024-1001',
      date: '2026-01-20',
      status: 'delivered',
      total: 209.97,
      items: [
        {
          id: 1,
          name: 'Classic White T-Shirt',
          image: 'https://images.unsplash.com/photo-1648483098902-7af8f711498f?w=400',
          quantity: 2,
          price: 29.99,
          size: 'M',
          color: 'White',
        },
        {
          id: 3,
          name: 'Leather Jacket',
          image: 'https://images.unsplash.com/photo-1588011025378-15f4778d2558?w=400',
          quantity: 1,
          price: 149.99,
          size: 'L',
          color: 'Black',
        },
      ],
      shippingAddress: '123 Main St, New York, NY 10001',
      trackingNumber: 'TRK123456789',
    },
    {
      id: 'ORD-2024-0998',
      date: '2026-01-18',
      status: 'shipped',
      total: 159.98,
      items: [
        {
          id: 2,
          name: 'Premium Denim Jeans',
          image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?w=400',
          quantity: 1,
          price: 89.99,
          size: '32',
          color: 'Blue',
        },
        {
          id: 6,
          name: 'Streetwear Hoodie',
          image: 'https://images.unsplash.com/photo-1711387718409-a05f62a3dc39?w=400',
          quantity: 1,
          price: 69.99,
          size: 'L',
          color: 'Black',
        },
      ],
      shippingAddress: '123 Main St, New York, NY 10001',
      trackingNumber: 'TRK987654321',
    },
    {
      id: 'ORD-2024-0995',
      date: '2026-01-15',
      status: 'processing',
      total: 79.99,
      items: [
        {
          id: 4,
          name: 'Summer Floral Dress',
          image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?w=400',
          quantity: 1,
          price: 79.99,
          size: 'S',
          color: 'Floral',
        },
      ],
      shippingAddress: '123 Main St, New York, NY 10001',
    },
    {
      id: 'ORD-2024-0992',
      date: '2026-01-10',
      status: 'delivered',
      total: 129.99,
      items: [
        {
          id: 5,
          name: 'Designer Sneakers',
          image: 'https://images.unsplash.com/photo-1656944227480-98180d2a5155?w=400',
          quantity: 1,
          price: 129.99,
          size: '10',
          color: 'White',
        },
      ],
      shippingAddress: '123 Main St, New York, NY 10001',
      trackingNumber: 'TRK456789123',
    },
  ];

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5" />;
      case 'processing':
        return <Package className="h-5 w-5" />;
      case 'shipped':
        return <Truck className="h-5 w-5" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartCount={cartCount}
        onNavigateToAuth={onNavigateToAuth}
        onNavigateToCart={onNavigateToCart}
        onNavigateToHome={onNavigateToHome}
        onNavigateToProfile={onNavigateToProfile}
        onNavigateToOrders={onNavigateToOrders}
        currentUser={currentUser}
        onLogout={onLogout}
      />

      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">My Orders</h1>
            <p className="text-gray-600">Track and manage your orders</p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search by order number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Status Filter */}
              <div className="flex gap-2 overflow-x-auto">
                <Button
                  variant={selectedStatus === 'all' ? 'default' : 'outline'}
                  onClick={() => setSelectedStatus('all')}
                  className={selectedStatus === 'all' ? 'bg-black' : ''}
                >
                  All
                </Button>
                <Button
                  variant={selectedStatus === 'processing' ? 'default' : 'outline'}
                  onClick={() => setSelectedStatus('processing')}
                  className={selectedStatus === 'processing' ? 'bg-black' : ''}
                >
                  Processing
                </Button>
                <Button
                  variant={selectedStatus === 'shipped' ? 'default' : 'outline'}
                  onClick={() => setSelectedStatus('shipped')}
                  className={selectedStatus === 'shipped' ? 'bg-black' : ''}
                >
                  Shipped
                </Button>
                <Button
                  variant={selectedStatus === 'delivered' ? 'default' : 'outline'}
                  onClick={() => setSelectedStatus('delivered')}
                  className={selectedStatus === 'delivered' ? 'bg-black' : ''}
                >
                  Delivered
                </Button>
              </div>
            </div>
          </div>

          {/* Orders List */}
          {filteredOrders.length > 0 ? (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  {/* Order Header */}
                  <div className="bg-gray-50 px-6 py-4 border-b flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                      <div>
                        <p className="text-sm text-gray-600">Order Number</p>
                        <p className="font-semibold">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Date</p>
                        <p className="font-semibold">
                          {new Date(order.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total</p>
                        <p className="font-semibold">${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getStatusColor(order.status)} px-3 py-1`}>
                        <span className="flex items-center gap-2">
                          {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status}</span>
                        </span>
                      </Badge>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-6">
                    <div className="space-y-4 mb-4">
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex gap-4 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                          onClick={() => onNavigateToProduct(item.id)}
                        >
                          <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{item.name}</h4>
                            <p className="text-sm text-gray-600">
                              Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                            </p>
                            <p className="font-semibold mt-1">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Shipping Info */}
                    <div className="border-t pt-4">
                      <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Shipping Address</p>
                          <p className="font-medium">{order.shippingAddress}</p>
                        </div>
                        {order.trackingNumber && (
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Tracking Number</p>
                            <p className="font-medium font-mono">{order.trackingNumber}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-4 pt-4 border-t">
                      {order.status === 'delivered' && (
                        <Button variant="outline" className="flex-1 md:flex-none">
                          Order Again
                        </Button>
                      )}
                      {order.trackingNumber && (
                        <Button variant="outline" className="flex-1 md:flex-none">
                          Track Package
                        </Button>
                      )}
                      <Button variant="outline" className="flex-1 md:flex-none">
                        View Details
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-12 text-center">
              <Package className="h-24 w-24 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">No orders found</h3>
              <p className="text-gray-600 mb-6">
                {searchQuery
                  ? "We couldn't find any orders matching your search."
                  : "You haven't placed any orders yet."}
              </p>
              <Button onClick={onNavigateToHome} className="bg-black hover:bg-gray-800">
                Start Shopping
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}