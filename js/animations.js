(function () {
  const createFloatingElements = (container, className, amount, options = {}) => {
    if (!container) {
      return;
    }

    const fragment = document.createDocumentFragment();

    for (let index = 0; index < amount; index += 1) {
      const element = document.createElement("span");
      const duration = random(options.minDuration || 4, options.maxDuration || 10);
      const delay = random(0, options.maxDelay || 6);
      const moveX = random(options.minMoveX || -32, options.maxMoveX || 32);
      const size = random(options.minSize || 2, options.maxSize || 6);

      element.className = className;
      element.style.left = `${random(0, 100)}%`;
      element.style.top = `${random(0, 100)}%`;
      element.style.width = `${size}px`;
      element.style.setProperty("--duration", `${duration}s`);
      element.style.setProperty("--delay", `${delay}s`);
      element.style.setProperty("--move-x", `${moveX}px`);
      fragment.appendChild(element);
    }

    container.appendChild(fragment);
  };

  const random = (min, max) => Math.random() * (max - min) + min;

  const initParallax = () => {
    const intro = document.querySelector("[data-intro]");
    const layer = document.querySelector("[data-parallax-layer]");

    if (!intro || !layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    intro.addEventListener("pointermove", (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 14;
      const y = (event.clientY / window.innerHeight - 0.5) * 10;

      layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    intro.addEventListener("pointerleave", () => {
      layer.style.transform = "translate3d(0, 0, 0)";
    });
  };

  window.ThaichaAnimations = {
    buildAtmosphere() {
      createFloatingElements(document.querySelector("[data-loader-particles]"), "particle", 22, {
        minDuration: 4,
        maxDuration: 8,
        maxDelay: 3,
        minSize: 2,
        maxSize: 5
      });

      createFloatingElements(document.querySelector("[data-stars]"), "star", 54, {
        minDuration: 2.8,
        maxDuration: 6,
        maxDelay: 5,
        minSize: 1,
        maxSize: 3
      });

      createFloatingElements(document.querySelector("[data-dust]"), "dust", 28, {
        minDuration: 6,
        maxDuration: 12,
        maxDelay: 7,
        minMoveX: -22,
        maxMoveX: 22,
        minSize: 2,
        maxSize: 4
      });

      initParallax();
    }
  };
})();
