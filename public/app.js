const form = document.querySelector('#newsletter-form');
const status = document.querySelector('#newsletter-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Inscrição confirmada!';
});
