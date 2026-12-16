const bot = JSON.parse(document.getElementById('bot').textContent);
const box = document.getElementById('chat'), fab = document.querySelector('[data-chat-open]');
const body = box.querySelector('[data-chat-body]'), status = box.querySelector('[data-chat-status]'), quick = box.querySelector('[data-chat-quick]'), input = box.querySelector('input');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STATUS = 'Quick answers · replies instantly';
const link = (path) => bot.root + path;
const time = () => new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });
const down = () => { body.scrollTop = body.scrollHeight; };

const say = (who, text, links = []) => {
  const m = document.createElement('div');
  m.className = `msg msg--${who}`;
  m.append(text);
  if (links.length) {
    const row = document.createElement('div');
    row.className = 'msg__links';
    links.forEach(([label, href, main]) => {
      const a = document.createElement('a');
      a.textContent = label;
      a.href = href;
      if (main) a.className = 'is-main';
      if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
      row.append(a);
    });
    m.append(row);
  }
  const t = document.createElement('time');
  t.textContent = time();
  m.append(t);
  body.append(m);
  down();
};

let queue = Promise.resolve();
const reply = (text, links) => {
  queue = queue.then(async () => {
    const t = document.createElement('div');
    t.className = 'typing';
    t.innerHTML = '<i></i><i></i><i></i>';
    status.textContent = 'typing…';
    body.append(t);
    down();
    await new Promise((r) => setTimeout(r, reduced ? 150 : 700));
    t.remove();
    status.textContent = STATUS;
    say('in', text, links);
  });
};

const order = ['Order now', link('order.html'), true];
const wa = ['WhatsApp us', `https://wa.me/${bot.wa}`, true];
const human = () => reply(`Happy to put you through. WhatsApp us on ${bot.phone} or call, and we reply the same working day.`, [wa, ['Call', `tel:${bot.tel}`]]);
const what = () => reply(`We bake ${bot.items.map((s) => s.name.toLowerCase()).join(', ')}. Everything is baked to order.`, [['See the menu', link('menu.html'), true]]);
const prices = () => reply(`Starting prices:\n${bot.items.map((s) => `${s.name}: ${s.price}`).join('\n')}\nWe confirm your exact price on WhatsApp.`, [order]);
const soon = () => reply(`How far ahead to order:\n${bot.items.map((s) => `${s.name}: ${s.ahead}`).join('\n')}\nNeed it sooner? Ask us, we often have space.`, [order]);
const hours = () => reply(`Our hours:\n${bot.hours.join('\n')}`);
const ordering = () => reply('Easy. Pick what you’d like, tell us the date, and send it to us on WhatsApp. We confirm the design and price there.', [order]);

[['What do you bake?', what], ['Prices', prices], ['How soon can I get a cake?', soon], ['Hours', hours], ['How do I order?', ordering], ['Talk to a person', human]].forEach(([label, fn]) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.addEventListener('click', () => { say('out', label); fn(); });
  quick.append(b);
});

const words = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3);
const stop = new Set([...bot.items.flatMap((s) => words(s.name)), 'have', 'your', 'with', 'what', 'does', 'that', 'this', 'there', 'about', 'want', 'would', 'like', 'make', 'cake']);
const answer = (text) => {
  const q = text.toLowerCase();
  const hits = (s) => words(s.name).filter((w) => !/^cakes?$/.test(w) && q.includes(w.replace(/s$/, ''))).length;
  const item = bot.items.reduce((top, s) => (hits(s) > (top ? hits(top) : 0) ? s : top), null);
  if (/\bpay|deposit|\beft\b|card|cash/.test(q)) return reply(bot.faq.find(([fq]) => /pay/i.test(fq))[1]);
  if (/keep|fresh|store|fridge|leftover/.test(q)) return reply(bot.faq.find(([fq]) => /keep/i.test(fq))[1]);
  if (/price|cost|how much|charge|rand|budget|\br\d/.test(q)) return item ? reply(`${item.name}: ${item.price}. ${item.ahead}.`, [[`Order ${item.name.toLowerCase()}`, link(`order.html?item=${item.slug}`), true]]) : prices();
  if (/how (long|soon|fast|quick)|ready|earliest|ahead|notice|today|tomorrow|last.?minute/.test(q)) return item ? reply(`${item.name}: ${item.ahead}. Need it sooner? Ask us, we often have space.`, [[`Order ${item.name.toLowerCase()}`, link(`order.html?item=${item.slug}`), true]]) : soon();
  if (/open|hour|close|weekend|sunday|saturday/.test(q) && !item) return hours();
  if (/order|book|buy/.test(q)) return item ? reply(`Lovely. You can order ${item.name.toLowerCase()} here.`, [[`Order ${item.name.toLowerCase()}`, link(`order.html?item=${item.slug}`), true]]) : ordering();
  if (/person|human|call|whatsapp|speak|talk|phone/.test(q)) return human();
  if (/what do you|menu|offer|sell|bake\b/.test(q) && !item) return what();
  let best = null, score = 0;
  const qw = new Set(words(q).filter((w) => !stop.has(w)));
  bot.faq.forEach(([fq, fa]) => { const s = words(fq + ' ' + fa).filter((w) => qw.has(w)).length; if (s > score) { score = s; best = fa; } });
  if (best) return reply(best);
  if (item) return reply(`${item.name}: ${item.line}\n${item.price}. ${item.ahead}.`, [[`Order ${item.name.toLowerCase()}`, link(`order.html?item=${item.slug}`), true], ['See photos', link(`products/${item.slug}.html`)]]);
  if (/^(hi|hello|hey|morning|afternoon|howzit)\b/.test(q)) return reply('Hi! Ask me about our cakes, prices or how soon you can get one.');
  if (/thank|great|perfect|cool|sharp/.test(q)) return reply('You’re welcome! Anything else, just ask.');
  reply(`I’m not sure about that one, but the team will know. WhatsApp us on ${bot.phone}.`, [wa]);
};

