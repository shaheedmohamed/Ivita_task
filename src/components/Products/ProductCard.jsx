import { useSelector } from 'react-redux';
import { useTranslation } from '../../utils/translations';
import { ShoppingCart, Eye } from 'lucide-react';

const ProductCard = ({ product, onViewDetails }) => {
  const language = useSelector((state) => state.language.current);
  const t = useTranslation(language);

  const productName = language === 'ar' 
    ? (product.langs?.find(l => l.lang === 'ar')?.name || product.name) 
    : (product.langs?.find(l => l.lang === 'en')?.name || product.name);
  const brandName = language === 'ar' 
    ? (product.brand_info?.meta?.ar?.name || product.brand_name) 
    : (product.brand_info?.meta?.en?.name || product.brand_name);

  return (
    <div className="product-card">
      <div className="product-image-container">
        {product.imgs?.[0]?.img ? (
          <img
            src={product.imgs[0].img}
            alt={productName}
            className="product-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300?text=No+Image';
            }}
          />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#999' }}>
            <span>No Image</span>
          </div>
        )}
        {product.discount > 0 && (
          <div className="sale-badge">
            {t('onSale')}
          </div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{productName}</h3>
        {brandName && (
          <p className="product-brand">{brandName}</p>
        )}

        <div className="product-price-container">
          <span className="product-price">
            {product.sale_price || product.price} SAR
          </span>
          {product.discount > 0 && (
            <span className="product-old-price">
              {product.price} SAR
            </span>
          )}
        </div>

        <div className="product-actions">
          <button
            onClick={() => onViewDetails(product)}
            className="btn btn-primary"
          >
            <Eye size={16} />
            <span>{t('viewDetails')}</span>
          </button>
          <button className="btn btn-success">
            <ShoppingCart size={16} />
          </button>
        </div>

        {product.stock === 0 && (
          <div className="out-of-stock">
            Out of Stock
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
