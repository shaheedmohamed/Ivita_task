import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsByCategory, searchProducts } from '../store/productsSlice';
import Header from '../components/Layout/Header';
import Sidebar from '../components/Layout/Sidebar';
import ProductGrid from '../components/Products/ProductGrid';
import ProductModal from '../components/Products/ProductModal';

const Home = () => {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.language.current);
  const { items: products, searchResults, loading, error } = useSelector((state) => state.products);
  const categories = useSelector((state) => state.categories.items);
  
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [searchTimeout, setSearchTimeout] = useState(null);

  // Auto-select first category on load
  useEffect(() => {
    if (categories?.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories, selectedCategory]);

  // Fetch products based on category and brand
  useEffect(() => {
    if (!searchQuery && selectedCategory) {
      const params = {
        limit: 50,
        offset: 0,
      };
      
      if (selectedBrand) {
        params.brand_id = selectedBrand;
      }

      dispatch(fetchProductsByCategory({ categoryId: selectedCategory, params }));
    }
  }, [selectedCategory, selectedBrand, dispatch, searchQuery]);

  // Handle search with debounce
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    if (query.trim().length > 0) {
      const timeout = setTimeout(() => {
        dispatch(searchProducts({ 
          name: query, 
          params: { 
            limit: 50, 
            offset: 0,
            ...(selectedBrand && { brand_id: selectedBrand })
          } 
        }));
      }, 500);
      setSearchTimeout(timeout);
    }
  }, [dispatch, selectedBrand, searchTimeout]);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setSearchQuery('');
  };

  const handleBrandSelect = (brandId) => {
    setSelectedBrand(brandId);
  };

  const handleViewDetails = (product) => {
    setSelectedProductId(product.id);
  };

  const handleCloseModal = () => {
    setSelectedProductId(null);
  };

  // Determine which products to display
  const displayProducts = searchQuery.trim().length > 0 
    ? searchResults || [] 
    : products || [];

  return (
    <div className={`app-container ${language === 'ar' ? 'rtl' : 'ltr'}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Header onSearchChange={handleSearch} searchValue={searchQuery} />
      
      <div className="main-layout">
        <Sidebar
          onCategorySelect={handleCategorySelect}
          onBrandSelect={handleBrandSelect}
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
        />
        
        <main className="products-container">
          <ProductGrid
            products={displayProducts}
            loading={loading}
            error={error}
            onViewDetails={handleViewDetails}
          />
        </main>
      </div>

      {selectedProductId && (
        <ProductModal
          productId={selectedProductId}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Home;
