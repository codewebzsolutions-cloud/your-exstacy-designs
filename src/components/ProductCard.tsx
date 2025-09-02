import { ShoppingCart } from 'lucide-react';
import { Product, CartItem } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onProductClick }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:bg-card/80">
      <CardContent className="p-0">
        <div className="relative">
          <div 
            className="aspect-square overflow-hidden cursor-pointer"
            onClick={() => onProductClick(product)}
          >
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          
          {!product.inStock && (
            <Badge 
              variant="secondary" 
              className="absolute top-3 left-3 bg-muted/90 text-muted-foreground"
            >
              Out of Stock
            </Badge>
          )}
          
          <div className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-background/80 backdrop-blur-sm hover:bg-background/90"
              onClick={(e) => {
                e.stopPropagation();
                if (product.inStock) {
                  onAddToCart(product);
                }
              }}
              disabled={!product.inStock}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div 
          className="p-4 cursor-pointer"
          onClick={() => onProductClick(product)}
        >
          <div className="space-y-2">
            <h3 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">
                ${product.price.toFixed(2)}
              </span>
              <Badge variant="outline" className="text-xs">
                {product.category}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}