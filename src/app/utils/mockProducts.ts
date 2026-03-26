// TODO: Replace with real product API when available
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew: boolean;
}

export const products: Product[] = [
  { id: 1, name: 'Classic White T-Shirt', price: 29.99, originalPrice: 39.99, image: 'https://images.unsplash.com/photo-1648483098902-7af8f711498f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHQtc2hpcnQlMjBwcm9kdWN0fGVufDF8fHx8MTc2ODc1MjEyMHww&ixlib=rb-4.1.0&q=80&w=1080', category: "Men's Basics", isNew: true },
  { id: 2, name: 'Premium Denim Jeans', price: 89.99, image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njg3MzUwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080', category: "Men's Denim", isNew: false },
  { id: 3, name: 'Leather Jacket', price: 199.99, originalPrice: 249.99, image: 'https://images.unsplash.com/photo-1588011025378-15f4778d2558?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGphY2tldCUyMGNsb3RoaW5nfGVufDF8fHx8MTc2ODc1MTg4OHww&ixlib=rb-4.1.0&q=80&w=1080', category: "Men's Outerwear", isNew: false },
  { id: 4, name: 'Summer Floral Dress', price: 79.99, image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzY4NzQyMDI1fDA&ixlib=rb-4.1.0&q=80&w=1080', category: "Women's Dresses", isNew: true },
  { id: 5, name: 'Designer Sneakers', price: 129.99, originalPrice: 159.99, image: 'https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc2ODczMzEyM3ww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Accessories', isNew: true },
  { id: 6, name: 'Streetwear Hoodie', price: 69.99, image: 'https://images.unsplash.com/photo-1711387718409-a05f62a3dc39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob29kaWUlMjBzdHJlZXR3ZWFyfGVufDF8fHx8MTc2ODc0NTkxNXww&ixlib=rb-4.1.0&q=80&w=1080', category: "Men's Streetwear", isNew: false },
  { id: 7, name: 'Fashion Accessories Set', price: 49.99, originalPrice: 69.99, image: 'https://images.unsplash.com/photo-1559070081-648fb00b2ed1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2Nlc3NvcmllcyUyMGZhc2hpb258ZW58MXx8fHwxNzY4ODA0ODE3fDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Accessories', isNew: true },
  { id: 8, name: 'Elegant Evening Dress', price: 149.99, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVuaW5nJTIwZHJlc3N8ZW58MXx8fHwxNzM3NDQ5OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080', category: "Women's Dresses", isNew: false },
  { id: 9, name: 'Casual Blazer', price: 119.99, image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBibGF6ZXJ8ZW58MXx8fHwxNzM3NDQ5OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080', category: "Men's Outerwear", isNew: true },
  { id: 10, name: 'Yoga Pants', price: 54.99, originalPrice: 74.99, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwcGFudHN8ZW58MXx8fHwxNzM3NDQ5OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080', category: "Women's Activewear", isNew: false },
  { id: 11, name: 'Running Shoes', price: 99.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXN8ZW58MXx8fHwxNzM3NDQ5OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Accessories', isNew: true },
  { id: 12, name: 'Knitted Sweater', price: 64.99, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrbml0dGVkJTIwc3dlYXRlcnxlbnwxfHx8fDE3Mzc0NDk5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080', category: "Women's Basics", isNew: false },
  { id: 13, name: 'Denim Jacket', price: 79.99, originalPrice: 99.99, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGphY2tldHxlbnwxfHx8fDE3Mzc0NDk5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080', category: "Men's Denim", isNew: false },
  { id: 14, name: 'High Waist Skirt', price: 44.99, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2lydCUyMGZhc2hpb258ZW58MXx8fHwxNzM3NDQ5OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080', category: "Women's Basics", isNew: true },
  { id: 15, name: 'Sports Watch', price: 149.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRjaCUyMGFjY2Vzc29yeXxlbnwxfHx8fDE3Mzc0NDk5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Accessories', isNew: false },
  { id: 16, name: 'Polo Shirt', price: 39.99, originalPrice: 54.99, image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xvJTIwc2hpcnR8ZW58MXx8fHwxNzM3NDQ5OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080', category: "Men's Basics", isNew: false },
];
