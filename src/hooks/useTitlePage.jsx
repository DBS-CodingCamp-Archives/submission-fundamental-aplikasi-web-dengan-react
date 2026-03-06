import { useEffect } from 'react';

export const useTitlePage = ({ title = '' }) => {
  return useEffect(() => {
    document.title = title ? `${title} | Personal Notes` : 'Personal Notes';
  }, [title]);
};
