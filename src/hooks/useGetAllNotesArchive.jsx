import { useEffect, useState } from 'react';
import { getArchivedNotes } from '../utils/network-data';

const loadedNotesArchive = async () => {
  const { error, data } = await getArchivedNotes();
  if (error) {
    return { error: true, data: null };
  }
  return { error: false, data };
};

export const useGetAllNotesArchive = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { error, data } = await loadedNotesArchive();
      setLoading(false);
      if (!error) {
        setNotes(data);
      }
    })();
  }, []);

  return { notes, loading };
};
