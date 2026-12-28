(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = root.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.querySelector('.label-text').textContent = open ? 'Close' : 'Menu';
    });
  }

  // Header hairline once scrolled
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hero zoom-out on load
  window.addEventListener('load', function () { root.classList.add('loaded'); });

  // Fade-in on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Event posters: open the full poster in a lightbox (links to the image if <dialog> is unavailable)
  var dlg = document.getElementById('poster-dialog');
  if (dlg && typeof dlg.showModal === 'function') {
    var dimg = dlg.querySelector('img');
    document.querySelectorAll('.poster-thumb').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        dimg.src = a.getAttribute('href');
        dimg.alt = a.getAttribute('data-alt') || '';
        dlg.showModal();
      });
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('.lb-close')) dlg.close();
    });
    dlg.addEventListener('close', function () { dimg.removeAttribute('src'); });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
