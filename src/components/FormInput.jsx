import { useContext } from 'react';
import { DarkMode } from '../contexts/DarkMode';

export const FormInput = ({ children, onSubmit, title, description }) => {
  const { darkMode } = useContext(DarkMode);

  return (
    <section className="px-4 py-10 md:py-16">
      <form
        onSubmit={onSubmit}
        className={
          'p-5 mx-auto space-y-5 shadow-xl lg:p-6 rounded-2xl md:p-8 lg:w-xl w-3xs md:w-lg transition-colors duration-200 ' +
          (darkMode ? 'dark:bg-gray-800' : 'bg-gray-100')
        }
      >
        <div className="space-y-1 text-center">
          <h2
            className={
              `text-2xl font-bold` +
              (darkMode ? ' text-slate-300' : ' text-gray-800')
            }
          >
            {title}
          </h2>
          <p
            className={
              `text-sm` + (darkMode ? ' text-slate-300' : ' text-gray-500')
            }
          >
            {description}
          </p>
        </div>

        {children}
      </form>
    </section>
  );
};
