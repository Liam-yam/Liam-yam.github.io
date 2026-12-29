const menu = find('#menu');
const menuButton = find('#menuButton');

function setMenuOpen(isOpen) {
  if (isOpen) {
    window.scrollTo(0, 0);
  }
  menu.hidden = !isOpen;
  menuButton.textContent = isOpen ? 'Close' : 'Menu';
  menuButton.setAttribute('aria-expanded', isOpen);
  document.documentElement.classList.toggle('menu-open', isOpen);
  find('#main').inert = isOpen;
  find('.footer').inert = isOpen;

  if (isOpen) {
    startWorkday();
  } else {
    endWorkday();
  }
}

function getCurrentPage() {
  const name = window.location.hash.slice(1);
  const newName = oldPageNames[name] || name;
  return pages.find((page) => page.name === newName) || pages[0];
}

function showCurrentPage() {
  const currentPage = getCurrentPage();

  for (const section of document.querySelectorAll('[data-section]')) {
    section.hidden = section.dataset.section !== currentPage.name;
  }

  document.body.dataset.page = currentPage.name;
  setMenuOpen(false);
  window.scrollTo(0, 0);

  if (currentPage.name === 'home') {
    playPortraitIntro();
  }
}

function setUpNavigation() {
  menuButton.addEventListener('click', () => setMenuOpen(menu.hidden));

  menu.addEventListener('click', (event) => {
    if (event.target.closest('.menu-link')) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  find('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    find('#main').focus();
  });

  window.addEventListener('hashchange', showCurrentPage);
  showCurrentPage();
}
