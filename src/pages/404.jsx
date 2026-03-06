import { useContext } from 'react';
import { Link } from 'react-router';
import { LandingPageLayout } from '../components/layouts/LandingPageLayout';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { notFound } from '../utils/content';

function NotFound() {
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);
  const title = '404';

  return (
    <LandingPageLayout title={title}>
      <div className="w-full max-w-2xl text-center">
        <div className="relative mb-8">
          <h1
            className={`text-[120px] md:text-[180px] font-black text-primary/10 dark:text-primary/5 leading-none select-none pointer-events-none ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            404
          </h1>
        </div>

        <div className="mb-10 space-y-4">
          <h2
            className={`text-3xl pointer-events-none font-bold md:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'} pointer-events-none`}
          >
            {notFound.title[language]}
          </h2>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className={`px-5 py-2 font-semibold transition-colors rounded-lg hover:bg-indigo-300 hover:text-indigo-700 ${darkMode ? 'text-indigo-300 bg-indigo-600' : 'text-indigo-500 bg-indigo-200'}`}
          >
            {notFound.button[language]}
          </Link>
        </div>
      </div>
    </LandingPageLayout>
  );
}

export default NotFound;
