import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductGrid from '../../../components/Products/ProductsGrid';
import FilterSidebar from '../../../components/SiderBar/FilterSidebar';

const SkinProducts = () => {
  const { categoryName = 'all' } = useParams(); // Default to 'all'
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  // Define skincare categories
  const skincareCategories = [
    { id: 'all', name: 'All Skincare' },
    { id: 'serum', name: 'Serum', subcategories: ['Vitamin C', 'Hyaluronic Acid', 'Retinol', 'Niacinamide'] },
    { id: 'moisturizer', name: 'Moisturizer', subcategories: ['Cream', 'Lotion', 'Gel', 'Night Cream'] },
    { id: 'facewash', name: 'Face Wash', subcategories: ['Cleanser', 'Face Wash', 'Exfoliator', 'Scrub'] },
    { id: 'sunscreen', name: 'Sunscreen', subcategories: ['SPF 30', 'SPF 50', 'Mineral', 'Chemical'] },
    { id: 'toner', name: 'Toner', subcategories: ['Hydrating', 'Exfoliating', 'pH Balancing'] },
    { id: 'mask', name: 'Face Mask', subcategories: ['Sheet Mask', 'Clay Mask', 'Sleeping Mask'] }
  ];

  // Filters state
  const [filters, setFilters] = useState({
    brand: '',
    priceMin: '',
    priceMax: '',
    discountMin: '',
    discountMax: ''
  });

  // Fetch products from backend - SAME API as Makeup for now
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Using same API as MakeupProducts for now
        const res = await axios.get('http://localhost:3000/api/products/getProducts');
        
        // Temporary: Filter or map products for skincare
        // For now, we'll use all products but you can filter later
        const skincareProducts = res.data.filter(product => {
          // If you want to show only skincare products from the same API
          // You can check product.category or product.type
          if (categoryName === 'all') return true;
          
          // Mock filtering based on category name
          const productName = product.name?.toLowerCase() || '';
          const productCategory = product.category?.toLowerCase() || '';
          
          if (categoryName === 'serum') {
            return productName.includes('serum') || productCategory.includes('serum');
          } else if (categoryName === 'moisturizer') {
            return productName.includes('cream') || productName.includes('moisturizer') || 
                   productCategory.includes('cream') || productCategory.includes('moisturizer');
          } else if (categoryName === 'facewash') {
            return productName.includes('face wash') || productName.includes('cleanser') || 
                   productCategory.includes('face wash') || productCategory.includes('cleanser');
          }
          return true;
        });
        
        setProducts(skincareProducts);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryName]);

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

  // Handle category change
  const handleCategoryChange = (categoryId) => {
    navigate(`/skincare-products/${categoryId}`);
    setCurrentPage(1);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    // Category filter from URL
    if (categoryName && categoryName.toLowerCase() !== 'all') {
      const selectedCategory = skincareCategories.find(cat => cat.id === categoryName.toLowerCase());
      if (selectedCategory) {
        // Check if product category matches main category or any subcategory
        const productCategory = product.category?.toLowerCase() || '';
        const productName = product.name?.toLowerCase() || '';
        const productDescription = product.description?.toLowerCase() || '';
        
        const mainCategoryMatch = productCategory === selectedCategory.id;
        const nameMatch = productName.includes(selectedCategory.id);
        const subcategoryMatch = selectedCategory.subcategories?.some(sub => 
          productCategory.includes(sub.toLowerCase()) || 
          productName.includes(sub.toLowerCase()) ||
          productDescription.includes(sub.toLowerCase())
        );
        
        if (!mainCategoryMatch && !nameMatch && !subcategoryMatch) return false;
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
  const currentCategory = skincareCategories.find(cat => cat.id === categoryName.toLowerCase()) || 
                         skincareCategories[0];

  if (loading) return <p className="p-6 text-gray-500">Loading products...</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header>
        <div className="bg-white px-6 py-4 border-b">
          <h1 className="text-2xl font-bold">
            Skincare - {currentCategory.name}
            <span className="text-gray-500 ml-2">({totalProducts} items)</span>
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Premium skincare products for your beauty routine
          </p>
        </div>
      </header>

      {/* Category Tabs */}
      {/* <div className="bg-white border-b">
        <div className="px-6 py-2">
          <div className="flex space-x-1 overflow-x-auto scrollbar-hide">
            {skincareCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  categoryName === category.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div> */}

      {/* Subcategory filter for current category */}
      {currentCategory.subcategories && currentCategory.subcategories.length > 0 && (
        <div className="bg-gray-50 border-b py-2 px-6">
          <div className="flex items-center space-x-4 overflow-x-auto">
            <span className="text-sm text-gray-500 whitespace-nowrap">Filter by type:</span>
            <div className="flex space-x-2">
              {currentCategory.subcategories.map((subcat) => (
                <button
                  key={subcat}
                  onClick={() => handleFilterChange('brand', subcat)}
                  className={`px-3 py-1 text-xs rounded-full whitespace-nowrap transition ${
                    filters.brand === subcat
                      ? 'bg-blue-100 text-blue-700 border border-blue-300'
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
            category="skincare"
          />
        </aside>

        <main className="flex-1 p-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No skincare products found in {currentCategory.name}</p>
              <button
                onClick={resetFilters}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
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
                              ? 'bg-blue-600 text-white'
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
          {skincareCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`px-3 py-2 text-xs font-medium whitespace-nowrap flex-shrink-0 mx-1 rounded ${
                categoryName === category.id
                  ? 'bg-blue-100 text-blue-600'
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

export default SkinProducts;