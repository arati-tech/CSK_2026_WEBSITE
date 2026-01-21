// Simple animation on scroll (optional)
window.addEventListener("scroll", () => {
  document.querySelectorAll(".card").forEach(card => {
    card.style.transform = "translateY(0)";
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".mini-contact-form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you! Your message has been received.");
      form.reset();
    });
  }
});
const animatedElements = document.querySelectorAll(".animate");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

animatedElements.forEach(el => observer.observe(el));
