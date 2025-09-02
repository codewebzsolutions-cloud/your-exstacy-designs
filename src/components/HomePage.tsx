import { ArrowRight, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Product, CartItem } from '../types';
import { ProductCard } from './ProductCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  featuredProducts: Product[];
  onShopNowClick: () => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function HomePage({ 
  featuredProducts, 
  onShopNowClick, 
  onProductClick, 
  onAddToCart 
}: HomePageProps) {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="w-fit">
                  New Collection 2025
                </Badge>
                <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
                  Premium T-Shirts for
                  <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Modern Life
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg">
                  Discover our curated collection of comfortable, sustainable, and stylish t-shirts designed for everyday wear.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={onShopNowClick}
                  className="group bg-primary hover:bg-primary/90"
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="bg-background/50 backdrop-blur-sm"
                >
                  View Collection
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-8">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">4.9/5 from 2,000+ reviews</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdC1zaGlydCUyMHdoaXRlfGVufDF8fHx8MTc1Njc5OTU1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Hero T-Shirt"
                className="relative z-10 w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-medium">Free Shipping</h3>
              <p className="text-sm text-muted-foreground">
                Free shipping on all orders over $50. Fast and reliable delivery.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-medium">Quality Guarantee</h3>
              <p className="text-sm text-muted-foreground">
                Premium materials and craftsmanship. Built to last and comfort.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <RefreshCw className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-medium">Easy Returns</h3>
              <p className="text-sm text-muted-foreground">
                30-day return policy. Not satisfied? Return it hassle-free.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-medium tracking-tight">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular t-shirts, carefully selected for their quality, comfort, and style.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onProductClick={onProductClick}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={onShopNowClick}
            className="bg-background/50 backdrop-blur-sm"
          >
            View All Products
          </Button>
        </div>
      </section>
    </div>
  );
}