import { useState } from 'react';
import { addNote } from '../utils/network-data';
import { useNavigate } from 'react-router';

export const useAddNewNote = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    await addNote({ body, title });
    navigate('/');
  };

  return {
    title,
    setTitle,
    body,
    setBody,
    handleOnSubmit,
  };
};
