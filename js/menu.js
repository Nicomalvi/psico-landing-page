// menu mobile
const burger = document.getElementById('burgerBtn');
const menu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
