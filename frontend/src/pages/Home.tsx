import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, Truck, Sparkles, Tag, Flame } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Product } from '../types';
import productService from '../services/productService';
import toast from 'react-hot-toast';

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const products = await productService.getFeaturedProducts(6);
      setFeaturedProducts(products);
    } catch (error: any) {
      toast.error('Failed to load featured products');
      console.error('Error fetching featured products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEF9EF]">
      {/* Hero Section */}
      <section className="relative border-b-4 border-black bg-[#FFE600] overflow-hidden py-16 md:py-24">
        {/* Background decorative neo elements */}
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#FF6EA7] rounded-full border-4 border-black shadow-[6px_6px_0px_#000] hidden lg:block"></div>
        <div className="absolute bottom-6 right-24 w-28 h-28 bg-[#38D9A9] border-4 border-black shadow-[4px_4px_0px_#000] rotate-12 hidden lg:block"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Tag / Badge */}
            <div className="inline-flex items-center space-x-2 bg-white border-3 border-black px-4 py-1.5 rounded-full shadow-[3px_3px_0px_#000] mb-6">
              <Flame size={20} className="text-[#FF8A00]" />
              <span className="font-black text-sm uppercase tracking-wider text-black">
                NEW SEASON DROPS 2026
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-black leading-none tracking-tight mb-6 uppercase">
              ELEVATE YOUR STYLE WITH <span className="bg-[#FF6EA7] text-white px-2 py-0.5 border-3 border-black shadow-[4px_4px_0px_#000] inline-block -rotate-1">NOVATHREADS</span>
            </h1>

            <p className="text-xl md:text-2xl font-bold text-black mb-8 leading-snug max-w-2xl">
              Streetwear aesthetic meets contemporary comfort. Bold silhouettes, raw textures, and zero compromises.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-black text-[#FFE600] border-3 border-black rounded-xl font-black text-lg shadow-[5px_5px_0px_#FF6EA7] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#FF6EA7] transition-all"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="ml-2" size={22} />
              </Link>
              <Link
                to="/products?category=Sale"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-black border-3 border-black rounded-xl font-black text-lg shadow-[5px_5px_0px_#000] hover:bg-[#38D9A9] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#000] transition-all"
              >
                <span>EXPLORE SALE</span>
                <Sparkles className="ml-2 text-[#FF9F1C]" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Neobrutalist Features Section */}
      <section className="py-16 border-b-4 border-black bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#38D9A9] border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#000] transition-all">
              <div className="bg-white p-3 border-2 border-black rounded-xl inline-block shadow-[2px_2px_0px_#000] mb-4">
                <Truck className="text-black" size={32} />
              </div>
              <h3 className="text-2xl font-black text-black mb-2 uppercase">
                Fast & Free Shipping
              </h3>
              <p className="font-bold text-black text-base">
                Enjoy free worldwide shipping on every single order above $50 with live tracking.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#FF6EA7] border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#000] transition-all">
              <div className="bg-white p-3 border-2 border-black rounded-xl inline-block shadow-[2px_2px_0px_#000] mb-4">
                <ShieldCheck className="text-black" size={32} />
              </div>
              <h3 className="text-2xl font-black text-black mb-2 uppercase">
                100% Secure Checkout
              </h3>
              <p className="font-bold text-black text-base">
                Bank-level encryption and full consumer protection on all payments and orders.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#FFE600] border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#000] transition-all">
              <div className="bg-white p-3 border-2 border-black rounded-xl inline-block shadow-[2px_2px_0px_#000] mb-4">
                <TrendingUp className="text-black" size={32} />
              </div>
              <h3 className="text-2xl font-black text-black mb-2 uppercase">
                Trendsetting Cuts
              </h3>
              <p className="font-bold text-black text-base">
                Fresh drops weekly curated by independent underground fashion designers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-white border-3 border-black px-6 py-2 rounded-2xl shadow-[5px_5px_0px_#000] mb-4">
              <h2 className="text-3xl md:text-5xl font-black text-black uppercase tracking-tight">
                ★ FEATURED DROPS ★
              </h2>
            </div>
            <p className="font-bold text-gray-800 text-lg max-w-xl mx-auto">
              Our most coveted street pieces. Built to last, engineered for expression.
            </p>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              <div className="text-center mt-14">
                <Link
                  to="/products"
                  className="inline-flex items-center px-10 py-4 bg-[#FFE600] text-black border-3 border-black rounded-xl font-black text-xl shadow-[5px_5px_0px_#000] hover:bg-[#FFDE59] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#000] transition-all"
                >
                  <span>BROWSE CATALOG</span>
                  <ArrowRight className="ml-3" size={24} />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-[#FEF9EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-block bg-[#A78BFA] border-3 border-black px-6 py-2 rounded-2xl shadow-[5px_5px_0px_#000]">
              <h2 className="text-3xl md:text-4xl font-black text-black uppercase">
                SHOP BY CATEGORY
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Men', color: 'bg-[#38D9A9]', icon: '👕', badge: 'Casual & Outer' },
              { name: 'Women', color: 'bg-[#FF6EA7]', icon: '👗', badge: 'Trendy & Chic' },
              { name: 'Accessories', color: 'bg-[#FFE600]', icon: '🧢', badge: 'Caps, Bags, Belts' },
              { name: 'Shoes', color: 'bg-[#FF9F1C]', icon: '👟', badge: 'Sneakers & Boots' },
            ].map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${cat.name}`}
                className={`group relative h-72 rounded-2xl overflow-hidden border-3 border-black ${cat.color} p-6 flex flex-col justify-between shadow-[6px_6px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#000] transition-all`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-5xl">{cat.icon}</span>
                  <span className="bg-white text-black font-black text-xs uppercase px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
                    {cat.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl font-black text-black mb-1 uppercase group-hover:underline">
                    {cat.name}
                  </h3>
                  <p className="font-bold text-black flex items-center space-x-1 text-sm">
                    <span>EXPLORE NOW</span>
                    <ArrowRight size={16} />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
