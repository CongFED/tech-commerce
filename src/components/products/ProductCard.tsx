import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { Product } from '@/data/products';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="relative rounded-2xl overflow-hidden gradient-card border border-border/30 shadow-card hover:shadow-elevated transition-all duration-300">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Discount badge */}
          {product.originalPrice && (
            <div className="absolute top-3 left-3 px-3 py-1 gradient-gold text-navy text-sm font-semibold rounded-full">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </div>
          )}

          {/* Quick actions */}
          <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="w-12 h-12 rounded-full bg-primary text-navy flex items-center justify-center shadow-gold"
            >
              <ShoppingCart className="w-5 h-5" />
            </motion.button>
            <Link 
              to={`/products/${product.slug}`}
              className="w-12 h-12 rounded-full bg-foreground/10 backdrop-blur-sm text-foreground flex items-center justify-center border border-foreground/20 hover:border-primary hover:text-primary transition-colors"
            >
              <Eye className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="text-xs text-primary mb-2">{product.category}</div>
          <h3 className="font-serif font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="text-sm font-medium text-foreground">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews} đánh giá)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-serif text-lg font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
