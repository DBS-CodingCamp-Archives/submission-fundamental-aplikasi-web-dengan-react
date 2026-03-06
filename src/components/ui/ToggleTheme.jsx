import { useContext } from 'react';
import { MdDarkMode, MdSunny } from 'react-icons/md';
import { DarkMode } from '../../contexts/DarkMode';

export const ToggleTheme = () => {
  const { darkMode, toggleDarkMode } = useContext(DarkMode);

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className={`p-2 transition-colors duration-200 rounded-lg cursor-pointer hover:bg-indigo-100 ${darkMode ? 'hover:bg-slate-800 hover:text-cyan-300' : 'hover:bg-indigo-200 hover:text-indigo-800'}`}
      aria-label="Toggle theme"
    >
      {darkMode ? (
        <MdDarkMode className="size-6" />
      ) : (
        <MdSunny className="size-6" />
      )}
    </button>
  );
};
