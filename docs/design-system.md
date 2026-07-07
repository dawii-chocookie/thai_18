# Design System - Thaicha 18 ans

## Direction artistique

L'identite visuelle repose sur un mauve lumineux dominant, avec du blanc ivoire pour apporter de la douceur et des accents or utilises uniquement pour les details importants, les titres, les bordures et les effets lumineux.

L'ambiance vise un rendu romantique, premium, cinematographique et feerique, avec des transitions douces, une sensation de profondeur et un ensemble plus clair qu'une ambiance nocturne classique.

## Fichiers CSS

- `css/variables.css` : couleurs, typographies, espacements, ombres, transitions, rayons et effets.
- `css/style.css` : base globale, fonds, textes, sections, cartes, boutons et utilitaires visuels.
- `css/animations.css` : animations generales reutilisables.
- `css/responsive.css` : adaptations tablette et mobile.

## Utilisation recommandee

Pour les futures pages, charger les fichiers dans cet ordre :

```html
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/responsive.css">
```

`style.css` importe deja `variables.css` et `animations.css`.
