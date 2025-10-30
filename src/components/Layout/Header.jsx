import { useDispatch, useSelector } from 'react-redux';
import { toggleLanguage } from '../../store/languageSlice';
import { useTranslation } from '../../utils/translations';
import { Search, Globe } from 'lucide-react';

const Header = ({ onSearchChange, searchValue }) => {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.language.current);
  const t = useTranslation(language);

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="app-title">
          {t('appTitle')}
        </h1>

        <div className="search-container">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder={t('search')}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>

        <button
          onClick={() => dispatch(toggleLanguage())}
          className="lang-button"
        >
          <Globe size={20} />
          <span>{language === 'ar' ? 'EN' : 'AR'}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
