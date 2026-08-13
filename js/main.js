document.addEventListener('DOMContentLoaded', () => {
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const newsletterForm = document.querySelector('#newsletter form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = newsletterForm.querySelector('button');
      const emailInput = newsletterForm.querySelector('input[type="email"]');

      if (button && emailInput) {
        button.textContent = '¡Gracias!';
        emailInput.value = '';
        setTimeout(() => {
          button.textContent = 'Suscribirme';
        }, 1800);
      }
    });
  }
});
