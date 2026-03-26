import { useState } from 'react';
import { ArrowLeft, Heart, Share2, Star, Truck, ShieldCheck, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { ProductCard } from '@/app/components/ProductCard';

interface ProductDetailPageProps {
  product: {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    isNew?: boolean;
  };
  cartCount: number;
  onBack: () => void;
  onAddToCart: (productId: number) => void;
  onNavigateToAuth: () => void;
  onNavigateToProduct: (productId: number) => void;
  onNavigateToCart: () => void;
  relatedProducts: Array<{
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    isNew?: boolean;
  }>;
  currentUser?: User | null;
  onLogout?: () => void;
}

export function ProductDetailPage({
  product,
  cartCount,
  onBack,
  onAddToCart,
  onNavigateToAuth,
  onNavigateToProduct,
  onNavigateToCart,
  relatedProducts,
  currentUser,
  onLogout,
}: ProductDetailPageProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<string>('black');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { name: 'black', hex: '#000000' },
    { name: 'white', hex: '#FFFFFF' },
    { name: 'blue', hex: '#3B82F6' },
    { name: 'gray', hex: '#6B7280' },
  ];

  // Mock multiple images for the gallery
  const productImages = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const handleAddToCart = () => {
    onAddToCart(product.id);
    alert(`Added ${quantity} item(s) to cart - Size: ${selectedSize}, Color: ${selectedColor}`);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cartCount} 
        onNavigateToAuth={onNavigateToAuth} 
        onNavigateToCart={onNavigateToCart}
        currentUser={currentUser} 
        onLogout={onLogout} 
      />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <button onClick={onBack} className="hover:text-black transition-colors">
              <ArrowLeft className="h-4 w-4 inline mr-1" />
              Back
            </button>
            <span>/</span>
            <span>{product.category}</span>
            <span>/</span>
            <span className="text-black">{product.name}</span>
          </div>
        </div>

        {/* Product Detail Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              <div className="relative aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden mb-4 group">
                <img
                  src={productImages[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.isNew && (
                  <Badge className="absolute top-4 left-4 bg-black text-white">New</Badge>
                )}
                {discount > 0 && (
                  <Badge variant="destructive" className="absolute top-4 right-4">
                    -{discount}%
                  </Badge>
                )}
                
                {/* Image Navigation */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition-all ${
                      currentImageIndex === index ? 'border-black' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500 uppercase mb-2">{product.category}</p>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.name}</h1>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">(128 reviews)</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-gray-600 mb-8">
                Premium quality {product.category.toLowerCase()} crafted with attention to detail. 
                Made from high-quality materials for lasting comfort and style. Perfect for any occasion.
              </p>

              {/* Color Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3">
                  Color: <span className="font-normal capitalize">{selectedColor}</span>
                </label>
                <div className="flex gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color.name ? 'border-black scale-110' : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold">
                    Size: <span className="font-normal">{selectedSize}</span>
                  </label>
                  <button className="text-sm text-blue-600 hover:underline">Size Guide</button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 border-2 rounded-lg font-medium transition-all ${
                        selectedSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <label className="block text-sm font-semibold mb-3">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm text-gray-600">Only 12 items left in stock</span>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex gap-4 mb-8">
                <Button onClick={handleAddToCart} className="flex-1 bg-black hover:bg-gray-800 h-12 text-base">
                  Add to Cart
                </Button>
                <Button variant="outline" className="h-12 px-6" onClick={onNavigateToCart}>
                  Buy Now
                </Button>
              </div>

              {/* Features */}
              <div className="border-t pt-6 space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="h-5 w-5 text-gray-600" />
                  <span>Free shipping on orders over $100</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <RefreshCw className="h-5 w-5 text-gray-600" />
                  <span>30-day easy returns</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <ShieldCheck className="h-5 w-5 text-gray-600" />
                  <span>1-year warranty included</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Details Tabs */}
        <section className="container mx-auto px-4 py-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent"
              >
                Description
              </TabsTrigger>
              <TabsTrigger
                value="specifications"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent"
              >
                Reviews (128)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="py-6">
              <div className="prose max-w-none">
                <h3 className="text-xl font-semibold mb-4">Product Description</h3>
                <p className="text-gray-600 mb-4">
                  Experience unparalleled comfort and style with our {product.name}. Carefully crafted using premium materials,
                  this piece combines functionality with contemporary design. Whether you're dressing up or keeping it casual,
                  this versatile item is perfect for any occasion.
                </p>
                <p className="text-gray-600 mb-4">
                  Features include reinforced stitching for durability, breathable fabric for all-day comfort, and a modern
                  fit that flatters all body types. The attention to detail in every seam ensures this piece will be a
                  staple in your wardrobe for years to come.
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Premium quality materials</li>
                  <li>Modern, versatile design</li>
                  <li>Comfortable all-day wear</li>
                  <li>Easy care and maintenance</li>
                  <li>Sustainable production methods</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="py-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-4">Materials & Care</h4>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-b">
                      <dt className="text-gray-600">Material</dt>
                      <dd className="font-medium">100% Premium Cotton</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <dt className="text-gray-600">Care Instructions</dt>
                      <dd className="font-medium">Machine wash cold</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <dt className="text-gray-600">Origin</dt>
                      <dd className="font-medium">Made in USA</dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Size & Fit</h4>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-b">
                      <dt className="text-gray-600">Fit</dt>
                      <dd className="font-medium">Regular Fit</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <dt className="text-gray-600">Length</dt>
                      <dd className="font-medium">Standard</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <dt className="text-gray-600">Model Size</dt>
                      <dd className="font-medium">Model wears size M</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="py-6">
              <div className="space-y-6">
                {/* Review Summary */}
                <div className="flex items-start gap-8 pb-6 border-b">
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-2">4.5</div>
                    <div className="flex items-center justify-center mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <div className="text-sm text-gray-600">128 reviews</div>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center gap-3 mb-2">
                        <span className="text-sm w-12">{stars} star</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400"
                            style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : 5}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 w-12 text-right">
                          {stars === 5 ? 90 : stars === 4 ? 26 : 12}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="border-b pb-6 last:border-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="font-semibold mb-1">Sarah Johnson</div>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${i < 5 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-600">2 days ago</span>
                          </div>
                        </div>
                        <Badge variant="secondary">Verified Purchase</Badge>
                      </div>
                      <p className="text-gray-600 mb-3">
                        Absolutely love this product! The quality is outstanding and it fits perfectly. Highly recommend
                        to anyone looking for a great addition to their wardrobe.
                      </p>
                      <div className="text-sm text-gray-600">Size purchased: M</div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full">Load More Reviews</Button>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Related Products */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct) => (
                <div key={relatedProduct.id} onClick={() => onNavigateToProduct(relatedProduct.id)}>
                  <ProductCard {...relatedProduct} onAddToCart={onAddToCart} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}