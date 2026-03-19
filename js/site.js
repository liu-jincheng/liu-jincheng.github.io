(function() {
  const root = document.documentElement;
  const storageKey = 'jincheng-liu-site-lang';
  const toggleButtons = Array.from(document.querySelectorAll('[data-lang-toggle]'));
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  const siteHeader = document.querySelector('[data-site-header]');

  function safeLang(value) {
    return value === 'zh' ? 'zh' : 'en';
  }

  function setLanguage(lang) {
    const nextLang = safeLang(lang);
    root.setAttribute('data-site-lang', nextLang);
    toggleButtons.forEach((button) => {
      button.classList.toggle('is-active', button.getAttribute('data-lang-toggle') === nextLang);
    });
  }

  try {
    setLanguage(window.localStorage.getItem(storageKey) || 'en');
  } catch (error) {
    setLanguage('en');
  }

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const nextLang = safeLang(button.getAttribute('data-lang-toggle'));
      setLanguage(nextLang);
      try {
        window.localStorage.setItem(storageKey, nextLang);
      } catch (error) {
        /* Ignore storage failures. */
      }
    });
  });

  function syncHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
  }

  syncHeaderState();
  window.addEventListener('scroll', syncHeaderState, { passive: true });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.16
    });

    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }
})();
