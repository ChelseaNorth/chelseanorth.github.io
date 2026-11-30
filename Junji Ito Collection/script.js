// =========================================================
//  THE ITO SHELF  -  script.js
//  Home page: click the spine -> it flips to show the cover -> book page.
//  Book page: the cover swings open to show the spread. "Close" reverses it.
// =========================================================
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;

  // ---------- HOME PAGE ----------
  var bookLink = document.getElementById('bookLink');
  if (bookLink) {
    bookLink.addEventListener('click', function (e) {
      if (reduceMotion) return;              // no animation: just follow the link
      e.preventDefault();

      // Move the book to the middle of the screen as it turns, so the cover
      // lands exactly where it will be on the book page.
      var r = bookLink.getBoundingClientRect();
      var dy = window.innerHeight / 2 - (r.top + r.height / 2);
      document.documentElement.style.setProperty('--dy', dy + 'px');

      body.classList.add('opening');
      setTimeout(function () { window.location.href = bookLink.href; }, 1500);
    });
  }

  // ---------- BOOK PAGE ----------
  var closeBtn = document.getElementById('closeBtn');
  if (closeBtn) {
    // open the cover shortly after the page loads
    window.addEventListener('load', function () {
      setTimeout(function () { body.classList.add('opened'); }, reduceMotion ? 0 : 500);
    });

    function closeBook(e) {
      if (e) e.preventDefault();
      if (reduceMotion) { window.location.href = 'shelf.html'; return; }
      body.classList.remove('opened');       // cover swings shut
      setTimeout(function () { window.location.href = 'shelf.html'; }, 1500);
    }

    closeBtn.addEventListener('click', closeBook);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeBook();
    });
  }
})();
