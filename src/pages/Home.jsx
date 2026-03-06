import { useContext } from 'react';
import { LandingPageLayout } from '../components/layouts/LandingPageLayout';
import NoteList from '../components/NoteList';
import { InputField } from '../components/ui/InputField';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { useGetAllNotesActive } from '../hooks/useGetAllNotesActive';
import { useSearchQuery } from '../hooks/useSearchQuery';
import { useSession } from '../hooks/useSession';
import { homePage } from '../utils/content';

function Home() {
  const { authedUser } = useSession();
  const { notes, loading } = useGetAllNotesActive();
  const { filteredNotes, searchQuery, handleSearchChange } =
    useSearchQuery(notes);
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);
  const title = homePage.title[language];

  return (
    <LandingPageLayout title={title}>
      <header className="flex flex-col items-start w-full">
        <h1
          className={`text-3xl font-bold capitalize ${darkMode ? 'text-white' : 'text-gray-900'}`}
        >
          {homePage.welcome[language]}, {authedUser?.name}!
        </h1>
      </header>

      <main className="w-full mt-3 space-y-5 md:space-y-8">
        <header className="flex flex-col w-full gap-2">
          <h2
            className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            {homePage.activeNotes[language]}
          </h2>

          <InputField
            placeholder={homePage.placeholderInput[language]}
            className="w-full"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </header>

        <NoteList dataNotes={filteredNotes} isLoading={loading} />
      </main>
    </LandingPageLayout>
  );
}

export default Home;
