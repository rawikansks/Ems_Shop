import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'th' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="
        flex items-center gap-2 px-3 py-2 text-sm
        bg-secondary hover:bg-accent
        text-secondary-foreground hover:text-accent-foreground
        border border-border rounded-lg
        transition-colors duration-200
      "
    >
      <Languages size={16} />
      <span className="font-medium">
        {i18n.language === 'en' ? 'ไทย' : 'EN'}
      </span>
    </button>
  );
};

export default LanguageSwitcher;