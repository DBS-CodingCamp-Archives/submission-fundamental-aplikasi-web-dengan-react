import { useContext, useState } from 'react';
import { register } from '../utils/network-data';
import { useNavigate } from 'react-router';
import { Language } from '../contexts/Language';
import { alertMessage } from '../utils/content';

export const useStateRegister = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [confirmPassword, setConfirmPassword] = useState();
  const navigate = useNavigate();
  const { language } = useContext(Language);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const passwordMatch = password === confirmPassword;
    if (!passwordMatch) {
      alert(alertMessage.passwordMismatch[language]);
      return;
    }

    if (password.length < 6) {
      alert(alertMessage.passwordMinLength[language]);
      return;
    }

    const { error } = await register({ name, email, password });
    if (error) {
      alert(alertMessage.registrationFailed[language]);
      return;
    }

    navigate('/login');
  };

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    handleOnSubmit,
  };
};
