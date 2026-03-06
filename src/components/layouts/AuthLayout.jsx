import { useContext } from 'react';
import { DarkMode } from '../../contexts/DarkMode';
import { useTitlePage } from '../../hooks/useTitlePage';

export const AuthLayout = ({ children, title }) => {
  const { darkMode } = useContext(DarkMode);
  useTitlePage({ title });

  return (
    <main
      className={
        'flex items-center justify-center min-h-screen px-5 py-10 mx-auto transition-colors duration-200 w-full ' +
        (darkMode ? 'bg-gray-900' : 'bg-gray-50')
      }
    >
      <section>{children}</section>
    </main>
  );
};
