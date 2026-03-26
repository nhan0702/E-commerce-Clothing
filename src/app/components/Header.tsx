import { useState } from 'react';
import { Search, ShoppingCart, Heart, LogOut, User as UserIcon, ShoppingBag, LayoutDashboard } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';
import type { User } from '@/app/utils/authApi';

interface HeaderProps {
  cartCount: number;
  onNavigateToAuth: () => void;
  onNavigateToCart?: () => void;
  onNavigateToHome?: () => void;
  onCategoryClick?: (category: string) => void;
  onNavigateToProfile?: () => void;
  onNavigateToOrders?: () => void;
  onNavigateToDashboard?: () => void;
  currentUser?: User | null;
  onLogout?: () => void;
}

export function Header({ cartCount, onNavigateToAuth, onNavigateToCart, onNavigateToHome, onCategoryClick, onNavigateToProfile, onNavigateToOrders, onNavigateToDashboard, currentUser, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category: string) => {
    if (onCategoryClick) {
      onCategoryClick(category);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="py-2 text-sm text-center bg-black text-white">
          <p>Free shipping on orders over $100 | Shop Now</p>
        </div>

        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={onNavigateToHome}>
            <h1 className="text-xl md:text-2xl font-bold">Stylex</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => handleCategoryClick('new')}
              className="hover:text-gray-600 transition-colors"
            >
              New Arrivals
            </button>
            <button 
              onClick={() => handleCategoryClick('men')}
              className="hover:text-gray-600 transition-colors"
            >
              Men
            </button>
            <button 
              onClick={() => handleCategoryClick('women')}
              className="hover:text-gray-600 transition-colors"
            >
              Women
            </button>
            <button 
              onClick={() => handleCategoryClick('accessories')}
              className="hover:text-gray-600 transition-colors"
            >
              Accessories
            </button>
            <button 
              onClick={() => handleCategoryClick('sale')}
              className="hover:text-gray-600 transition-colors text-red-600 font-semibold"
            >
              Sale
            </button>
          </nav>

          {/* Icons and Auth Buttons */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart size={20} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={onNavigateToCart}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {cartCount}
                </Badge>
              )}
            </Button>

            {/* User Menu or Login */}
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center hover:opacity-80 transition-opacity">
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={currentUser.avatar_url ?? 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y'}
                        alt={currentUser.first_name}
                      />
                      <AvatarFallback>
                        <img src="https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y" alt="avatar" />
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-2 border-b">
                    <p className="font-semibold">{currentUser.first_name} {currentUser.last_name}</p>
                    <p className="text-sm text-gray-600">{currentUser.email}</p>
                  </div>
                  <DropdownMenuItem onClick={onNavigateToProfile}>
                    <UserIcon className="mr-2 h-4 w-4" />
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onNavigateToOrders}>
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    My Orders
                  </DropdownMenuItem>
                  {(currentUser.role === 'ADMIN' || currentUser.role === 'STAFF') && (
                    <DropdownMenuItem onClick={onNavigateToDashboard}>
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={onLogout} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={onNavigateToAuth} variant="ghost">
                <UserIcon className="mr-2 h-4 w-4" />
                Login
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 flex flex-col gap-3">
            <button 
              onClick={() => handleCategoryClick('new')}
              className="hover:text-gray-600 transition-colors py-2 text-left"
            >
              New Arrivals
            </button>
            <button 
              onClick={() => handleCategoryClick('men')}
              className="hover:text-gray-600 transition-colors py-2 text-left"
            >
              Men
            </button>
            <button 
              onClick={() => handleCategoryClick('women')}
              className="hover:text-gray-600 transition-colors py-2 text-left"
            >
              Women
            </button>
            <button 
              onClick={() => handleCategoryClick('accessories')}
              className="hover:text-gray-600 transition-colors py-2 text-left"
            >
              Accessories
            </button>
            <button 
              onClick={() => handleCategoryClick('sale')}
              className="hover:text-gray-600 transition-colors py-2 text-left text-red-600 font-semibold"
            >
              Sale
            </button>
            <div className="pt-3 border-t">
              {currentUser ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 py-2">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={currentUser.avatar_url ?? 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y'}
                        alt={currentUser.first_name}
                      />
                      <AvatarFallback>
                        <img src="https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y" alt="avatar" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{currentUser.first_name} {currentUser.last_name}</p>
                      <p className="text-xs text-gray-600">{currentUser.email}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full justify-start" onClick={onLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={onNavigateToAuth}>Sign In</Button>
                  <Button className="flex-1 bg-black hover:bg-gray-800" onClick={onNavigateToAuth}>Sign Up</Button>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}