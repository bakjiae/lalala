(function () {
  function initScrollSpy(nav) {
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var entries = links.map(function (link) {
      var section = document.querySelector(link.getAttribute('href'));
      return section ? { link: link, section: section } : null;
    }).filter(Boolean);
    if (!entries.length) return;

    var current = null;
    var scroller = nav.querySelector('.wrap') || nav;
    function update() {
      var line = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-header-height')) + nav.offsetHeight + 24;
      var active = entries[0];
      entries.forEach(function (entry) {
        if (entry.section.getBoundingClientRect().top <= line) active = entry;
      });
      if (current === active) return;
      current = active;
      entries.forEach(function (entry) {
        if (entry === active) entry.link.setAttribute('aria-current', 'true');
        else entry.link.removeAttribute('aria-current');
      });
      var left = active.link.offsetLeft - (scroller.clientWidth - active.link.offsetWidth) / 2;
      scroller.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    links.forEach(function (link) { link.addEventListener('click', function () { current = null; setTimeout(update, 80); }); });
    update();
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.quick-nav,.detail-nav').forEach(initScrollSpy);
  });
})();
