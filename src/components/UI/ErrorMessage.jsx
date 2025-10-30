import { useSelector } from 'react-redux';
import { useTranslation } from '../../utils/translations';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  const language = useSelector((state) => state.language.current);
  const t = useTranslation(language);

  return (
    <div className="error-container">
      <div className="error-message">
        <div className="error-title">
          <AlertCircle size={24} />
          <h3>{t('error')}</h3>
        </div>
        <p className="error-text">{message}</p>
      </div>
    </div>
  );
};

export default ErrorMessage;
