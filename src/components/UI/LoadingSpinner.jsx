import { useSelector } from 'react-redux';
import { useTranslation } from '../../utils/translations';

const LoadingSpinner = () => {
  const language = useSelector((state) => state.language.current);
  const t = useTranslation(language);

  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">{t('loading')}</p>
    </div>
  );
};

export default LoadingSpinner;
