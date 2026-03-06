import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { getAccessToken, getUserLogged } from '../utils/network-data';

const loadSession = async (setAuthedUser, setIsLoading) => {
  const accessToken = getAccessToken();

  if (!accessToken) {
    setAuthedUser(null);
    setIsLoading(false);
    return;
  }

  const { error, data } = await getUserLogged();

  if (error) {
    setAuthedUser(null);
    localStorage.removeItem('accessToken');
    setIsLoading(false);
    return;
  }

  setAuthedUser(data);
  setIsLoading(false);
};

export const useSession = () => {
  const { pathname } = useLocation();
  const [authedUser, setAuthedUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = async () => {
    await loadSession(setAuthedUser, setIsLoading);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadSession(setAuthedUser, setIsLoading);
    }, 0);

    return () => clearTimeout(timer);
  }, [pathname]);

  return {
    authedUser,
    isLoading,
    refreshSession,
    setAuthedUser,
  };
};
