document.querySelector('.menu').addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.hidePopover(); });
