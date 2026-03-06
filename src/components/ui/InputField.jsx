import { useContext, useState } from 'react';
import { FaEye } from 'react-icons/fa';
import { FaEyeSlash } from 'react-icons/fa';
import { DarkMode } from '../../contexts/DarkMode';

export const InputField = ({
  value,
  onChange,
  type,
  name = '',
  placeholder,
  className = '',
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { darkMode } = useContext(DarkMode);

  return (
    <div className="flex flex-col gap-1.5 relative">
      <label
        htmlFor={name}
        className={`text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}
      >
        {name.charAt(0).toUpperCase() + name.slice(1)}
      </label>

      <input
        value={value}
        onChange={onChange}
        type={
          type === 'password' ? (isPasswordVisible ? 'text' : 'password') : type
        }
        name={name}
        id={name}
        placeholder={placeholder}
        required
        className={`w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent ${className} ${darkMode ? 'bg-gray-700 text-slate-300 placeholder-gray-500' : 'bg-white text-gray-900 placeholder-gray-400'}`}
      />
      {type === 'password' && (
        <button
          type="button"
          className={`absolute text-gray-500 transform -translate-y-1/2 bottom-1 right-3 focus:outline-none ${darkMode ? 'text-slate-300' : 'text-gray-500'}`}
          aria-label="Toggle password visibility"
          onClick={() => setIsPasswordVisible(!isPasswordVisible)}
        >
          {isPasswordVisible ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
        </button>
      )}
    </div>
  );
};
