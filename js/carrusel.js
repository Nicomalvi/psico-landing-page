// carrusel de fotos de "Sobre mí"
// las fotos son los .carrusel-foto del HTML
const carrusel = document.getElementById('carrusel');
const track = carrusel.querySelector('.carrusel-track');
const dots = carrusel.querySelector('.carrusel-dots');
let actual = 0;

function mostrar(i) {
  const total = track.children.length;
  actual = (i + total) % total;   // de la última vuelve a la primera y al revés
  track.style.transform = `translateX(${-actual * 100}%)`;
  [...dots.children].forEach((d, n) => d.classList.toggle('activo', n === actual));
}

// un puntito por foto; flechas y puntitos solo si hay más de una
for (const foto of track.children) dots.appendChild(document.createElement('span'));
carrusel.classList.toggle('varias', track.children.length > 1);
mostrar(0);

carrusel.querySelector('.prev').addEventListener('click', () => mostrar(actual - 1));
carrusel.querySelector('.next').addEventListener('click', () => mostrar(actual + 1));

// swipe (dedo o mouse): la foto sigue al dedo y al soltar decide
let inicioX = null;
carrusel.addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  inicioX = e.clientX;
  track.style.transition = 'none';
  carrusel.setPointerCapture(e.pointerId);
});
carrusel.addEventListener('pointermove', e => {
  if (inicioX === null) return;
  track.style.transform = `translateX(calc(${-actual * 100}% + ${e.clientX - inicioX}px))`;
});
function soltar(e) {
  if (inicioX === null) return;
  const dx = e.clientX - inicioX;
  inicioX = null;
  track.style.transition = '';
  if (dx < -50) mostrar(actual + 1);
  else if (dx > 50) mostrar(actual - 1);
  else mostrar(actual);   // movimiento chico -> vuelve a su lugar
}
carrusel.addEventListener('pointerup', soltar);
carrusel.addEventListener('pointercancel', soltar);
