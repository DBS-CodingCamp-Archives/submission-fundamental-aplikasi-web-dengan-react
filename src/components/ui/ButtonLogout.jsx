import { IoLogOut } from 'react-icons/io5';
import { useNavigate } from 'react-router';

export const ButtonLogout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    navigate('/login');
  };

  return (
    <button
      className="p-2 transition-colors duration-200 rounded-lg cursor-pointer hover:bg-pink-200 group"
      onClick={() => handleLogout()}
    >
      <IoLogOut className="transition-colors duration-200 group-hover:text-pink-600 size-6" />
    </button>
  );
};
