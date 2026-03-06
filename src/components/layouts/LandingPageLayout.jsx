import { useContext } from 'react';
import { DarkMode } from '../../contexts/DarkMode';
import { useTitlePage } from '../../hooks/useTitlePage';

export const LandingPageLayout = ({ children, title }) => {
  const { darkMode } = useContext(DarkMode);
  useTitlePage({ title });

  return (
    <main
      className={`min-h-screen transition-colors duration-200 ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}
    >
      <section className="container flex flex-col items-center justify-center gap-2 px-5 py-24 mx-auto">
        {children}
      </section>
    </main>
  );
};
