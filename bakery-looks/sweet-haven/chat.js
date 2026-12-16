const bot = JSON.parse(document.getElementById('bot').textContent);
const box = document.getElementById('chat'), fab = document.querySelector('[data-chat-open]');
const body = box.querySelector('[data-chat-body]'), status = box.querySelector('[data-chat-status]'), quick = box.querySelector('[data-chat-quick]'), input = box.querySelector('input');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STATUS = 'AI assistant · replies in seconds';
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

const history = [];
const LIMITS = {
  busy: 'You’re sending messages a bit fast. Give it a minute, or WhatsApp us.',
  daily: `That’s today’s chat limit for your device. WhatsApp us on ${bot.phone} and the team will help.`,
};
const same = (a, b) => a.toLowerCase().replace(/\W+/g, ' ').trim() === b?.toLowerCase().replace(/\W+/g, ' ').trim();
let batch = [];
let busy = false;
let typing = null;
const next = async () => {
  if (busy || !batch.length) return;
  busy = true;
  const sent = batch.length;
  history.push({ role: 'user', content: batch.join('\n').slice(-450) });
  typing = document.createElement('div');
  typing.className = 'typing';
  typing.innerHTML = '<i></i><i></i><i></i>';
  status.textContent = 'typing…';
  body.append(typing);
  down();
  const res = await fetch(bot.ai, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-5) }) })
    .then((r) => r.json()).catch(() => null);
  typing.remove();
  status.textContent = STATUS;
  if (batch.length > sent) {
    history.pop();
  } else if (!res?.reply) {
    batch = [];
    history.pop();
    say('in', LIMITS[res?.error] || `Sorry, I can’t answer that right now. WhatsApp us on ${bot.phone} and the team will help.`, [wa]);
  } else {
    batch = [];
    history.push({ role: 'assistant', content: res.reply });
    const item = bot.items.find((s) => res.reply.toLowerCase().includes(s.name.toLowerCase()));
    say('in', res.reply, item ? [[`Order ${item.name.toLowerCase()}`, link(`order.html?item=${item.slug}`), true]] : []);
  }
  await new Promise((r) => setTimeout(r, 1500));
  busy = false;
  next();
};
const ask = (text) => {
  if (batch.some((b) => same(b, text))) return;
  if (!batch.length && same(text, history.findLast((m) => m.role === 'user')?.content)) {
    reply('You asked that just now: my answer is just above. Anything else?');
    return;
  }
  batch.push(text);
  if (busy && typing?.isConnected) body.append(typing);
  next();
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
  ask(t);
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
