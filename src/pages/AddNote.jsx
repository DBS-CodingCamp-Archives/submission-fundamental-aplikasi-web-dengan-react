import { useContext } from 'react';
import { FormInput } from '../components/FormInput';
import { LandingPageLayout } from '../components/layouts/LandingPageLayout';
import { InputField } from '../components/ui/InputField';
import { Language } from '../contexts/Language';
import { useAddNewNote } from '../hooks/useAddNewNote';
import { addNotePage } from '../utils/content';

function AddNoteItem() {
  const { body, setBody, title, setTitle, handleOnSubmit } = useAddNewNote();
  const { language } = useContext(Language);

  return (
    <LandingPageLayout title="Add Note">
      <FormInput
        onSubmit={handleOnSubmit}
        title={addNotePage.title[language]}
        description={addNotePage.description[language]}
      >
        <InputField
          value={title}
          type="text"
          name={addNotePage.form.title[language]}
          placeholder={addNotePage.form.title.placeholderInput[language]}
          onChange={(e) => setTitle(e.target.value)}
        />

        <InputField
          value={body}
          type="text"
          name={addNotePage.form.body[language]}
          placeholder={addNotePage.form.body.placeholderInput[language]}
          onChange={(e) => setBody(e.target.value)}
        />

        <button
          type="submit"
          className="w-full py-2 text-white transition-all duration-200 bg-indigo-600 rounded-lg cursor-pointer hover:bg-indigo-700"
        >
          {addNotePage.form.button[language]}
        </button>
      </FormInput>
    </LandingPageLayout>
  );
}

export default AddNoteItem;
