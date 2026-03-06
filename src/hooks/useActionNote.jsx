import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { Language } from '../contexts/Language';
import { archiveNote, deleteNote, unarchiveNote } from '../utils/network-data';
import { alertMessage } from '../utils/content';

export const useActionNote = (id, archived) => {
  const { language } = useContext(Language);
  const navigate = useNavigate();

  const handleArchiveNote = async () => {
    if (archived) {
      await unarchiveNote(id);
      navigate('/');
    } else {
      await archiveNote(id);
      navigate('/notes/archive');
    }
  };

  const handleDeleteNote = async () => {
    const isConfirmed = window.confirm(alertMessage.confirmDelete[language]);
    if (isConfirmed) {
      await deleteNote(id);
      navigate('/');
      window.location.reload();
    }
  };

  return { handleArchiveNote, handleDeleteNote };
};
