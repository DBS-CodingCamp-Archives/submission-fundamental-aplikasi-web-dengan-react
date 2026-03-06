import { useContext } from 'react';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { useActionNote } from '../hooks/useActionNote';
import { formatedDate } from '../utils/formated-date';
import ButtonAction from './ui/ButtonAction';

function NoteItem({ id, title, body, createdAt, archived, isLoading }) {
  const { handleArchiveNote, handleDeleteNote } = useActionNote(id, archived);
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);

  return isLoading ? (
    Array.from({
      length: 3,
    }).map((_, indexLoading) => (
      <article
        className={`flex flex-col justify-between w-full gap-3 p-4 rounded-lg shadow-md animate-pulse h-42 ${darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}
        key={indexLoading}
      >
        <div className="w-3/4 h-10 bg-gray-400 rounded" />
        <div className="w-full h-10 bg-gray-400 rounded" />
        <div className="w-full h-full bg-gray-400 rounded" />
      </article>
    ))
  ) : (
    <article
      className={`flex flex-col justify-between w-full gap-4 p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} border border-t-4 border-blue-100 rounded-lg shadow-md border-t-blue-500`}
    >
      <section className="flex flex-col gap-2">
        <header>
          <h3
            className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            {title}
          </h3>
          <span
            className={`text-gray-400 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
          >
            {formatedDate(createdAt, language)}
          </span>
        </header>
        <p
          className={`text-justify ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
        >
          {body}
        </p>
      </section>

      <ButtonAction
        id={id}
        archived={archived}
        handleArchiveNote={handleArchiveNote}
        handleDeleteNote={handleDeleteNote}
      />
    </article>
  );
}

export default NoteItem;
