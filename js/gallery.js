const galleryPhotos = [
  {
    src: "assets/images/portrait_01.jpg",
    title: "Souvenir lumineux"
  },
  {
    src: "assets/images/portrait_02.jpg",
    title: "Instant précieux"
  },
  {
    src: "assets/images/portrait_03.jpg",
    title: "Douce mémoire"
  },
  {
    src: "assets/images/portrait_04.jpg",
    title: "Jour de joie"
  },
  {
    src: "assets/images/portrait_05.jpg",
    title: "Sourire partagé"
  },
  {
    src: "assets/images/portrait_06.jpg",
    title: "Moment tendre"
  },
  {
    src: "assets/images/portrait_07.jpg",
    title: "Éclat de vie"
  },
  {
    src: "assets/images/portrait_08.jpg",
    title: "Belle parenthèse"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("[data-gallery-grid]");
  const section = document.querySelector("[data-gallery-section]");
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");
  const closeButton = document.querySelector("[data-lightbox-close]");
  const prevButton = document.querySelector("[data-lightbox-prev]");
  const nextButton = document.querySelector("[data-lightbox-next]");
  const header = document.querySelector("[data-gallery-reveal]");

  if (!grid || !lightbox || !lightboxImage || !lightboxCaption) {
    return;
  }

  let visiblePhotos = [...galleryPhotos];
  let currentIndex = 0;

  const renderGallery = () => {
    visiblePhotos = [...galleryPhotos];

    if (visiblePhotos.length === 0) {
      grid.innerHTML = '<p class="gallery__empty">Aucune photo dans cette catégorie pour le moment.</p>';
      return;
    }

    grid.innerHTML = visiblePhotos
      .map((photo, index) => (
        `<button class="gallery__item" type="button" data-photo-index="${index}" aria-label="Ouvrir ${photo.title}">
          <img src="${photo.src}" alt="${photo.title}" loading="lazy">
        </button>`
      ))
      .join("");

    grid.querySelectorAll(".gallery__item").forEach((item, index) => {
      item.style.animationDelay = `${index * 90}ms`;
      requestAnimationFrame(() => item.classList.add("animate-gallery-in"));
    });
  };

  const openLightbox = (index) => {
    currentIndex = index;
    const photo = visiblePhotos[currentIndex];

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.title;
    lightboxCaption.textContent = "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-lightbox-open");
    closeButton?.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-lightbox-open");
  };

  const showPhoto = (direction) => {
    currentIndex = (currentIndex + direction + visiblePhotos.length) % visiblePhotos.length;
    const photo = visiblePhotos[currentIndex];

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.title;
    lightboxCaption.textContent = "";
  };

  grid.addEventListener("click", (event) => {
    const item = event.target.closest("[data-photo-index]");

    if (item) {
      openLightbox(Number(item.dataset.photoIndex));
    }
  });

  closeButton?.addEventListener("click", closeLightbox);
  prevButton?.addEventListener("click", () => showPhoto(-1));
  nextButton?.addEventListener("click", () => showPhoto(1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      showPhoto(-1);
    }

    if (event.key === "ArrowRight") {
      showPhoto(1);
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        header?.classList.add("animate-reveal-depth");
        grid.querySelectorAll(".gallery__item").forEach((item, index) => {
          setTimeout(() => item.classList.add("animate-gallery-in"), index * 90);
        });
        revealObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });

  renderGallery();

  if (section) {
    revealObserver.observe(section);
  }
});
