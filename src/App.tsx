import { useState, useEffect } from 'react';
import { PageType, Product, CartItem } from './types';
import { mockProducts } from './data/products';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ProductListing } from './components/ProductListing';
import { ProductDetails } from './components/ProductDetails';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { CartDrawer } from './components/CartDrawer';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDarkMode = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    setIsDarkMode(initialDarkMode);
    document.documentElement.classList.toggle('dark', initialDarkMode);
  }, []);

  // Theme toggle handler
  const handleThemeToggle = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark', newDarkMode);
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
  };

  // Navigation handlers
  const handlePageChange = (page: PageType) => {
    setCurrentPage(page);
    if (page !== 'product') {
      setSelectedProduct(null);
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  const handleShopNowClick = () => {
    setCurrentPage('shop');
  };

  const handleBackToShop = () => {
    setCurrentPage('shop');
    setSelectedProduct(null);
  };

  // Cart handlers
  const handleAddToCart = (product: Product, size: string = 'M') => {
    const existingItemIndex = cartItems.findIndex(
      item => item.product.id === product.id && item.size === size
    );

    if (existingItemIndex >= 0) {
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += 1;
      setCartItems(updatedItems);
    } else {
      setCartItems([...cartItems, { product, quantity: 1, size }]);
    }
    
    toast.success(`${product.name} added to cart!`, {
      description: `Size: ${size}`,
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(productId);
      return;
    }

    setCartItems(cartItems.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (productId: string) => {
    const item = cartItems.find(item => item.product.id === productId);
    setCartItems(cartItems.filter(item => item.product.id !== productId));
    
    if (item) {
      toast.success(`${item.product.name} removed from cart`);
    }
  };

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            featuredProducts={mockProducts}
            onShopNowClick={handleShopNowClick}
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
          />
        );
      case 'shop':
        return (
          <ProductListing
            products={mockProducts}
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
          />
        );
      case 'product':
        return selectedProduct ? (
          <ProductDetails
            product={selectedProduct}
            onBackToShop={handleBackToShop}
            onAddToCart={handleAddToCart}
          />
        ) : null;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPage={currentPage}
        onPageChange={handlePageChange}
        cartItems={cartItems}
        onCartToggle={handleCartToggle}
        isDarkMode={isDarkMode}
        onThemeToggle={handleThemeToggle}
      />
      
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      
      <Footer />
      
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
      
      <Toaster 
        position="bottom-right"
        toastOptions={{
          duration: 3000,
        }}
      />
    </div>
  );
}