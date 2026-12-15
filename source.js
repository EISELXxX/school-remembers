import { photos, archiveImage, imageTransform, imageBox } from './photos.js';
const id = new URLSearchParams(location.search).get('photo'),
  p = Object.hasOwn(photos, id) && photos[id],
  root = document.querySelector('#source');
let zoom = 1,
  rotation = 0;
if (id === 'museum') document.querySelector('header a').href = 'index.html#directors';
function unavailable(message) {
  root.innerHTML = '<p role="alert"></p>';
  root.firstChild.textContent = message;
  document.querySelectorAll('button').forEach((b) => (b.disabled = true));
}
root.addEventListener(
  'error',
  () => unavailable('Не удалось загрузить снимок. Обновите страницу или выберите другую запись.'),
  true,
);
if (!p) {
  unavailable('Этот снимок не найден. Вернитесь в музей и выберите архивную страницу.');
} else {
  document.querySelector('h1').textContent = p.label;
  document.title = p.label + ' — архив школы';
  root.innerHTML = `<div class="source-sheet">${archiveImage(id, { lazy: false, original: true })}</div>`;
  const sheet = root.querySelector('.source-sheet'),
    svg = sheet.querySelector('svg'),
    img = svg.querySelector('image');
  const update = () => {
    const current = { ...p, rotate: (p.rotate + rotation + 360) % 360 };
    if (current.rotate === 270) current.rotate = -90;
    svg.setAttribute('viewBox', imageBox(current));
    const bounds = imageBox(current).split(' '),
      rect = svg.querySelector('clipPath rect');
    ['x', 'y', 'width', 'height'].forEach((key, i) => rect.setAttribute(key, bounds[i]));
    img.setAttribute('transform', imageTransform(current));
    sheet.style.width = zoom * 100 + '%';
    document.querySelector('#zoom-label').textContent = Math.round(zoom * 100) + '%';
    document.querySelector('[data-action="out"]').disabled = zoom <= 1;
    document.querySelector('[data-action="in"]').disabled = zoom >= 3;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    switch (b.dataset.action) {
      case 'in':
        zoom = Math.min(3, zoom + 0.5);
        break;
      case 'out':
        zoom = Math.max(1, zoom - 0.5);
        break;
      case 'rotate':
        rotation = (rotation + 90) % 360;
        break;
      case 'reset':
        zoom = 1;
        rotation = 0;
        break;
    }
    update();
  });
  update();
}
