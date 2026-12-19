const preview = document.querySelector('#screenshot');
const choices = document.querySelectorAll('figcaption button');

for (const button of choices) {
  button.addEventListener('click', () => {
    for (const choice of choices) choice.setAttribute('aria-pressed', choice === button);
    preview.src = 'media/' + button.dataset.file + '.jpg';
    preview.alt = button.dataset.alt;
  });
}

const dialog = document.querySelector('#demo');
const video = dialog.querySelector('video');

document.querySelector('.play').addEventListener('click', event => {
  event.preventDefault();
  dialog.showModal();
  video.play().catch(() => video.focus());
});

dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  video.pause();
  if (location.hash === '#demo') history.replaceState(null, '', location.pathname);
});

if (location.hash === '#demo') dialog.showModal();
