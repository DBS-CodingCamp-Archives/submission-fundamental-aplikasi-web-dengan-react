import { useContext } from 'react';
import { LandingPageLayout } from '../components/layouts/LandingPageLayout';
import NoteList from '../components/NoteList';
import { InputField } from '../components/ui/InputField';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { useGetAllNotesArchive } from '../hooks/useGetAllNotesArchive';
import { useSearchQuery } from '../hooks/useSearchQuery';
import { archiveNotePage } from '../utils/content';

function ArchiveNote() {
  const { notes, loading } = useGetAllNotesArchive();
  const { filteredNotes, searchQuery, handleSearchChange } =
    useSearchQuery(notes);
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);

  return (
    <LandingPageLayout title="Archive Note">
      <main className="w-full mt-5 space-y-5 md:space-y-8">
        <header className="flex flex-col w-full gap-2">
          <h2
            className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            {archiveNotePage.archiveNotes[language]}
          </h2>

          <InputField
            placeholder={archiveNotePage.placeholderInput[language]}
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

export default ArchiveNote;
