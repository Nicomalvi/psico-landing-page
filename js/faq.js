/* FAQ
cada .faq-item tiene un botón .faq-question.
click togglea la clase "open" en el .faq-item.
Toda la animación (abrir Y cerrar) la resuelve el CSS con max-height
*/
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-question');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
  });
});
