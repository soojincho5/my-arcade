// 공통 상단 메뉴: 모바일(760px 이하)에서 햄버거 버튼으로 메뉴 여닫기
// index.html과 모든 작품 페이지가 함께 사용
(function () {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const inner = nav.querySelector('.site-nav-inner');
  const list = nav.querySelector('ul');
  if (!inner || !list) return;

  list.id = list.id || 'site-nav-menu';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-controls', list.id);
  btn.innerHTML = '<span aria-hidden="true"></span>';
  inner.insertBefore(btn, list);
  nav.classList.add('has-toggle');

  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }
  setOpen(false);

  btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  list.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setOpen(false); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
})();
