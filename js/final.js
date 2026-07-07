const finalContent = {
  message: "Que cette nouvelle vie d'adulte soit remplie de joie, d'amour, de rêves réalisés et de souvenirs encore plus beaux que ceux déjà partagés."
};

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("[data-final-section]");
  const reveal = document.querySelector("[data-final-reveal]");
  const message = document.querySelector("[data-final-message]");
  const particles = document.querySelector("[data-final-particles]");
  const confetti = document.querySelector("[data-final-confetti]");

  if (!section || !particles || !confetti) {
    return;
  }

  const buildParticles = () => {
    particles.innerHTML = Array.from({ length: 34 }, (_, index) => (
      `<span class="final-particle" style="--x: ${Math.random() * 100}%; --delay: ${Math.random() * 4}s; --duration: ${6 + Math.random() * 5}s; --size: ${2 + Math.random() * 4}px;"></span>`
    )).join("");

    confetti.innerHTML = Array.from({ length: 46 }, (_, index) => (
      `<span class="final-confetti-piece" style="--x: ${Math.random() * 100}%; --delay: ${Math.random() * 5}s; --duration: ${5 + Math.random() * 4}s; --rotate: ${Math.random() * 180}deg;"></span>`
    )).join("");
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      reveal?.classList.add("is-visible");
      section.classList.add("is-celebrating");
      observer.disconnect();
    });
  }, { threshold: 0.28 });

  message.textContent = finalContent.message;
  buildParticles();
  observer.observe(section);
});
