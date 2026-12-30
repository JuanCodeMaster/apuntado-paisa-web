(() => {
  const english = new URLSearchParams(location.search).get('lang') === 'en';
  const root = document.documentElement;
  root.dataset.language = english ? 'en' : 'es';
  if (english) {
    root.lang = 'en-US';
    document.title = document.querySelector('title').dataset.en;
    const description = document.querySelector('meta[name="description"]');
    description.content = description.dataset.en;
  }
})();
