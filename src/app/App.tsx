import { useState, useEffect } from 'react';
import { HomePage } from '@/app/pages/HomePage';
import { AuthPage } from '@/app/pages/AuthPage';
import { ResetPasswordPage } from '@/app/pages/ResetPasswordPage';
import { ProductDetailPage } from '@/app/pages/ProductDetailPage';
import { CartPage } from '@/app/pages/CartPage';
import { CheckoutPage } from '@/app/pages/CheckoutPage';
import { AdminDashboard } from '@/app/pages/AdminDashboard';
import { AllProductsPage } from '@/app/pages/AllProductsPage';
import { MyOrdersPage } from '@/app/pages/MyOrdersPage';
import { MyProfilePage } from '@/app/pages/MyProfilePage';
import type { User } from '@/app/utils/authApi';
import { products } from '@/app/utils/mockProducts';

interface AppCartItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
  color: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'auth' | 'product' | 'cart' | 'checkout' | 'admin' | 'products' | 'orders' | 'profile' | 'reset-password'>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [resetToken, setResetToken] = useState<string>('');

  // Detect reset-password token in URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token && window.location.pathname.includes('reset-password')) {
      setResetToken(token);
      setCurrentPage('reset-password');
    }
  }, []);
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('user');
      if (!saved) return null;
      return JSON.parse(saved) as User;
    } catch {
      return null;
    }
  });
  const [cartItems, setCartItems] = useState<AppCartItem[]>([]);
  const [nextCartItemId, setNextCartItemId] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleAddToCart = (productId: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    // Check if product already in cart
    const existingItem = cartItems.find((item) => item.productId === productId);

    if (existingItem) {
      // Increment quantity
      setCartItems(cartItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Add new item with default size and color
      const newItem: AppCartItem = {
        id: nextCartItemId,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        size: 'M',
        color: 'black',
      };
      setCartItems([...cartItems, newItem]);
      setNextCartItemId(nextCartItemId + 1);
    }
  };

  const navigateToAuth = () => {
    setCurrentPage('auth');
  };

  const navigateToHome = () => {
    setCurrentPage('home');
    setSelectedProductId(null);
  };

  const navigateToProduct = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
    window.scrollTo(0, 0);
  };

  const navigateToCart = () => {
    setCurrentPage('cart');
    window.scrollTo(0, 0);
  };

  const navigateToAllProducts = (category: string = 'all') => {
    setSelectedCategory(category);
    setCurrentPage('products');
    window.scrollTo(0, 0);
  };

  const navigateToOrders = () => {
    setCurrentPage('orders');
    window.scrollTo(0, 0);
  };

  const navigateToProfile = () => {
    setCurrentPage('profile');
    window.scrollTo(0, 0);
  };

  const navigateToAdmin = () => {
    setCurrentPage('admin');
    window.scrollTo(0, 0);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    if (user.role === 'ADMIN' || user.role === 'STAFF') {
      setCurrentPage('admin');
    } else {
      setCurrentPage('home');
    }
    console.log('User logged in:', user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setCurrentPage('home');
    console.log('User logged out');
  };

  const handleUpdateProfile = (updates: Partial<User>) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, ...updates });
    }
  };

  const selectedProduct = products.find((p) => p.id === selectedProductId);
  const relatedProducts = products.filter((p) => p.id !== selectedProductId);

  // Admin Dashboard
  if (currentPage === 'admin' && currentUser && (currentUser.role === 'ADMIN' || currentUser.role === 'STAFF')) {
    return (
      <AdminDashboard
        currentUser={currentUser}
        onLogout={handleLogout}
        onNavigateToHome={navigateToHome}
        onUserUpdate={(user) => setCurrentUser(user)}
      />
    );
  }

  return (
    <>
      {currentPage === 'home' && (
        <HomePage
          products={products}
          cartCount={cartItems.length}
          onAddToCart={handleAddToCart}
          onNavigateToAuth={navigateToAuth}
          onNavigateToProduct={navigateToProduct}
          onNavigateToCart={navigateToCart}
          onNavigateToAllProducts={navigateToAllProducts}
          onNavigateToProfile={navigateToProfile}
          onNavigateToOrders={navigateToOrders}
          onNavigateToDashboard={navigateToAdmin}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'auth' && (
        <AuthPage onBack={navigateToHome} onLoginSuccess={handleLoginSuccess} />
      )}

      {currentPage === 'reset-password' && (
        <ResetPasswordPage
          token={resetToken}
          onBack={navigateToAuth}
          onSuccess={navigateToAuth}
        />
      )}

      {currentPage === 'product' && selectedProduct && (
        <ProductDetailPage
          product={selectedProduct}
          cartCount={cartItems.length}
          onBack={navigateToHome}
          onAddToCart={handleAddToCart}
          onNavigateToAuth={navigateToAuth}
          onNavigateToProduct={navigateToProduct}
          onNavigateToCart={navigateToCart}
          relatedProducts={relatedProducts}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'cart' && (
        <CartPage />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage />
      )}

      {currentPage === 'products' && (
        <AllProductsPage
          products={products}
          cartCount={cartItems.length}
          onAddToCart={handleAddToCart}
          onNavigateToAuth={navigateToAuth}
          onNavigateToProduct={navigateToProduct}
          onNavigateToCart={navigateToCart}
          onNavigateToHome={navigateToHome}
          currentUser={currentUser}
          onLogout={handleLogout}
          initialCategory={selectedCategory}
        />
      )}

      {currentPage === 'orders' && currentUser && (
        <MyOrdersPage
          cartCount={cartItems.length}
          onNavigateToAuth={navigateToAuth}
          onNavigateToCart={navigateToCart}
          onNavigateToHome={navigateToHome}
          onNavigateToProduct={navigateToProduct}
          onNavigateToProfile={navigateToProfile}
          onNavigateToOrders={navigateToOrders}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'profile' && currentUser && (
        <MyProfilePage
          cartCount={cartItems.length}
          onNavigateToAuth={navigateToAuth}
          onNavigateToCart={navigateToCart}
          onNavigateToHome={navigateToHome}
          onNavigateToProfile={navigateToProfile}
          onNavigateToOrders={navigateToOrders}
          currentUser={currentUser}
          onLogout={handleLogout}
          onUpdateProfile={handleUpdateProfile}
        />
      )}
    </>
  );
}
