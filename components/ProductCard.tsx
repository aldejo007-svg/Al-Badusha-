
import React, { useState } from 'react';
import { Plus, Star, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-full overflow-hidden group">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {!imageError && product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 bg-gray-50">
            <ImageIcon className="w-12 h-12 mb-2" />
            <span className="text-xs font-medium text-gray-400">No Image</span>
          </div>
        )}
        
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded flex items-center gap-1 shadow-sm">
           <Star className="w-2.5 h-2.5 text-gold-500 fill-current" />
           <span className="text-[10px] font-bold text-gray-700">{product.rating}</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-3 flex flex-col flex-grow">
        <div className="mb-1">
          <span className="text-[10px] text-emerald-600 font-semibold tracking-wide uppercase bg-emerald-50 px-1.5 py-0.5 rounded-sm">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-sm md:text-base font-bold text-gray-800 mb-1 leading-tight line-clamp-2 min-h-[2.5em]">
          {product.name}
        </h3>
        
        {/* Description - Hidden on mobile to save space, visible on tablet+ */}
        <p className="hidden md:block text-gray-500 text-xs line-clamp-2 mb-3 flex-grow">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex flex-col">
            <span className="text-sm md:text-lg font-bold text-gray-900">
              ₹{product.price.toFixed(2)}
            </span>
            {product.stock !== undefined && product.stock < 10 && (
              <span className="text-[10px] text-red-500 font-medium">
                Only {product.stock} left
              </span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-emerald-600 active:bg-emerald-700 hover:bg-emerald-700 text-white p-2 md:p-2.5 rounded-full shadow-sm transition-all active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
