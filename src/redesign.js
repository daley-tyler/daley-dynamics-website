import './redesign.css';

const menu = document.querySelector('.mobile-nav');
menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
window.addEventListener('pageshow', () => {
  if (menu) menu.open = false;
});
