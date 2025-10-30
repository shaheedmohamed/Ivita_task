import { useSelector } from 'react-redux';
import { useTranslation } from '../../utils/translations';
import ProductCard from './ProductCard';
import LoadingSpinner from '../UI/LoadingSpinner';
import ErrorMessage from '../UI/ErrorMessage';

const ProductGrid = ({ products, loading, error, onViewDetails }) => {
  const language = useSelector((state) => state.language.current);
  const t = useTranslation(language);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <p>{t('noProducts')}</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