const fit = () => {
  const kb = box.classList.contains('is-open') && innerHeight - visualViewport.height - visualViewport.offsetTop > 80;
  box.classList.toggle('is-kb', kb);
  box.style.top = kb ? `${visualViewport.offsetTop + 8}px` : '';
  box.style.height = kb ? `${visualViewport.height - 16}px` : '';
  if (kb) down();
};
visualViewport.addEventListener('resize', fit);
visualViewport.addEventListener('scroll', fit);

let started = false;
const setChat = (open) => {
  box.classList.toggle('is-open', open);
  fab.setAttribute('aria-expanded', String(open));
  fit();
  if (open && !started) { started = true; reply(`Hi, welcome to ${bot.name}! Tap a question below or type your own.`); }
  if (open && matchMedia('(hover: hover) and (pointer: fine)').matches) setTimeout(() => input.focus({ preventScroll: true }), 300);
};
box.querySelector('[data-chat-close]').addEventListener('click', () => { setChat(false); fab.focus(); });
document.addEventListener('keydown', (x) => { if (x.key === 'Escape' && box.classList.contains('is-open')) setChat(false); });
box.querySelector('form').addEventListener('submit', (x) => {
  x.preventDefault();
  const t = input.value.trim();
  if (!t) return;
  input.value = '';
  say('out', t);
  answer(t);
});

const SPOT = 'sweet-haven-chat-spot';
let spot = null, drag = null, moved = false;
const place = () => {
  if (!spot) return;
  fab.style.left = `${Math.max(4, Math.min(innerWidth - fab.offsetWidth - 4, spot.x * innerWidth))}px`;
  fab.style.top = `${Math.max(70, Math.min(innerHeight - fab.offsetHeight - 4, spot.y * innerHeight))}px`;
  fab.style.right = 'auto';
  fab.style.bottom = 'auto';
};
try { spot = JSON.parse(localStorage.getItem(SPOT)); } catch { spot = null; }
place();
addEventListener('resize', place);
fab.addEventListener('pointerdown', (x) => {
  const r = fab.getBoundingClientRect();
  drag = { x: x.clientX, y: x.clientY, dx: x.clientX - r.left, dy: x.clientY - r.top, w: r.width, h: r.height };
  moved = false;
  fab.setPointerCapture(x.pointerId);
});
fab.addEventListener('pointermove', (x) => {
  if (!drag) return;
  if (!moved && Math.hypot(x.clientX - drag.x, x.clientY - drag.y) < 8) return;
  moved = true;
  fab.classList.add('is-dragging');
  fab.style.left = `${Math.max(4, Math.min(innerWidth - drag.w - 4, x.clientX - drag.dx))}px`;
  fab.style.top = `${Math.max(70, Math.min(innerHeight - drag.h - 4, x.clientY - drag.dy))}px`;
  fab.style.right = 'auto';
  fab.style.bottom = 'auto';
});
const drop = () => {
  if (!drag) return;
  if (moved) {
    const r = fab.getBoundingClientRect();
    fab.classList.remove('is-dragging');
    spot = { x: +(r.left / innerWidth).toFixed(4), y: +(r.top / innerHeight).toFixed(4) };
    try { localStorage.setItem(SPOT, JSON.stringify(spot)); } catch { }
  }
  drag = null;
};
fab.addEventListener('pointerup', drop);
fab.addEventListener('pointercancel', drop);
fab.addEventListener('click', (x) => {
  if (moved) { x.preventDefault(); moved = false; return; }
  setChat(!box.classList.contains('is-open'));
});
document.addEventListener('pointerdown', (x) => {
  if (x.pointerType === 'mouse') return;
  const el = x.target.closest('[data-i], .social a');
  if (!el) return;
  el.classList.remove('is-pop');
  void el.offsetWidth;
  el.classList.add('is-pop');
});
document.addEventListener('animationend', (x) => x.target.closest?.('.is-pop')?.classList.remove('is-pop'));
