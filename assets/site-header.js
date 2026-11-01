(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var update = function () {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
})();
