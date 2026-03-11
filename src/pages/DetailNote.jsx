import { useContext } from 'react';
import { FaRegTrashCan } from 'react-icons/fa6';
import { IoArchive } from 'react-icons/io5';
import { Link, useParams } from 'react-router';
import { LandingPageLayout } from '../components/layouts/LandingPageLayout';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { useActionNote } from '../hooks/useActionNote';
import { useGetDetailNote } from '../hooks/useGetDetailNote';
import { detailNotePage, notFound } from '../utils/content';
import { formatedDate } from '../utils/formated-date';

function DetailNote() {
  const { noteId } = useParams();
  const { note, isLoading } = useGetDetailNote(noteId);
  const { handleArchiveNote, handleDeleteNote } = useActionNote(
    noteId,
    note?.archived,
  );
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);

  return (
    <LandingPageLayout title="Detail Note">
      <section
        className={`relative w-full max-w-4xl p-0.5 overflow-hidden border shadow-xl rounded-3xl border-slate-200/80 bg-linear-to-br from-amber-100 via-white to-cyan-100`}
      >
        <div
          className={`relative p-6 space-y-6 backdrop-blur-sm sm:p-8 md:p-10 rounded-[22px] ${darkMode ? 'bg-slate-900' : 'bg-white'}`}
        >
          {isLoading  && (
            <div className="space-y-4 animate-pulse">
              <div className="w-24 h-7 bg-slate-200 rounded-2xl" />
              <div className="w-2/3 h-12 bg-slate-200 rounded-2xl" />
              <div className="w-40 h-5 rounded-lg bg-slate-200" />
              <div className="h-32 bg-slate-200 rounded-2xl" />
            </div>
          )}

          {!note && !isLoading && (
            <div className="space-y-4 text-center">
              <h1
                className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}
              >
                {notFound.noteNotFound[language]}
              </h1>
            </div>
          )}

          {note && !isLoading && (
            <>
              <header className="space-y-4">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${note?.archived ? 'bg-slate-900 text-slate-100' : 'bg-emerald-100 text-emerald-700'}`}
                >
                  {note?.archived
                    ? detailNotePage.bagdeNote?.archived[language]
                    : detailNotePage.bagdeNote?.active[language]}
                </span>

                <h1
                  className={`text-3xl font-black leading-tight md:text-5xl ${darkMode ? 'text-white' : 'text-slate-900'}`}
                >
                  {note.title}
                </h1>

                <p
                  className={`text-sm font-medium tracking-wide uppercase md:text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}
                >
                  {formatedDate(note.createdAt, language)}
                </p>
              </header>

              <article
                className={`p-5 leading-8 whitespace-pre-wrap border md:p-7 rounded-2xl ${darkMode ? 'border-slate-600 bg-slate-800 text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-700'}`}
              >
                {note.body}
              </article>

              <footer className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 font-semibold text-white transition-all duration-200 bg-blue-600 rounded-xl cursor-pointer hover:bg-blue-700 hover:-translate-y-0.5"
                  onClick={handleArchiveNote}
                >
                  <IoArchive />
                  {note.archived
                    ? detailNotePage.button.archived[language]
                    : detailNotePage.button.archive[language]}
                </button>

                <button
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 font-semibold text-white transition-all duration-200 bg-rose-600 rounded-xl cursor-pointer hover:bg-rose-700 hover:-translate-y-0.5"
                  onClick={handleDeleteNote}
                >
                  <FaRegTrashCan />
                  {detailNotePage.button.delete[language]}
                </button>
              </footer>
            </>
          )}
        </div>
      </section>
    </LandingPageLayout>
  );
}

export default DetailNote;
