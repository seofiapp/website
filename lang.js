// Shows one language at a time: the saved choice, else the browser's, else English.
(function () {
  var root = document.documentElement;
  function pick() {
    try {
      var saved = localStorage.getItem('lang');
      if (saved === 'en' || saved === 'fr') return saved;
    } catch (e) {}
    return (navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';
  }
  function set(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === lang));
    }
  }
  set(pick());
  document.addEventListener('DOMContentLoaded', function () {
    set(root.getAttribute('data-lang'));
    document.addEventListener('click', function (event) {
      var button = event.target.closest('[data-set-lang]');
      if (!button) return;
      var lang = button.getAttribute('data-set-lang');
      try { localStorage.setItem('lang', lang); } catch (e) {}
      set(lang);
    });
  });
})();
