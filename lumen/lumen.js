document.addEventListener('DOMContentLoaded', function () {

  /* ===== HERO SLIDER (главная) ===== */
  var slider = document.querySelector('[data-slider]');
  if (slider) {
    var slides = slider.querySelectorAll('.hs-slide');
    var dots = slider.querySelectorAll('.hs-dot');
    var i = 0, timer = null;
    function go(n) {
      slides[i].classList.remove('active');
      if (dots[i]) dots[i].classList.remove('active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('active');
      if (dots[i]) dots[i].classList.add('active');
    }
    function reset() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 4500); }
    dots.forEach(function (d, idx) { d.addEventListener('click', function () { go(idx); reset(); }); });
    if (slides.length > 1) reset();
  }

  /* ===== ФОТОБОКС (страницы с шахматкой) ===== */
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.type-media img'));
  if (imgs.length) {
    var srcs = imgs.map(function (im) { return im.getAttribute('src'); });
    var alts = imgs.map(function (im) { return im.getAttribute('alt') || ''; });

    var ov = document.createElement('div');
    ov.className = 'lb-overlay';
    ov.innerHTML =
      '<button class="lb-close" aria-label="Закрыть">&times;</button>' +
      '<button class="lb-nav lb-prev" aria-label="Предыдущее">&#8249;</button>' +
      '<figure class="lb-stage"><img class="lb-img" alt="" /><figcaption class="lb-cap"></figcaption></figure>' +
      '<button class="lb-nav lb-next" aria-label="Следующее">&#8250;</button>' +
      '<div class="lb-count"></div>';
    document.body.appendChild(ov);

    var lbImg = ov.querySelector('.lb-img'),
        lbCap = ov.querySelector('.lb-cap'),
        lbCount = ov.querySelector('.lb-count'),
        cur = 0;

    function show(n) {
      cur = (n + srcs.length) % srcs.length;
      lbImg.src = srcs[cur];
      lbImg.alt = alts[cur];
      lbCap.textContent = alts[cur];
      lbCount.textContent = (cur + 1) + ' / ' + srcs.length;
    }
    function open(n) { show(n); ov.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { ov.classList.remove('open'); document.body.style.overflow = ''; }

    imgs.forEach(function (im, idx) {
      im.style.cursor = 'zoom-in';
      im.addEventListener('click', function () { open(idx); });
    });
    ov.querySelector('.lb-close').addEventListener('click', close);
    ov.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
    ov.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', function (e) {
      if (!ov.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
    });

    var sx = null;
    ov.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    ov.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

});
