import { useContext } from 'react';
import { Link } from 'react-router';
import { FormInput } from '../components/FormInput';
import { AuthLayout } from '../components/layouts/AuthLayout';
import { InputField } from '../components/ui/InputField';
import { DarkMode } from '../contexts/DarkMode';
import { Language } from '../contexts/Language';
import { useStateRegister } from '../hooks/useStateRegister';
import { authPage } from '../utils/content';

function Register() {
  const {
    name,
    email,
    password,
    confirmPassword,
    setName,
    setEmail,
    setPassword,
    setConfirmPassword,
    handleOnSubmit,
  } = useStateRegister();
  const { darkMode } = useContext(DarkMode);
  const { language } = useContext(Language);
  const title = authPage.register.title[language];

  return (
    <AuthLayout title={title}>
      <main>
        <FormInput
          title={title}
          description={authPage.register.description[language]}
          onSubmit={handleOnSubmit}
        >
          <InputField
            onChange={(e) => setName(e.target.value)}
            placeholder={authPage.register.form.name.placeholderInput[language]}
            value={name}
            type="text"
            name={authPage.register.form.name[language]}
          />

          <InputField
            onChange={(e) => setEmail(e.target.value)}
            placeholder={
              authPage.register.form.email.placeholderInput[language]
            }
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

          <InputField
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="********"
            value={confirmPassword}
            type="password"
            name={authPage.register.form.confirmPassword[language]}
          />

          <button
            type="submit"
            className="w-full px-4 py-2.5 font-semibold text-white transition-colors duration-200 bg-indigo-600 rounded-lg hover:bg-indigo-700"
          >
            {authPage.register.form.button[language]}
          </button>

          <span
            className={`text-sm text-center text-gray-500 ${darkMode ? 'text-slate-300' : 'text-gray-500'}`}
          >
            {authPage.register.footer.question[language]}&nbsp;
            <Link to="/login" className="text-indigo-600 hover:underline">
              {authPage.register.footer.link[language]}
            </Link>
          </span>
        </FormInput>
      </main>
    </AuthLayout>
  );
}

export default Register;
