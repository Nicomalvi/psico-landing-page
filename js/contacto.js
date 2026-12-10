// envío del formulario por FormSubmit sin salir de la página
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
