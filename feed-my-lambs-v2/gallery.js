const box = document.querySelector('dialog'), reel = box.querySelector('.reel'), cells = [...document.querySelectorAll('.photos button')];
cells.forEach((cell, i) => cell.addEventListener('click', () => {
  if (!reel.children.length) reel.append(...cells.map((c) => c.firstElementChild.cloneNode()));
  box.showModal();
  reel.scrollTo({ left: reel.children[i].offsetLeft - (reel.clientWidth - reel.children[i].offsetWidth) / 2, behavior: 'instant' });
}));
box.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') box.close(); });
box.addEventListener('keydown', (e) => {
  const way = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (way) reel.scrollBy({ left: way * reel.clientWidth * 0.9 });
});
document.querySelector('.menu').addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.hidePopover(); });
