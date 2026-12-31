(function () {
  var bar = document.querySelector('.sticky-cta');
  if (!bar) return;
  var heroCta = document.getElementById('hero-cta');
  var form = document.getElementById('preorder-form');
  var ticking = false;

  function inView(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }

  function update() {
    ticking = false;
    var show = heroCta ? !inView(heroCta) : window.scrollY > 420;
    if (form && inView(form)) show = false;
    bar.classList.toggle('show', show);
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
