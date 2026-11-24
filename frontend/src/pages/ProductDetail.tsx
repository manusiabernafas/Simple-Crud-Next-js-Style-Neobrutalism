import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ArrowLeft, CheckCircle2 } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { Product } from '../types';
import productService from '../services/productService';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const data = await productService.getProductById(id!);
      setProduct(data);
      setSelectedSize(data.sizes[0] || '');
      setSelectedColor(data.colors[0] || '');
      setSelectedImage(data.imageUrl);
    } catch (error: any) {
      toast.error('Failed to load product');
      console.error('Error fetching product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    if (!selectedSize || !selectedColor) {
      toast.error('Please select size and color');
      return;
    }

    addToCart(product, quantity, selectedSize, selectedColor);
    toast.success('Added to cart!');
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FEF9EF]">
        <div className="text-center bg-white p-8 border-3 border-black rounded-2xl shadow-[6px_6px_0px_#000]">
          <h2 className="text-3xl font-black text-black mb-4 uppercase">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-2.5 bg-[#FFE600] font-black border-2 border-black rounded-xl shadow-[3px_3px_0px_#000]"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FEF9EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-black font-black uppercase text-sm mb-6 bg-white border-2 border-black px-4 py-2 rounded-xl shadow-[2px_2px_0px_#000] hover:bg-[#FFE600] transition-all"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Catalog
        </button>

        <div className="bg-white rounded-2xl border-3 border-black shadow-[7px_7px_0px_#000] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 p-6 sm:p-10">
            {/* Product Images */}
            <div>
              <div className="aspect-square rounded-xl overflow-hidden mb-4 border-3 border-black shadow-[4px_4px_0px_#000] bg-[#F4F0EA]">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(image)}
                      className={`aspect-square rounded-xl overflow-hidden border-2 border-black shadow-[2px_2px_0px_#000] transition-transform ${
                        selectedImage === image ? 'ring-4 ring-[#FFE600] scale-95' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-4">
                  <span className="text-xs font-black uppercase bg-[#38D9A9] text-black px-3 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
                    {product.category}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black text-black mt-3 leading-tight uppercase">
                    {product.name}
                  </h1>
                </div>

                {/* Rating */}
                <div className="flex items-center mb-6">
                  <div className="flex items-center bg-[#FEF9EF] border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0px_#000]">
                    <div className="flex items-center mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={`${
                            i < Math.floor(product.rating)
                              ? 'text-[#FF9F1C] fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-black">
                      {product.rating.toFixed(1)} ({product.reviewCount} customer reviews)
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-black text-black bg-[#A78BFA] px-4 py-1.5 border-3 border-black rounded-xl shadow-[4px_4px_0px_#000] inline-block">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                {/* Description */}
                <div className="bg-[#FEF9EF] border-2 border-black rounded-xl p-4 shadow-[3px_3px_0px_#000] mb-6">
                  <p className="text-black font-medium leading-relaxed">{product.description}</p>
                </div>

                {/* Size Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-black uppercase text-black mb-2">
                    Select Size
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 font-black rounded-xl border-2 border-black transition-all ${
                          selectedSize === size
                            ? 'bg-[#FFE600] text-black shadow-[3px_3px_0px_#000] translate-x-[1px] translate-y-[1px]'
                            : 'bg-white hover:bg-gray-100 text-black shadow-[2px_2px_0px_#000]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-black uppercase text-black mb-2">
                    Select Color
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 font-black rounded-xl border-2 border-black transition-all ${
                          selectedColor === color
                            ? 'bg-[#38D9A9] text-black shadow-[3px_3px_0px_#000] translate-x-[1px] translate-y-[1px]'
                            : 'bg-white hover:bg-gray-100 text-black shadow-[2px_2px_0px_#000]'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mb-6">
                  <label className="block text-sm font-black uppercase text-black mb-2">
                    Quantity
                  </label>
                  <div className="inline-flex items-center space-x-3 bg-[#FEF9EF] border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_#000]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-9 h-9 flex items-center justify-center bg-white border-2 border-black rounded-lg font-black text-lg hover:bg-[#FF6EA7] shadow-[1px_1px_0px_#000]"
                    >
                      -
                    </button>
                    <span className="text-xl font-black px-2">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center bg-white border-2 border-black rounded-lg font-black text-lg hover:bg-[#38D9A9] shadow-[1px_1px_0px_#000]"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Stock Status */}
                <div className="mb-8">
                  {product.inStock ? (
                    <span className="inline-flex items-center text-sm font-black text-black bg-[#4ADE80] px-3 py-1 border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
                      <CheckCircle2 size={16} className="mr-1.5" />
                      IN STOCK ({product.stockQuantity} ready to ship)
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-sm font-black text-black bg-[#FF6EA7] px-3 py-1 border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
                      OUT OF STOCK
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-[#FFE600] text-black font-black text-lg py-4 px-6 rounded-xl border-3 border-black shadow-[4px_4px_0px_#000] hover:bg-[#FFDE59] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                >
                  <ShoppingCart size={22} />
                  <span>ADD TO CART</span>
                </button>
                <button
                  className="px-5 py-4 border-3 border-black bg-white rounded-xl shadow-[4px_4px_0px_#000] hover:bg-[#FF6EA7] hover:text-white transition-all flex items-center justify-center"
                  title="Add to wishlist"
                >
                  <Heart size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
