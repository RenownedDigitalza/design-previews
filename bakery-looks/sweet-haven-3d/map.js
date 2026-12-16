document.querySelector('[data-map]').addEventListener('click', (x) => {
  const frame = document.createElement('iframe'), box = x.currentTarget.parentElement;
  frame.title = 'Google map of Durbanville, Cape Town';
  frame.src = 'https://www.google.com/maps?q=Durbanville%2C%20Cape%20Town&z=14&output=embed';
  box.replaceChildren(frame);
  frame.focus();
});
