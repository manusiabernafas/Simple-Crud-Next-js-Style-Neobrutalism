import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link
      to={`/products/${product._id}`}
      className="group bg-white rounded-xl border-3 border-black shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] transition-all duration-150 flex flex-col justify-between overflow-hidden"
    >
      <div>
        {/* Product Image */}
        <div className="relative overflow-hidden aspect-square border-b-3 border-black bg-[#F4F0EA]">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
          {product.featured && (
            <span className="absolute top-3 left-3 bg-[#FFE600] text-black font-black text-xs uppercase px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_#000] rounded">
              ★ Featured
            </span>
          )}
          {!product.inStock && (
            <span className="absolute top-3 right-3 bg-[#FF6EA7] text-black font-black text-xs uppercase px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_#000] rounded">
              Out of Stock
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-black bg-[#38D9A9] px-2 py-0.5 border-2 border-black rounded shadow-[1px_1px_0px_#000]">
              {product.category}
            </span>
            {/* Rating */}
            <div className="flex items-center bg-[#FEF9EF] px-2 py-0.5 border-2 border-black rounded text-xs font-bold shadow-[1px_1px_0px_#000]">
              <Star size={14} className="text-[#FF9F1C] fill-current mr-1" />
              <span>
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>
          </div>

          <h3 className="text-lg font-black text-black mb-1 line-clamp-1 group-hover:text-[#FF8A00] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm font-medium text-gray-700 mb-3 line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        {/* Price and Action Button */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-black text-black bg-[#A78BFA] px-2.5 py-0.5 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs font-bold text-gray-800">
            {product.inStock ? '✓ Ready to ship' : '✕ Unavailable'}
          </span>
        </div>

        {/* Action Button */}
        <button className="w-full bg-[#FFE600] hover:bg-[#FFDE59] text-black font-black py-2.5 px-4 rounded-lg border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center space-x-2 transition-all">
          <ShoppingCart size={18} />
          <span>View Details</span>
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
