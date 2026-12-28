// 홍보영상: 재생 버튼을 누른 순간에만 화면 크기에 맞는 파일 하나를 받습니다.
(function () {
  var play = document.querySelector('[data-film]');
  if (!play) return;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      document.documentElement.classList.toggle('film-on', es[es.length - 1].isIntersecting);
    }, { threshold: 0.25 }).observe(play.parentNode);
  }
  play.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    var v = document.createElement('video');
    v.controls = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.preload = 'auto';
    v.setAttribute('aria-label', '프라임에셋 188본부 홍보영상');
    v.src = matchMedia('(max-width: 700px)').matches ? play.dataset.mobile : play.dataset.pc;
    play.parentNode.appendChild(v);
    play.hidden = true;
    play.style.display = 'none';
    var p = v.play();
    if (p && p.catch) p.catch(function () {}); // 막히면 영상의 기본 재생 버튼을 누르면 됩니다.
    v.focus({ preventScroll: true });
  });
})();
