const personalQualities = [
  {
    quality: "Sa lumière",
    message: "Tu as cette façon rare de rendre les moments plus doux.",
    personalLine: "Ta présence reste, même quand l'instant est passé."
  },
  {
    quality: "Son courage",
    message: "Tu avances avec une force calme, même quand le chemin demande de la patience.",
    personalLine: "C'est une qualité qui te rend profondément admirable."
  },
  {
    quality: "Sa tendresse",
    message: "Dans tes gestes et tes mots, il y a une attention qui touche le coeur.",
    personalLine: "Ceux qui t'aiment savent combien cela compte."
  },
  {
    quality: "Ses rêves",
    message: "À 18 ans, tu portes déjà en toi une histoire pleine de promesses.",
    personalLine: "Que rien n'éteigne ce qui brille en toi."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("[data-qualities-section]");
  const header = document.querySelector("[data-qualities-reveal]");
  const grid = document.querySelector("[data-qualities-grid]");

  if (!section || !grid) {
    return;
  }

  const renderQualities = () => {
    if (personalQualities.length === 0) {
      grid.innerHTML = '<p class="qualities-empty">Les messages personnels seront ajoutés bientôt.</p>';
      return;
    }

    grid.innerHTML = personalQualities
      .map((item, index) => (
        `<article class="quality-card" style="--quality-index: ${index}">
          <span class="quality-card__number">${String(index + 1).padStart(2, "0")}</span>
          <h3 class="quality-card__title">${item.quality}</h3>
          <p class="quality-card__message">${item.message}</p>
          <p class="quality-card__line">${item.personalLine}</p>
        </article>`
      ))
      .join("");
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      header?.classList.add("animate-reveal-depth");
      grid.querySelectorAll(".quality-card").forEach((card, index) => {
        setTimeout(() => card.classList.add("animate-quality-in"), index * 130);
      });
      observer.disconnect();
    });
  }, { threshold: 0.18 });

  renderQualities();
  observer.observe(section);
});
