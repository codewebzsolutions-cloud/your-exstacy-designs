import { ShoppingCart, Sun, Moon, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { PageType, CartItem } from '../types';

interface HeaderProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  cartItems: CartItem[];
  onCartToggle: () => void;
  isDarkMode: boolean;
  onThemeToggle: () => void;
}

export function Header({ 
  currentPage, 
  onPageChange, 
  cartItems, 
  onCartToggle, 
  isDarkMode, 
  onThemeToggle 
}: HeaderProps) {
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => onPageChange('home')}
              className="text-xl font-medium transition-colors hover:text-primary"
            >
              Your Exstacy Desgins
            </button>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onPageChange('home')}
              className={`transition-colors hover:text-primary ${
                currentPage === 'home' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onPageChange('shop')}
              className={`transition-colors hover:text-primary ${
                currentPage === 'shop' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Shop
            </button>
            <button
              onClick={() => onPageChange('about')}
              className={`transition-colors hover:text-primary ${
                currentPage === 'about' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              About
            </button>
            <button
              onClick={() => onPageChange('contact')}
              className={`transition-colors hover:text-primary ${
                currentPage === 'contact' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onThemeToggle}
              className="h-9 w-9"
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onCartToggle}
              className="relative h-9 w-9"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartItemCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden h-9 w-9">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}