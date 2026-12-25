(function () {
  var root = document.documentElement;
  document.getElementById('theme').addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
  var btn = document.getElementById('menu'), nav = document.getElementById('nav');
  function set(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); }
  btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); }
  });
  function back(text) { return text.split('').reverse().join(''); }
  document.querySelectorAll('[data-mail]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.protocol === 'mailto:') return;
      var address = back(a.dataset.u) + String.fromCharCode(64) + back(a.dataset.d);
      a.href = 'mail' + 'to:' + address;
      if (a.dataset.mail === 'show') { e.preventDefault(); a.textContent = address; }
    });
  });
})();
