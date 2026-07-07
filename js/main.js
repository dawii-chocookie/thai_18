document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector("[data-loader]");
  const intro = document.querySelector("[data-intro]");
  const home = document.querySelector("[data-home]");
  const homeItems = document.querySelectorAll("[data-home-item]");
  const homeDiscover = document.querySelector(".home__discover");
  const eyebrow = document.querySelector(".intro__eyebrow");
  const title = document.querySelector("[data-title]");
  const message = document.querySelector("[data-message]");
  const enterButton = document.querySelector("[data-enter-button]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToSection = (selector) => {
    document.querySelector(selector)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  };

  document.body.classList.add("is-loading");
  document.body.classList.add("is-intro-active");
  window.ThaichaAnimations?.buildAtmosphere();

  const revealIntro = () => {
    loader?.classList.add("is-hidden");
    document.body.classList.remove("is-loading");

    setTimeout(() => eyebrow?.classList.add("animate-soft-reveal"), 180);
    setTimeout(() => title?.classList.add("animate-title-reveal"), 520);
    setTimeout(() => message?.classList.add("animate-soft-reveal"), 1350);
    setTimeout(() => enterButton?.classList.add("animate-soft-reveal"), 1900);
  };

  window.addEventListener("load", () => {
    setTimeout(revealIntro, 950);
  });

  enterButton?.addEventListener("click", () => {
    intro?.classList.add("is-entering");
    enterButton.disabled = true;

    setTimeout(() => {
      intro?.classList.add("is-complete");
      home?.classList.add("is-visible");
      document.body.classList.remove("is-intro-active");

      homeItems.forEach((item, index) => {
        setTimeout(() => item.classList.add("animate-reveal-depth"), index * 150);
      });
    }, 780);

    window.dispatchEvent(new CustomEvent("thaicha:intro-complete"));
  });

  homeDiscover?.addEventListener("click", () => {
    scrollToSection("#galerie");
  });
});
