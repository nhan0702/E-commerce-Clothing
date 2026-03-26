import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { Hero } from '@/app/components/Hero';
import { CategoryCard } from '@/app/components/CategoryCard';
import { ProductCard } from '@/app/components/ProductCard';
import { Footer } from '@/app/components/Footer';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import type { User } from '@/app/utils/authApi';
import type { Product } from '@/app/utils/mockProducts';

interface HomePageProps {
  cartCount: number;
  products: Product[];
  onAddToCart: (productId: number) => void;
  onNavigateToAuth: () => void;
  onNavigateToProduct: (productId: number) => void;
  onNavigateToCart: () => void;
  onNavigateToAllProducts: (category?: string) => void;
  onNavigateToProfile?: () => void;
  onNavigateToOrders?: () => void;
  onNavigateToDashboard?: () => void;
  currentUser?: User | null;
  onLogout?: () => void;
}


const categories = [
  {
    title: 'Men',
    image: 'https://images.unsplash.com/photo-1648483098902-7af8f711498f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHQtc2hpcnQlMjBwcm9kdWN0fGVufDF8fHx8MTc2ODc1MjEyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: '156 Items',
  },
  {
    title: 'Women',
    image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzY4NzQyMDI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: '243 Items',
  },
  {
    title: 'Accessories',
    image: 'https://images.unsplash.com/photo-1559070081-648fb00b2ed1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2Nlc3NvcmllcyUyMGZhc2hpb258ZW58MXx8fHwxNzY4ODA0ODE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    itemCount: '89 Items',
  },
];

export function HomePage({ cartCount, products, onAddToCart, onNavigateToAuth, onNavigateToProduct, onNavigateToCart, onNavigateToAllProducts, onNavigateToProfile, onNavigateToOrders, onNavigateToDashboard, currentUser, onLogout }: HomePageProps) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts = products.filter((product) => {
    if (activeTab === 'all') return true;
    return product.category.toLowerCase().includes(activeTab);
  });

  const handleCategoryClick = (category: string) => {
    // Map header categories to filter logic
    switch (category) {
      case 'new':
        setActiveTab('all');
        // Scroll to products section
        setTimeout(() => {
          const productsSection = document.getElementById('products-section');
          if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
        break;
      case 'men':
        setActiveTab('men');
        setTimeout(() => {
          const productsSection = document.getElementById('products-section');
          if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
        break;
      case 'women':
        setActiveTab('women');
        setTimeout(() => {
          const productsSection = document.getElementById('products-section');
          if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
        break;
      case 'accessories':
        setActiveTab('accessories');
        setTimeout(() => {
          const productsSection = document.getElementById('products-section');
          if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
        break;
      case 'sale':
        setActiveTab('all');
        setTimeout(() => {
          const productsSection = document.getElementById('products-section');
          if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
        break;
      default:
        setActiveTab('all');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cartCount} 
        onNavigateToAuth={onNavigateToAuth} 
        onNavigateToCart={onNavigateToCart}
        onNavigateToHome={() => window.scrollTo(0, 0)}
        onCategoryClick={handleCategoryClick}
        onNavigateToProfile={onNavigateToProfile}
        onNavigateToOrders={onNavigateToOrders}
        onNavigateToDashboard={onNavigateToDashboard}
        currentUser={currentUser} 
        onLogout={onLogout} 
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Categories Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our carefully curated collections designed to match your style
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.title}
                title={category.title}
                image={category.image}
                itemCount={category.itemCount}
                onClick={() => handleCategoryClick(category.title.toLowerCase())}
              />
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16" id="products-section">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Products</h2>
                <p className="text-gray-600">Discover our handpicked selection</p>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-8">
                <div className="flex items-center justify-between mb-6">
                  <TabsList className="bg-gray-100">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="men">Men</TabsTrigger>
                    <TabsTrigger value="women">Women</TabsTrigger>
                    <TabsTrigger value="accessories">Accessories</TabsTrigger>
                  </TabsList>
                  <Button 
                    variant="outline"
                    onClick={() => onNavigateToAllProducts('all')}
                  >
                    View All Products →
                  </Button>
                </div>
              </Tabs>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={onAddToCart}
                  onNavigateToProduct={onNavigateToProduct}
                />
              ))}
            </div>

            <div className="text-center">
              <Button size="lg" variant="outline" onClick={() => onNavigateToAllProducts()}>
                View All Products
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 text-2xl">
                  🚚
                </div>
                <h3 className="font-semibold mb-2">Free Shipping</h3>
                <p className="text-gray-600 text-sm">On orders over $100</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 text-2xl">
                  🔄
                </div>
                <h3 className="font-semibold mb-2">Easy Returns</h3>
                <p className="text-gray-600 text-sm">30-day return policy</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 text-2xl">
                  💳
                </div>
                <h3 className="font-semibold mb-2">Secure Payment</h3>
                <p className="text-gray-600 text-sm">100% secure transactions</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}