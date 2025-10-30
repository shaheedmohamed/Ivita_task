import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../store/categoriesSlice';
import { fetchBrands } from '../../store/brandsSlice';
import { useTranslation } from '../../utils/translations';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const Sidebar = ({ onCategorySelect, onBrandSelect, selectedCategory, selectedBrand }) => {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.language.current);
  const { items: categories, loading: categoriesLoading } = useSelector((state) => state.categories);
  const { items: brands, loading: brandsLoading } = useSelector((state) => state.brands);
  const t = useTranslation(language);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchBrands({ limit: 100 }));
  }, [dispatch]);

  const isRTL = language === 'ar';
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <aside className="sidebar">
      {/* Categories Section */}
      <div className="sidebar-section">
        <h2 className="sidebar-title">{t('categories')}</h2>
        {categoriesLoading ? (
          <div className="loading-text">{t('loading')}</div>
        ) : (
          <ul className="sidebar-list">
            <li>
              <button
                onClick={() => onCategorySelect(null)}
                className={`sidebar-item ${!selectedCategory ? 'active' : ''}`}
              >
                {t('allCategories')}
              </button>
            </li>
            {categories?.map((category) => (
              <li key={category.id}>
                <button
                  onClick={() => onCategorySelect(category.id)}
                  className={`sidebar-item ${selectedCategory === category.id ? 'active' : ''}`}
                >
                  {language === 'ar' 
                    ? (category.Langs?.find(l => l.lang === 'ar')?.name || category.name) 
                    : (category.Langs?.find(l => l.lang === 'en')?.name || category.name)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Brands Section */}
      <div className="sidebar-section">
        <h2 className="sidebar-title">{t('brands')}</h2>
        {brandsLoading ? (
          <div className="loading-text">{t('loading')}</div>
        ) : (
          <ul className="sidebar-list">
            <li>
              <button
                onClick={() => onBrandSelect(null)}
                className={`sidebar-item ${!selectedBrand ? 'active' : ''}`}
              >
                {t('allBrands')}
              </button>
            </li>
            {brands?.slice(0, 20).map((brand) => (
              <li key={brand.id}>
                <button
                  onClick={() => onBrandSelect(brand.id)}
                  className={`sidebar-item ${selectedBrand === brand.id ? 'active' : ''}`}
                >
                  {language === 'ar' 
                    ? (brand.ar?.name || brand.name) 
                    : (brand.en?.name || brand.name)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
