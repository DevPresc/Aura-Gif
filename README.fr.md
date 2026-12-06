# AuraGif

[English](README.md) · **Français**

Tapez un mot, obtenez un GIF en boucle de coupures de presse où votre mot est surligné, comme le GIF « Aura » que tout le monde repartage.

<p align="center">
  <img src="docs/classic.gif" width="260" alt="« Aura » surligné en jaune sur papier journal">
  <img src="docs/night.gif" width="260" alt="« Vibe » surligné en rose sur page sombre, effet écran filmé">
  <img src="docs/sepia.gif" width="260" alt="« 天气 » surligné en menthe sur papier sépia">
</p>

<p align="center"><a href="https://devpresc.github.io/Aura-Gif/"><img src="docs/essayer.svg" alt="Essayer"></a></p>

## Ce qui le rend différent

La plupart des générateurs collent votre mot dans du lorem ipsum. Ici, le texte autour **parle de votre mot** : de vraies phrases tirées de Wikipédia, dans la langue choisie. Mettez sur pause, ça se lit.

- 5 langues : anglais, français, espagnol, italien, chinois
- Une typo par coupure, mot toujours au centre, même taille, vitesse constante
- Papier journal, blanc, sépia ou nuit, surligneur de n’importe quelle couleur, effet écran filmé en option
- 1:1, 4:5 ou 9:16, export en GIF directement dans le navigateur
- Ni serveur, ni compte, ni pistage : la seule requête est la recherche Wikipédia

## Ajouter une langue

1. Dans `js/articles.js`, ajoutez une entrée à `AuraGif.LANGUES`, par ex. `{ id: 'de', lib: 'DE', nom: 'Deutsch' }` (`cjk: true` pour le chinois, le japonais ou le coréen).
2. Écrivez six articles de secours dans `AuraGif.ARTICLES.de` (`rubrique`, `titre`, `chapo`, `signature`, `corps`), avec `{w}` à la place du mot :
   - rien juste avant `{w}` qui doive s’accorder avec lui (article, adjectif, participe),
   - `{w}` dans chaque titre et au moins une fois dans le corps,
   - chaque phrase doit rester lisible quand on met en pause sur le mot.
3. La typographie particulière (espaces français, élision…) se règle dans `remplir()` de `js/layout.js`.
4. Testez avec un nom, un mot d’argot, une expression de deux mots et un mot qui commence par une voyelle.

Les pull requests sont les bienvenues.

## Crédits

- Polices Google Fonts : Newsreader, PT Serif, Libre Caslon Text, Merriweather, Archivo, Poppins, Oswald, Noto Serif SC, Noto Sans SC, IBM Plex Mono.
- Extraits tirés de Wikipédia, sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) ; chaque GIF liste ses sources sous l’aperçu.
- Les articles de secours, noms et signatures sont fictifs.
- Par Léo Rinaldi. Code sous [licence MIT](LICENSE).
