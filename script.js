// menu mobile
const burger = document.getElementById('burgerBtn');
const menu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.submit-btn');
  const ajaxUrl = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');

  btn.disabled = true;               // evita doble envío
  btn.textContent = 'Enviando...';

  try {
    const response = await fetch(ajaxUrl, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok && String(result.success) === 'true') {
      document.getElementById('formNote').classList.add('show');
      form.reset();
    } else {
      throw new Error(result.message || 'Error');
    }
  } catch (error) {
    alert('Hubo un problema al enviar el mensaje. Intentá de nuevo o escribí directamente a lic.elianamalvicino@gmail.com');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Enviar consulta';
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
