export const formatedDate = (date, language = 'en') => {
  return new Date(date).toLocaleDateString(
    language === 'id' ? 'id-ID' : 'en-US',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  );
};
