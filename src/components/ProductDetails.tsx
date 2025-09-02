import { useState } from 'react';
import { ArrowLeft, ShoppingCart, Heart, Share, Star } from 'lucide-react';
import { Product } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailsProps {
  product: Product;
  onBackToShop: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function ProductDetails({ product, onBackToShop, onAddToCart }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [quantity, setQuantity] = useState<number>(1);

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const handleAddToCart = () => {
    if (product.inStock) {
      onAddToCart(product, selectedSize);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Button 
        variant="ghost" 
        onClick={onBackToShop}
        className="mb-8 -ml-4"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Shop
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="space-y-4">
          <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-0">
              <div className="aspect-square">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </CardContent>
          </Card>
          
          {/* Additional images placeholder */}
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="aspect-square bg-muted/30 border-border/50">
                <CardContent className="p-0 h-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-muted-foreground/20 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline">{product.category}</Badge>
              <Badge variant={product.inStock ? "default" : "secondary"}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>
            
            <h1 className="text-3xl font-medium tracking-tight">{product.name}</h1>
            
            <div className="flex items-center gap-4">
              <span className="text-2xl font-medium">${product.price.toFixed(2)}</span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm text-muted-foreground ml-2">(142 reviews)</span>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <Separator />

          {/* Size Selection */}
          <div className="space-y-4">
            <h3 className="font-medium">Size</h3>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSize(size)}
                  className="w-12 h-12"
                >
                  {size}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              <a href="#" className="underline hover:no-underline">Size guide</a>
            </p>
          </div>

          {/* Quantity */}
          <div className="space-y-4">
            <h3 className="font-medium">Quantity</h3>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-10 w-10"
              >
                -
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
                className="h-10 w-10"
              >
                +
              </Button>
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="space-y-4">
            <Button 
              size="lg" 
              className="w-full"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
            
            <div className="flex gap-2">
              <Button variant="outline" size="lg" className="flex-1">
                <Heart className="mr-2 h-4 w-4" />
                Save
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                <Share className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>

          {/* Product Details */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <h4 className="font-medium">Product Details</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Material:</span>
                  <span>100% Organic Cotton</span>
                </div>
                <div className="flex justify-between">
                  <span>Fit:</span>
                  <span>Regular</span>
                </div>
                <div className="flex justify-between">
                  <span>Care:</span>
                  <span>Machine wash cold</span>
                </div>
                <div className="flex justify-between">
                  <span>Origin:</span>
                  <span>Made in USA</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}