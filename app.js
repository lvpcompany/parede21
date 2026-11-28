(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  // Entrada dos blocos
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });

  // Header, barra fixa e parallax
  const top = $('.top'), sticky = $('#sticky'), bg = $('.hero-bg img'), offer = $('#oferta');
  let tick = false;
  const onScroll = () => {
    const y = scrollY;
    top && top.classList.toggle('solid', y > 30);
    if (sticky && offer) { const r = offer.getBoundingClientRect(); sticky.classList.toggle('show', y > innerHeight * .7 && !(r.top < innerHeight && r.bottom > 0)); }
    if (bg && !reduce && y < innerHeight) bg.style.transform = `translateY(${y * .18}px) scale(1.08)`;
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // 3D que segue o ponteiro
  if (fine && !reduce) {
    $$('.tilt').forEach(c => {
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`; });
      c.addEventListener('pointerleave', () => c.style.transform = '');
    });
    const cube = $('#cube');
    addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      $$('[data-depth]').forEach(f => f.style.transform = `translate(${x * f.dataset.depth}px,${y * f.dataset.depth}px)`);
      if (cube) cube.style.transform = `rotateY(${-14 + x * 18}deg) rotateX(${6 - y * 14}deg)`;
    }, { passive: true });
  }

  // Animação do exercício (ponte), só quando visível
  const torso = $('#p-torso'), leg = $('#p-leg');
  if (torso && !reduce) {
    let on = false;
    const L = (a, b, t) => a + (b - a) * t;
    const draw = ms => {
      if (!on) return;
      const t = (1 - Math.cos(ms / 900)) / 2;
      const hx = L(135, 130, t), hy = L(164, 125, t);
      torso.setAttribute('d', `M70 163L${hx} ${hy}`);
      leg.setAttribute('d', `M${hx} ${hy}L${L(190, 195, t)} ${L(105, 95, t)}L258 ${L(108, 105, t)}`);
      requestAnimationFrame(draw);
    };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(draw); }).observe($('#cube'));
  }

  // Partículas leves
  const cv = $('#particles');
  if (cv && !reduce) {
    const c = cv.getContext('2d'); let W, H, P;
    const init = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; P = Array.from({ length: Math.min(60, W / 22 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .4, v: Math.random() * .3 + .08 })); };
    const run = () => { if (!document.hidden) { c.clearRect(0, 0, W, H); c.fillStyle = '#ffb457'; for (const p of P) { p.y -= p.v; if (p.y < -4) p.y = H + 4; c.globalAlpha = p.r / 3.4; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); } } requestAnimationFrame(run); };
    init(); run(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; init(); } });
  }
})();
