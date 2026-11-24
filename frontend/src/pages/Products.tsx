import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Product } from '../types';
import productService from '../services/productService';
import toast from 'react-hot-toast';

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';

  useEffect(() => {
    fetchProducts();
  }, [category, search, currentPage]);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await productService.getProducts({
        category: category || undefined,
        search: search || undefined,
        page: currentPage,
        limit: 12,
      });
      setProducts(response.data.products);
      setTotalPages(response.data.pagination.pages);
    } catch (error: any) {
      toast.error('Failed to load products');
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryChange = (newCategory: string) => {
    setCurrentPage(1);
    if (newCategory) {
      searchParams.set('category', newCategory);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  const categories = ['All', 'Men', 'Women', 'Accessories', 'Shoes', 'Sale'];

  return (
    <div className="min-h-screen bg-[#FEF9EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-block bg-[#FFE600] border-3 border-black px-5 py-2 rounded-xl shadow-[4px_4px_0px_#000] mb-2">
              <h1 className="text-3xl md:text-4xl font-black text-black uppercase tracking-tight">
                {category ? `${category} COLLECTION` : 'ALL PRODUCTS'}
              </h1>
            </div>
            {search && (
              <p className="font-bold text-gray-800 text-base mt-2 bg-white inline-block border-2 border-black px-3 py-1 rounded shadow-[2px_2px_0px_#000]">
                Search results for: <span className="text-[#FF6EA7]">"{search}"</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64">
            <div className="bg-white rounded-2xl border-3 border-black shadow-[5px_5px_0px_#000] p-6 sticky top-28">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center justify-between w-full mb-4 font-black uppercase text-base"
              >
                <span className="flex items-center">
                  <Filter size={20} className="mr-2" />
                  Categories & Filters
                </span>
                <ChevronDown
                  size={20}
                  className={`transform transition ${showFilters ? 'rotate-180' : ''}`}
                />
              </button>

              <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
                <h3 className="font-black text-black text-lg mb-4 uppercase tracking-wider border-b-2 border-black pb-2">
                  Category Filter
                </h3>
                <div className="space-y-2.5">
                  {categories.map((cat) => {
                    const isSelected = (cat === 'All' && !category) || cat === category;
                    return (
                      <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat === 'All' ? '' : cat)}
                        className={`block w-full text-left px-4 py-2.5 rounded-xl font-black text-sm uppercase transition-all border-2 border-black ${
                          isSelected
                            ? 'bg-[#FFE600] text-black shadow-[3px_3px_0px_#000] translate-x-[2px]'
                            : 'bg-[#FEF9EF] hover:bg-white text-black shadow-[2px_2px_0px_#000] hover:translate-x-[1px]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {isLoading ? (
              <LoadingSpinner />
            ) : products.length === 0 ? (
              <div className="text-center py-16 bg-white border-3 border-black rounded-2xl shadow-[5px_5px_0px_#000]">
                <p className="text-black font-black text-2xl uppercase mb-2">No products found</p>
                <p className="text-gray-700 font-bold">Try adjusting your filters or search keywords.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center items-center gap-3">
                    <button
                      onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="px-5 py-2.5 bg-white text-black font-black uppercase text-sm border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] hover:bg-[#FFE600] hover:translate-x-[1px] hover:translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Previous
                    </button>
                    <div className="flex gap-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-4 py-2 font-black rounded-xl border-2 border-black text-sm transition-all ${
                            currentPage === page
                              ? 'bg-[#FFE600] text-black shadow-[3px_3px_0px_#000]'
                              : 'bg-white hover:bg-gray-100 text-black shadow-[2px_2px_0px_#000]'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="px-5 py-2.5 bg-white text-black font-black uppercase text-sm border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] hover:bg-[#FFE600] hover:translate-x-[1px] hover:translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;
