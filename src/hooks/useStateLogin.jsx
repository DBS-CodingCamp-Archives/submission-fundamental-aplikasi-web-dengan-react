import { useState } from 'react';
import { useNavigate } from 'react-router';
import { login } from '../utils/network-data';

export const useStateLogin = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate();

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    const { data } = await login({ email, password });

    localStorage.setItem('accessToken', data.accessToken);
    navigate('/');
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    handleOnSubmit,
  };
};
