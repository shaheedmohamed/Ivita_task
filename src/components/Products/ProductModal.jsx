import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetails, clearSelectedProduct } from '../../store/productsSlice';
import { useTranslation } from '../../utils/translations';
import { X, ShoppingCart } from 'lucide-react';
import LoadingSpinner from '../UI/LoadingSpinner';

const ProductModal = ({ productId, onClose }) => {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.language.current);
  const { selectedProduct, loading } = useSelector((state) => state.products);
  const t = useTranslation(language);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductDetails(productId));
    }
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [productId, dispatch]);

  if (!productId) return null;

  const product = selectedProduct;
  const productName = product 
    ? (language === 'ar' 
      ? (product.langs?.find(l => l.lang === 'ar')?.name || product.name) 
      : (product.langs?.find(l => l.lang === 'en')?.name || product.name)) 
    : '';
  const brandName = product 
    ? (language === 'ar' 
      ? (product.brand_info?.meta?.ar?.name || product.brand_name) 
      : (product.brand_info?.meta?.en?.name || product.brand_name)) 
    : '';
  const description = product 
    ? (language === 'ar' 
      ? (product.langs?.find(l => l.lang === 'ar')?.description || product.description) 
      : (product.langs?.find(l => l.lang === 'en')?.description || product.description)) 
    : '';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{t('productDetails')}</h2>
          <button onClick={onClose} className="modal-close">
            <X size={24} />
          </button>
        </div>

        {loading ? (
          <div style={{ padding: '2rem' }}>
            <LoadingSpinner />
          </div>
        ) : product ? (
          <div className="modal-body">
            <div className="modal-grid">
              <div className="modal-image-container">
                {product.imgs?.[0]?.img ? (
                  <img
                    src={product.imgs[0].img}
                    alt={productName}
                    className="modal-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/500?text=No+Image';
                    }}
                  />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#999' }}>
                    <span>No Image</span>
                  </div>
                )}
              </div>

              <div className="modal-details">
                <h1>{productName}</h1>
                {brandName && <p>{brandName}</p>}

                <div className="modal-price-container">
                  <span className="modal-price">
                    {product.sale_price || product.price} SAR
                  </span>
                  {product.discount > 0 && (
                    <span className="modal-old-price">
                      {product.price} SAR
                    </span>
                  )}
                </div>

                <div className="modal-badges">
                  {product.stock > 0 ? (
                    <span className="badge badge-success">
                      {t('inStock')}
                    </span>
                  ) : (
                    <span className="badge badge-danger">
                      Out of Stock
                    </span>
                  )}
                  {product.discount > 0 && (
                    <span className="badge badge-sale">
                      {t('onSale')}
                    </span>
                  )}
                </div>

                <button className="btn btn-success" style={{ width: '100%', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                  <ShoppingCart size={20} />
                  {t('addToCart')}
                </button>

                {description && (
                  <div className="modal-description">
                    <h3>{t('description')}</h3>
                    <div dangerouslySetInnerHTML={{ __html: description }} />
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ProductModal;
