import { useEffect, useState } from 'react';
import { getActiveNotes } from '../utils/network-data';

const loadedNotes = async () => {
  const { error, data } = await getActiveNotes();
  if (error) {
    return { error: true, data: null };
  }
  return { error: false, data };
};

export const useGetAllNotesActive = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { error, data } = await loadedNotes();
      setLoading(false);
      if (!error) {
        setNotes(data);
      }
    })();
  }, []);

  return { notes, loading };
};
