const yearEl = document.querySelector('[data-year]');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Close other FAQ entries when one opens for a smoother reading experience
const faqDetails = document.querySelectorAll('.faq details');
faqDetails.forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      faqDetails.forEach((other) => {
        if (other !== detail) other.open = false;
      });
    }
  });
});
