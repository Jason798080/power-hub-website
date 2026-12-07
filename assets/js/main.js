/* Progressive enhancement only. Navigation, language links and FAQ work without JS. */
'use strict';
document.querySelectorAll('details').forEach((item) => {
  item.addEventListener('toggle', () => {
    item.querySelector('summary').setAttribute('aria-expanded', String(item.open));
  });
});
