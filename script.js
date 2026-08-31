// menu mobile
const burger = document.getElementById('burgerBtn');
const menu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
      document.getElementById('formNote').classList.add('show');
      form.reset();
    } else {
      alert('Hubo un problema al enviar el mensaje. Intentá de nuevo o escribí directamente por mail.');
    }
  } catch (error) {
    alert('Hubo un problema al enviar el mensaje. Intentá de nuevo o escribí directamente por mail.');
  }
});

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
