import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductGrid from '../../../components/Products/ProductsGrid';
import FilterSidebar from '../../../components/SiderBar/FilterSidebar';

const MakeupProducts = () => {
  const { categoryName = 'all' } = useParams(); // Default to 'all'
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  // Define makeup categories
  const makeupCategories = [
    { id: 'all', name: 'All Products' },
    { id: 'face', name: 'Face'  },
    { id: 'lips', name: 'Lips'   },
    { id: 'eyes', name: 'Eyes'   },
    { id: 'cheeks', name: 'Cheeks'  },
    { id: 'nails', name: 'Nails' },
    { id: 'skincare', name: 'Skincare'  }
  ];

  // Filters state
  const [filters, setFilters] = useState({
    brand: '',
    priceMin: '',
    priceMax: '',
    discountMin: '',
    discountMax: ''
  });

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:3000/api/products/getProducts');
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Handle filter change
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      brand: '',
      priceMin: '',
      priceMax: '',
      discountMin: '',
      discountMax: ''
    });
    setCurrentPage(1);
  };

  // Handle category change - Updated path
  const handleCategoryChange = (categoryId) => {
    navigate(`/makeup-products/${categoryId}`);
    setCurrentPage(1);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    // Category filter from URL
    if (categoryName && categoryName.toLowerCase() !== 'all') {
      const selectedCategory = makeupCategories.find(cat => cat.id === categoryName.toLowerCase());
      if (selectedCategory) {
        // Check if product category matches main category or any subcategory
        const productCategory = product.category?.toLowerCase();
        const mainCategoryMatch = productCategory === selectedCategory.id;
        const subcategoryMatch = selectedCategory.subcategories?.some(sub => 
          productCategory?.includes(sub.toLowerCase())
        );
        
        if (!mainCategoryMatch && !subcategoryMatch) return false;
      }
    }
    
    // Brand filter
    if (filters.brand && !product.brand?.toLowerCase().includes(filters.brand.toLowerCase()))
      return false;
    // Price filter
    if (filters.priceMin && product.price < Number(filters.priceMin)) return false;
    if (filters.priceMax && product.price > Number(filters.priceMax)) return false;
    // Discount filter
    if (filters.discountMin && product.discount < Number(filters.discountMin)) return false;
    if (filters.discountMax && product.discount > Number(filters.discountMax)) return false;

    return true;
  });

  // Pagination
  const totalProducts = filteredProducts.length;
  const totalPages = Math.ceil(totalProducts / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  // Get current category name for display
  const currentCategory = makeupCategories.find(cat => cat.id === categoryName.toLowerCase()) || 
                         makeupCategories[0];

  if (loading) return <p className="p-6 text-gray-500">Loading products...</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header>
        <div className="bg-white px-6 py-4 border-b">
          <h1 className="text-2xl font-bold">
            {currentCategory.name}
            <span className="text-gray-500 ml-2">({totalProducts} items)</span>
          </h1>
        </div>
      </header>

      {/* Category Tabs */}
      <div className="bg-white border-b">
        <div className="px-6 py-2">
          <div className="flex space-x-1 overflow-x-auto scrollbar-hide">
            {makeupCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  categoryName === category.id
                    ? 'text-pink-600 border-b-2 border-pink-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Subcategory filter for current category */}
      {currentCategory.subcategories && currentCategory.subcategories.length > 0 && (
        <div className="bg-gray-50 border-b py-2 px-6">
          <div className="flex items-center space-x-4 overflow-x-auto">
            <span className="text-sm text-gray-500 whitespace-nowrap">Filter by:</span>
            <div className="flex space-x-2">
              {currentCategory.subcategories.map((subcat) => (
                <button
                  key={subcat}
                  onClick={() => handleFilterChange('brand', subcat)}
                  className={`px-3 py-1 text-xs rounded-full whitespace-nowrap transition ${
                    filters.brand === subcat
                      ? 'bg-pink-100 text-pink-700 border border-pink-300'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {subcat}
                </button>
              ))}
              {filters.brand && (
                <button
                  onClick={() => handleFilterChange('brand', '')}
                  className="px-3 py-1 text-xs text-gray-500 hover:text-gray-700"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex">
        <aside className="hidden md:block">
          <FilterSidebar 
            filters={filters} 
            onFilterChange={handleFilterChange} 
            onReset={resetFilters} 
          />
        </aside>

        <main className="flex-1 p-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found in {currentCategory.name}</p>
              <button
                onClick={resetFilters}
                className="mt-4 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700 transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <ProductGrid products={currentProducts} />

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-8 space-x-2">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
                    disabled={currentPage === 1}
                    className={`px-4 py-2 border rounded transition ${
                      currentPage === 1 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    Prev
                  </button>
                  {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    // Show only relevant page numbers for better UX
                    if (
                      pageNum === 1 ||
                      pageNum === totalPages ||
                      (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-10 h-10 rounded transition ${
                            pageNum === currentPage
                              ? 'bg-pink-600 text-white'
                              : 'bg-white border hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    } else if (
                      pageNum === currentPage - 2 ||
                      pageNum === currentPage + 2
                    ) {
                      return <span key={pageNum} className="px-2">...</span>;
                    }
                    return null;
                  })}
                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 border rounded transition ${
                      currentPage === totalPages 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Category Menu (hidden on desktop) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t z-10">
        <div className="flex overflow-x-auto px-2 py-2">
          {makeupCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`px-3 py-2 text-xs font-medium whitespace-nowrap flex-shrink-0 mx-1 rounded ${
                categoryName === category.id
                  ? 'bg-pink-100 text-pink-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MakeupProducts;