import { useContext } from 'react';
import { Link } from 'react-router';
import { FormInput } from '../components/FormInput';
import { AuthLayout } from '../components/layouts/AuthLayout';
import { InputField } from '../components/ui/InputField';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { useStateLogin } from '../hooks/useStateLogin';
import { authPage } from '../utils/content';

function Login() {
  const { email, setEmail, password, setPassword, handleOnSubmit } =
    useStateLogin();
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);
  const title = authPage.login.title[language];

  return (
    <AuthLayout title={title}>
      <main>
        <FormInput
          title={title}
          description={authPage.login.description[language]}
          onSubmit={handleOnSubmit}
        >
          <InputField
            onChange={(e) => setEmail(e.target.value)}
            placeholder={authPage.login.form.email.placeholderInput[language]}
            value={email}
            type="email"
            name="email"
          />

          <InputField
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            value={password}
            type="password"
            name="password"
          />

          <button
            type="submit"
            className="w-full px-4 py-2.5 font-semibold text-white transition-colors duration-200 bg-indigo-600 rounded-lg hover:bg-indigo-700 "
          >
            {authPage.login.form.button[language]}
          </button>

          <span
            className={`text-sm text-center text-gray-500 ${darkMode ? 'text-slate-300' : 'text-gray-500'}`}
          >
            {authPage.login.footer.question[language]}&nbsp;
            <Link to="/register" className="text-indigo-600 hover:underline">
              {authPage.login.footer.link[language]}
            </Link>
          </span>
        </FormInput>
      </main>
    </AuthLayout>
  );
}

export default Login;
