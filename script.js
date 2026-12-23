// index.html 방명록 스크립트 (글은 localStorage에 저장)
const KEY = 'portfolioGuestbook';
const form = document.getElementById('gbForm');
const nick = document.getElementById('nick');
const msg = document.getElementById('msg');
const count = document.getElementById('msgCount');
const list = document.getElementById('entries');
const entryCount = document.getElementById('entryCount');

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
function save(items) { localStorage.setItem(KEY, JSON.stringify(items)); }

function formatDate(t) {
  const d = new Date(t);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function render() {
  const items = load();
  list.innerHTML = '';
  entryCount.textContent = `${items.length} ${items.length === 1 ? 'MESSAGE' : 'MESSAGES'}`;
  if (items.length === 0) {
    list.innerHTML = '<div class="empty">아직 남겨진 글이 없어요.<br>첫 번째 방문 소감을 남겨 주세요! 🙌</div>';
    return;
  }
  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'entry';
    el.innerHTML = `
      <div class="entry-head"><span class="entry-name"></span><span class="entry-date"></span></div>
      <div class="entry-msg"></div>
      <button type="button" class="entry-del">삭제</button>`;
    // textContent로 넣어서 HTML이 실행되지 않게 함
    el.querySelector('.entry-name').textContent = item.name;
    el.querySelector('.entry-date').textContent = formatDate(item.time);
    el.querySelector('.entry-msg').textContent = item.msg;
    el.querySelector('.entry-del').setAttribute('aria-label', `${item.name}님의 글 삭제`);
    el.querySelector('.entry-del').onclick = () => {
      if (!confirm('이 글을 삭제할까요?')) return;
      save(load().filter(x => x.time !== item.time));
      render();
    };
    list.appendChild(el);
  });
}

msg.addEventListener('input', () => { count.textContent = msg.value.length; });

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = nick.value.trim();
  const text = msg.value.trim();
  if (!name || !text) return;
  const items = load();
  items.unshift({ name, msg: text, time: Date.now() });
  save(items);
  msg.value = '';
  count.textContent = '0';
  render();
});

render();
