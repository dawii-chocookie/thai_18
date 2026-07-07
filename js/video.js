const videoMemories = [
  {
    name: "Souvenir en mouvement",
    src: "assets/videos/video_01.mp4",
    description: ""
  },
  {
    name: "Moment partagé",
    src: "assets/videos/video_02.mp4",
    description: ""
  },
  {
    name: "Éclat de vie",
    src: "assets/videos/video_03.mp4",
    description: ""
  }
];

const videoSectionIntro = "Certains souvenirs méritent d'être revécus...";

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("[data-video-section]");
  const grid = document.querySelector("[data-video-grid]");
  const intro = document.querySelector("[data-video-reveal]");
  const introText = document.querySelector("[data-video-intro-text]");
  const player = document.querySelector("[data-video-player]");
  const media = document.querySelector("[data-video-media]");
  const title = document.querySelector("[data-video-title]");
  const description = document.querySelector("[data-video-description]");
  const closeButton = document.querySelector("[data-video-close]");

  if (!grid || !player || !media) {
    return;
  }

  let activeButton = null;

  const renderVideos = () => {
    if (videoMemories.length === 0) {
      grid.innerHTML = '<p class="video-empty">Les souvenirs vidéo seront ajoutés bientôt.</p>';
      return;
    }

    grid.innerHTML = videoMemories
      .map((video, index) => (
        `<button class="video-card" type="button" data-video-index="${index}" aria-label="Lire ${video.name}">
          <video class="video-card__preview" src="${video.src}" muted loop playsinline preload="metadata"></video>
          <span class="video-card__content">
            <span class="video-card__play" aria-hidden="true"></span>
          </span>
        </button>`
      ))
      .join("");

    grid.querySelectorAll(".video-card").forEach((card, index) => {
      card.style.animationDelay = `${index * 120}ms`;
      const preview = card.querySelector(".video-card__preview");

      card.addEventListener("mouseenter", () => preview?.play().catch(() => {}));
      card.addEventListener("mouseleave", () => {
        if (!preview) {
          return;
        }

        preview.pause();
        preview.currentTime = 0;
      });
    });
  };

  const openPlayer = (index, trigger) => {
    const video = videoMemories[index];

    if (!video) {
      return;
    }

    activeButton = trigger;
    media.src = video.src;
    title.textContent = "";
    description.textContent = "";
    player.classList.add("is-open");
    player.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-video-open");
    closeButton?.focus();

    media.play().catch(() => {});
  };

  const closePlayer = () => {
    player.classList.remove("is-open");
    player.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-video-open");
    media.pause();
    media.removeAttribute("src");
    media.load();
    activeButton?.focus();
  };

  if (introText) {
    introText.textContent = videoSectionIntro;
  }

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-video-index]");

    if (card) {
      openPlayer(Number(card.dataset.videoIndex), card);
    }
  });

  closeButton?.addEventListener("click", closePlayer);

  player.addEventListener("click", (event) => {
    if (event.target === player) {
      closePlayer();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && player.classList.contains("is-open")) {
      closePlayer();
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      intro?.classList.add("animate-reveal-depth");
      grid.querySelectorAll(".video-card").forEach((card, index) => {
        setTimeout(() => card.classList.add("animate-video-in"), index * 120);
      });
      revealObserver.disconnect();
    });
  }, { threshold: 0.22 });

  renderVideos();

  if (section) {
    revealObserver.observe(section);
  }
});
