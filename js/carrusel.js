// carruseles: cualquier elemento con class="carrusel" (hoy, el fondo del hero y las fotos de sobre mí)
// las fotos son los .carrusel-foto del HTML
// data-auto="6000" -> pasa solo cada 6 segundos (sin data-auto no pasa solo)
document.querySelectorAll('.carrusel').forEach(carrusel => {
  const track = carrusel.querySelector('.carrusel-track');
  const dots = carrusel.querySelector('.carrusel-dots');
  const espera = Number(carrusel.dataset.auto) || 0;
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;  // usuarios que pidieron menos animaciones
  let actual = 0;
  let timer;

  function mostrar(i) {
    const total = track.children.length;
    actual = (i + total) % total;   // de la última vuelve a la primera y al revés
    track.style.transform = `translateX(${-actual * 100}%)`;
    [...dots.children].forEach((d, n) => d.classList.toggle('activo', n === actual));
  }

  // si la persona toca algo, el contador del pase automático vuelve a empezar
  function reiniciarAuto() {
    if (!espera || sinMovimiento) return;
    clearInterval(timer);
    timer = setInterval(() => mostrar(actual + 1), espera);
  }

  // un puntito por foto; flechas y puntitos solo si hay más de una
  for (const foto of track.children) dots.appendChild(document.createElement('span'));
  carrusel.classList.toggle('varias', track.children.length > 1);
  mostrar(0);
  reiniciarAuto();

  carrusel.querySelector('.prev').addEventListener('click', () => { mostrar(actual - 1); reiniciarAuto(); });
  carrusel.querySelector('.next').addEventListener('click', () => { mostrar(actual + 1); reiniciarAuto(); });

  // swipe (dedo o mouse): la foto sigue al dedo y al soltar decide
  let inicioX = null;
  carrusel.addEventListener('pointerdown', e => {
    if (e.target.closest('a, button')) return;   // no robarle el click a links y botones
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
    reiniciarAuto();
  }
  carrusel.addEventListener('pointerup', soltar);
  carrusel.addEventListener('pointercancel', soltar);
});
