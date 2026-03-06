import { useContext } from 'react';
import { IoLanguage } from 'react-icons/io5';
import { DarkMode } from '../../contexts/DarkMode';
import { Language } from '../../contexts/Language';

export const ToggleLanguage = () => {
  const { darkMode } = useContext(DarkMode);
  const { toggleLanguage, language } = useContext(Language);

  return (
    <button
      type="button"
      className={`flex flex-col items-center px-3 py-1 transition-colors duration-200 rounded-lg cursor-pointer -gap-3 hover:bg-indigo-100 ${darkMode ? 'hover:bg-slate-800 hover:text-cyan-300' : 'hover:bg-indigo-200 hover:text-indigo-800'}`}
      onClick={toggleLanguage}
    >
      <IoLanguage className="size-5" />
      {language === 'en' ? (
        <span className="text-xs">EN</span>
      ) : (
        <span className="text-xs">ID</span>
      )}
    </button>
  );
};
