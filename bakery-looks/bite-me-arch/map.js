document.querySelector('[data-map]').addEventListener('click', (x) => {
  const frame = document.createElement('iframe'), box = x.currentTarget.parentElement;
  frame.title = 'Google map of Tladi, Soweto';
  frame.src = 'https://www.google.com/maps?q=Tladi%2C%20Soweto&z=14&output=embed';
  box.replaceChildren(frame);
  frame.focus();
});
