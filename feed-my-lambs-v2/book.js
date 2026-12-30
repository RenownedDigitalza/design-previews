const form = document.querySelector('form'), steps = [...form.querySelectorAll('fieldset')], marks = form.querySelectorAll('.road li');
const go = (n) => {
  steps.forEach((s, i) => { s.hidden = i !== n; });
  marks.forEach((m, i) => m.classList.toggle('on', i <= n));
};
const light = (input) => {
  const words = input.value.split(', ');
  for (const chip of input.parentElement.querySelectorAll('.chips button')) chip.setAttribute('aria-pressed', words.includes(chip.textContent));
};
const ready = (step) => [...step.querySelectorAll('input')].every((input) => {
  input.value = input.value.trim();
  return input.reportValidity();
});
form.addEventListener('click', (e) => {
  const chip = e.target.closest('.chips button'), way = e.target.closest('[data-go]');
  if (chip) {
    const input = chip.closest('.ask').querySelector('input'), word = chip.textContent;
    if (input.name === 'note') {
      const words = input.value.split(', ').filter(Boolean);
      input.value = (words.includes(word) ? words.filter((w) => w !== word) : [...words, word]).join(', ');
    } else input.value = input.value === word ? '' : word;
    light(input);
  }
  if (way) {
    const n = Number(way.dataset.go);
    if (n && !ready(steps[0])) return;
    go(n);
    steps[n].querySelector('legend').focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }
});
form.addEventListener('input', (e) => light(e.target));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!steps[0].hidden) return form.querySelector('[data-go="1"]').click();
  if (!ready(steps[1])) return;
  const { child, age, grade, begin, parent, when, note } = Object.fromEntries(new FormData(form));
  const lines = ['Hello Feed My Lambs, I’d like to book a visit.', '', `My name: ${parent}`, `Child: ${child}`, `Age: ${age}`, `Class: ${grade}`, `Starting: ${begin}`, `Visit time that suits me: ${when}`];
  if (note) lines.push(`I’d like to ask about: ${note}`);
  location.href = `https://wa.me/27786200878?text=${encodeURIComponent(lines.join('\n'))}`;
});
for (const input of form.querySelectorAll('input')) light(input);
go(0);
document.querySelector('.menu').addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.hidePopover(); });
