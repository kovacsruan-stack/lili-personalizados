'use strict';

(() => {
  // Número oficial confirmado: +55 (38) 99991-5409 (Curvelo–MG).
  const WHATSAPP_NUMBER = '5538999915409';
  const DEFAULT_MESSAGE = 'Olá! Vim pelo site da Lili Personalizados e gostaria de um orçamento.';
  const whatsappLinks = document.querySelectorAll('.whatsapp-link');

  for (const link of whatsappLinks) {
    const message = link.dataset.whatsappMessage || DEFAULT_MESSAGE;
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  const menuButton = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('#site-nav');

  if (menuButton && siteNav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
      siteNav.classList.remove('is-open');
    };

    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
      siteNav.classList.toggle('is-open', !isOpen);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (siteNav.classList.contains('is-open') && !siteNav.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // Garante que links de início rolem perfeitamente até o topo absoluto da página
  document.querySelectorAll('a[href="#inicio"], a[href="#"], .brand, .footer-brand').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (href === '#inicio' || href === '#') {
        event.preventDefault();
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        if (window.history && window.history.pushState) {
          window.history.pushState(null, '', '#inicio');
        }
      }
    });
  });

  const yearNode = document.querySelector('#current-year');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());
})();
