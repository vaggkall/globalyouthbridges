const box = document.querySelector('.playbox');
const toggle = box.querySelector('button');
const frame = box.querySelector('iframe');
function resizeGame(large) {
  box.classList.toggle('large', large);
  toggle.setAttribute('aria-pressed', String(large));
  toggle.textContent = large ? toggle.dataset.large : toggle.dataset.small;
}
toggle.onclick = () => resizeGame(!box.classList.contains('large'));
function closeGame(event) {
  if (event.key === 'Escape' && box.classList.contains('large')) {
    resizeGame(false);
    toggle.focus();
  }
}
document.addEventListener('keydown', closeGame);
function prepareGame() {
  const doc = frame.contentDocument;
  if (!doc || !doc.querySelector('.quiz')) return;
  doc.querySelector('nav').style.display = 'none';
  doc.querySelector('.quiz').style.maxWidth = 'none';
  doc.addEventListener('keydown', closeGame);
}
frame.addEventListener('load', prepareGame);
prepareGame();
