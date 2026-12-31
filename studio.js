(() => {
  const header = document.querySelector('header');
  const games = document.querySelector('#games');
  const home = document.querySelector('.home');
  const work = document.querySelector('.links a[href="#games"]');
  const languages = document.querySelectorAll('.languages a');

  function showLocation() {
    header.classList.toggle('scrolled', window.scrollY > 10);
    const atGames = window.scrollY > 5 && (games.getBoundingClientRect().top <= window.innerHeight * .38 ||
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1);
    const selected = atGames ? work : home;
    if (selected.hasAttribute('aria-current')) return;
    (atGames ? home : work).removeAttribute('aria-current');
    selected.setAttribute('aria-current', 'location');
    for (const link of languages) link.hash = atGames ? 'games' : '';
  }
  addEventListener('scroll', showLocation, { passive: true });
  addEventListener('resize', showLocation);
  addEventListener('pageshow', showLocation);
  showLocation();

  const trigger = document.querySelector('.planet');
  const dialog = document.getElementById('still');
  if (typeof dialog.showModal !== 'function') return;
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', dialog.id);
  trigger.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => trigger.focus({preventScroll: true}));
})();
