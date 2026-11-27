// Light/dark toggle. Without it the site follows the system setting.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) {}

  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme-toggle');
    if (!button) return;
    function label() {
      var text = current() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', text);
      button.title = text;
    }
    label();
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
  });
})();

// Image pop-up (photos, and links marked class="popup"). Click a photo to see it large, click
// anywhere or press Esc to close. Without JavaScript, photos open as before.
document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('.photos a, a.popup');
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;

  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('tabindex', '-1');
  box.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector('img');

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // keep "open in new tab"
      e.preventDefault();
      var small = link.querySelector('img');
      big.src = link.href;
      big.alt = small ? small.alt : '';
      box.classList.toggle('page', link.classList.contains('popup'));
      box.showModal();
      box.focus(); // focus the pop-up itself, not the close button
    });
  });
  box.addEventListener('click', function () { box.close(); });
  box.addEventListener('close', function () { big.removeAttribute('src'); });
});
