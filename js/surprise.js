const surpriseContent = {
  message: "Une dernière petite surprise pour toi... 🐱💜",
  videoSrc: "assets/videos/chat_happy_birthday.mp4",
  imageSrc: "",
  imageAlt: "Souvenir surprise pour Thaïcha",
  memory: "J'espère que cette petite surprise t'aura fait sourire. Joyeux 18 ans Thaïcha ! 🎂✨"
};

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("[data-surprise-section]");
  const intro = document.querySelector("[data-surprise-reveal]");
  const openButton = document.querySelector("[data-surprise-open]");
  const content = document.querySelector("[data-surprise-content]");
  const message = document.querySelector("[data-surprise-message]");
  const media = document.querySelector("[data-surprise-media]");
  const memory = document.querySelector("[data-surprise-memory]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!section || !openButton || !content || !media) {
    return;
  }

  const renderSurprise = () => {
    message.textContent = surpriseContent.message;
    memory.textContent = surpriseContent.memory;

    if (surpriseContent.videoSrc) {
      media.innerHTML = `<video class="surprise-reveal__video" src="${surpriseContent.videoSrc}" controls playsinline></video>`;
      return;
    }

    if (surpriseContent.imageSrc) {
      media.innerHTML = `<img class="surprise-reveal__image" src="${surpriseContent.imageSrc}" alt="${surpriseContent.imageAlt}" loading="lazy">`;
      return;
    }

    media.innerHTML = '<div class="surprise-reveal__placeholder">Image ou vidéo surprise</div>';
  };

  const openSurprise = () => {
    if (section.classList.contains("is-discovered")) {
      return;
    }

    section.classList.add("is-discovered");
    openButton.disabled = true;

    setTimeout(() => {
      content.classList.add("is-visible");
      content.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center"
      });
    }, 760);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      intro?.classList.add("animate-reveal-depth");
      openButton.classList.add("animate-reveal-depth");
      observer.disconnect();
    });
  }, { threshold: 0.2 });

  renderSurprise();
  openButton.addEventListener("click", openSurprise);
  observer.observe(section);
});
