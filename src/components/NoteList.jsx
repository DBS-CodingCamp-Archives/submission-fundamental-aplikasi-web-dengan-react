import { useContext } from 'react';
import NoteItem from './NoteItem';
import { Language } from '../contexts/Language';
import { notFound } from '../utils/content';

function NoteList({ dataNotes, isLoading }) {
  const { language } = useContext(Language);

  return (
    <main className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {dataNotes.length === 0 && (
        <div className="col-span-full">
          <p className="text-center text-gray-500">
            {notFound.noteNotFound[language]}
          </p>
        </div>
      )}

      {dataNotes.map((note) => (
        <NoteItem key={note.id} {...note} isLoading={isLoading} />
      ))}
    </main>
  );
}

export default NoteList;
