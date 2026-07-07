const letters = [
  {
    author: "Ama ❤️",
    openLabel: "Ouvrir la lettre d'Ama",
    text: `
Ma très chère Thaïcha,

Aujourd'hui, tu fêtes tes 18 ans... Honnêtement, ça me fait bizarre de me dire que le temps est passé aussi vite.

J'ai longtemps cherché les mots pour t'écrire cette lettre, parce que je voulais qu'elle vienne du cœur.

Je ne me souviens plus exactement de la façon dont on a commencé à se parler. Tout ce dont je me rappelle, c'est que c'était en 8ᵉ année, en 2022. Quatre ans déjà... C'est peu à l'échelle d'une vie, mais pour nous, ces quatre années ont suffi pour créer une quantité incroyable de souvenirs. Des fous rires, des conversations, des moments sérieux, des moments complètement absurdes... et tellement d'instants que je garderai toujours dans mon cœur.

J'espère sincèrement que cette amitié continuera de grandir avec le temps. Peu importe où la vie nous mènera, j'aimerais qu'on puisse toujours se retrouver avec la même complicité.

Tu m'as toujours appelée ta petite sœur, celle que tu as toujours voulue mais que tu n'as jamais eue. Tu n'imagines pas à quel point cette place compte pour moi. Je suis tellement reconnaissante de t'avoir dans ma vie, Thaïcha. Je ne te le dis presque jamais, mais je pense que tu le sais déjà.

Tu es une amie exceptionnelle, sache-le.

Les 18 ans marquent un nouveau départ, et je suis convaincue que de très belles choses t'attendent. Je prie de tout mon cœur pour que Dieu te protège, te guide dans chacune de tes décisions, t'accorde la santé, la paix, la réussite et une vie remplie d'amour. Qu'Il réalise les désirs de ton cœur au moment qu'Il jugera parfait.

Ne change jamais ce qui fait de toi cette personne si précieuse. Continue d'être cette jeune femme sincère, drôle, intelligente, belle et bienveillante que tout le monde apprécie.

Merci pour ces quatre merveilleuses années. Merci pour chaque souvenir, chaque rire, chaque conseil et chaque instant partagé. J'espère qu'il y en aura encore des centaines d'autres.

Joyeux 18ᵉ anniversaire, ma Thaïcha.

Je t'aime très fort, et je serai toujours reconnaissante de t'avoir comme grande sœur de cœur.

Avec tout mon amour,

                                        Ama❤️
`
  },
  {
    author: "Keyina 🤍",
    openLabel: "Ouvrir la lettre de Keyina",
    text: `
Pour Thaïcha 🤍
Ma compagne de tjrs 🤍
Joyeux 18 ANS ma star 🤍
18 ans déjà... le temps passe vraiment trop vite 🥹✨
Je repense souvent à notre histoire et je me dis que Dieu a trop bien fait les choses pour nous mettre sur la même route.
Tu te souviens le jour où tu m'as demandé : "c'est qui Keyina ?" et moi j'ai répondu : "c'est moi, c'est moi !" 😂😂
Qui aurait cru que ce petit moment deviendrait le début de notre amitié qui dure jusqu'à aujourd'hui ?
Mais la première fois où j'ai réellement capté que t'étais là, c'était notre première messe en 8ème. Tu étais là, dans la même école que moi, mais on ne se connaissait pas encore... et aujourd'hui t'es ma compagne de tjrs.
Chaque matin, chaque récréation, t'étais là.
Ma partenaire de blagues, de life talks, de regards complices, ma safe place. Franchement, ça me manque trop 🥺❤️
Nos années de classe >>> les meilleures de ma vie !
Nos blagues, nos fous rires, nos discussions à n'en plus finir.
Et nos fameuses punitions surtout avec M. Lineau 😂😂.
On était toujours ensemble dans les bons comme dans les mauvais moments... même quand on savait qu'on allait encore finir punie 😂😂.
T'es drôle, gentille, directe (trop 😂), sincère et authentique. 🤍
Tu dis les choses sans filtre, mais toujours avec ton gros cœur.
Et c'est ça que j'aime chez toi. (se pavre Fok ou chanje 😂😂 ou renmen punition twòp 😂)
→ ne change jamais !!!
Avec toi, je peux parler de tout, de rien, de ma vie, de mes doutes, de mes rêves... et je sais que tu comprends toujours. Girl to girl, tu es plus qu'une amie, t'es une sœur que j'ai choisie. 🤍
Maintenant que t'as 18 ans, une nouvelle vie commence pour toi. Je te souhaite le meilleur du monde, des rêves qui se réalisent, des gens vrais autour de toi et surtout beaucoup de bonheur. Garde toujours ta lumière, ta folie, ton rire et ton cœur en or. Je serai toujours là, peu importe la distance ou la vie. 🥹
Joyeux 18ème anniversaire ma compagne de tjrs 🎂🎁🤍
Je t'aime fort fort fort ! 💗✨
Keyina 🤍
`
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("[data-letter-section]");
  const grid = document.querySelector("[data-letters-grid]");
  const intro = document.querySelector("[data-letter-reveal]");

  if (!section || !grid) {
    return;
  }

  const renderLetterShells = () => {
    grid.innerHTML = letters
      .map((letter, index) => (
        `<article class="letter-experience" data-letter-experience data-letter-index="${index}">
          <p class="letter-experience__author">${letter.author}</p>
          <button class="letter-envelope" type="button" data-letter-open aria-label="${letter.openLabel}">
            <span class="letter-envelope__back" aria-hidden="true"></span>
            <span class="letter-envelope__paper-preview" aria-hidden="true"></span>
            <span class="letter-envelope__front" aria-hidden="true"></span>
            <span class="letter-envelope__flap" aria-hidden="true"></span>
            <span class="letter-envelope__seal" aria-hidden="true"></span>
            <span class="letter-envelope__hint">${letter.openLabel}</span>
          </button>

          <div class="letter-paper" data-letter-paper aria-live="polite" aria-hidden="true">
            <div class="letter-paper__shine" aria-hidden="true"></div>
            <p class="letter-paper__eyebrow">${letter.author}</p>
            <div class="letter-paper__body" data-letter-body>
              <p class="letter-paper__paragraph">Chargement de la lettre...</p>
            </div>
            <p class="letter-paper__signature" data-letter-signature>${letter.author}</p>
          </div>
        </article>`
      ))
      .join("");
  };

  const formatLetterText = (text) => {
    const cleanText = text.trim();

    if (!cleanText) {
      return '<p class="letter-paper__paragraph">Lettre à ajouter dans le fichier texte.</p>';
    }

    return cleanText
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.replace(/\n/g, "<br>"))
      .map((paragraph) => `<p class="letter-paper__paragraph">${paragraph}</p>`)
      .join("");
  };

const loadLetter = async (experience) => {
  const index = Number(experience.dataset.letterIndex);
  const letter = letters[index];
  const body = experience.querySelector("[data-letter-body]");

  if (!letter || !body || experience.dataset.loaded === "true") {
    return;
  }

  body.innerHTML = formatLetterText(letter.text);
  experience.dataset.loaded = "true";
};

  const openLetter = async (experience) => {
    if (experience.classList.contains("is-open")) {
      return;
    }

    await loadLetter(experience);

    const paper = experience.querySelector("[data-letter-paper]");
    const openButton = experience.querySelector("[data-letter-open]");

    experience.classList.add("is-opening");
    openButton.disabled = true;

    setTimeout(() => {
      experience.classList.add("is-open");
      paper.setAttribute("aria-hidden", "false");
    }, 850);

    setTimeout(() => {
      paper.querySelectorAll(".letter-paper__paragraph").forEach((item, index) => {
        setTimeout(() => item.classList.add("is-written"), index * 260);
      });
    }, 1250);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      intro?.classList.add("animate-reveal-depth");
      grid.querySelectorAll(".letter-experience").forEach((experience, index) => {
        setTimeout(() => experience.classList.add("animate-reveal-depth"), index * 150);
      });
      observer.disconnect();
    });
  }, { threshold: 0.18 });

  renderLetterShells();
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-letter-open]");

    if (button) {
      openLetter(button.closest("[data-letter-experience]"));
    }
  });
  observer.observe(section);
});
