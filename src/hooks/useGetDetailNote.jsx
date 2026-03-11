import { useEffect, useState } from 'react';
import { getNote } from '../utils/network-data';

const getDetailNote = async (id) => {
  const { data, error } = await getNote(id);
  if (error) {
    return { error: true, data: null };
  }
  return { error: false, data };
};

export const useGetDetailNote = (id) => {
  const [note, setNote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const { error, data } = await getDetailNote(id);
      if (!error) {
        setNote(data);
      }
      setIsLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { note, isLoading };
};
