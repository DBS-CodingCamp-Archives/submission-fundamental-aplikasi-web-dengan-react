import { useContext, useState } from 'react';
import { GrNotes } from 'react-icons/gr';
import { IoMenu } from 'react-icons/io5';
import { Link } from 'react-router';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { useSession } from '../hooks/useSession';
import { navigationBar } from '../utils/content';
import { ButtonLogout } from './ui/ButtonLogout';
import { ToggleLanguage } from './ui/ToggleLanguage';
import { ToggleTheme } from './ui/ToggleTheme';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { authedUser, isLoading } = useSession();
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);

  const navItems = [
    { name: navigationBar.menu.home[language], link: '/' },
    { name: navigationBar.menu.addNotes[language], link: '/notes/new' },
    { name: navigationBar.menu.archive[language], link: '/notes/archive' },
  ];

  return (
    <header
      className={`fixed top-0 z-10 flex items-center justify-between w-full px-5 py-3 border-b transition-colors duration-200 ${
        darkMode
          ? 'bg-slate-900 border-slate-700 text-slate-100'
          : 'bg-white border-blue-950 text-black'
      }`}
    >
      <div className="flex items-center gap-1">
        <div className="p-1.5 lg:p-2 bg-indigo-500 rounded-lg text-white ">
          <GrNotes className="size-4 lg:size-5" />
        </div>

        <Link to="/" className="text-base font-bold lg:text-xl">
          Personal Notes
        </Link>
      </div>

      <section className="relative flex items-center md:hidden ">
        <button
          type="button"
          aria-label="Toggle menu navigasi"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="p-2 transition-colors duration-200 rounded-lg cursor-pointer hover:bg-indigo-100"
        >
          <IoMenu className="size-5" />
        </button>

        {authedUser && (
          <nav
            className={`${isMenuOpen ? 'block' : 'hidden'} absolute right-0 w-56 p-2 mt-2 border rounded-lg top-full ${
              darkMode
                ? 'bg-slate-900 border-slate-700 text-slate-100'
                : 'bg-white border-blue-950 text-black'
            }`}
          >
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.link}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3 py-2 text-base font-semibold transition-colors duration-200 rounded-lg ${
                      darkMode
                        ? 'text-slate-100 hover:bg-slate-800 hover:text-cyan-300'
                        : 'text-black hover:text-indigo-800 hover:bg-indigo-200'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex items-center -order-1">
          <ToggleLanguage />

          <ToggleTheme />

          {authedUser && <ButtonLogout />}
        </div>
      </section>

      <section className="items-center justify-between hidden gap-3 md:flex">
        {isLoading ? (
          <nav />
        ) : authedUser ? (
          <nav>
            <ul className="flex lg:gap-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.link}
                    className={`px-3 py-2 text-base font-semibold transition-colors duration-200 rounded-lg ${
                      darkMode
                        ? 'text-slate-100 hover:bg-slate-800 hover:text-cyan-300'
                        : 'text-black hover:text-indigo-800 hover:bg-indigo-200'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <nav></nav>
        )}

        <div className="flex items-center gap-3">
          <ToggleLanguage />

          <ToggleTheme />

          {authedUser && <ButtonLogout />}
        </div>
      </section>
    </header>
  );
};
