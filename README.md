# AuraGif

**English** · [Français](README.fr.md)

Type a word, get a looping GIF of newspaper clippings with your word highlighted, like the “Aura” GIF everyone keeps reposting.

<p align="center">
  <img src="docs/classic.gif" width="260" alt="“Aura” highlighted in yellow on newsprint">
  <img src="docs/night.gif" width="260" alt="“Vibe” highlighted in pink on a dark page, filmed-screen effect">
  <img src="docs/sepia.gif" width="260" alt="“天气” highlighted in mint on sepia paper">
</p>

<p align="center"><a href="https://devpresc.github.io/Aura-Gif/"><img src="docs/try.svg" alt="Try it now"></a></p>

## What makes it different

Most generators drop your word into lorem ipsum. Here the text around it is **about your word**: real sentences pulled from Wikipedia, in the language you pick. Pause on any frame and it reads.

- 5 languages: English, French, Spanish, Italian, Chinese
- A typeface per clipping, word always centred, same size, constant speed
- Newsprint, white, sepia or night paper, any highlighter colour, optional filmed-screen effect
- 1:1, 4:5 or 9:16, exported as a GIF right in your browser
- No server, no account, no tracking: the only request is the Wikipedia lookup

## Add a language

1. In `js/articles.js`, add an entry to `AuraGif.LANGUES`, e.g. `{ id: 'de', lib: 'DE', nom: 'Deutsch' }` (`cjk: true` for Chinese, Japanese or Korean).
2. Write six fallback articles under `AuraGif.ARTICLES.de` (`rubrique`, `titre`, `chapo`, `signature`, `corps`), with `{w}` where the word goes:
   - nothing right before `{w}` that must agree with it (article, adjective, participle),
   - `{w}` in every title and at least once in the body,
   - every sentence must still read well when paused on the word.
3. Special typography (French spacing, elision…) goes in `remplir()` in `js/layout.js`.
4. Test with a name, a slang word, a two-word phrase and a word starting with a vowel.

Pull requests welcome.

## Credits

- Fonts from Google Fonts: Newsreader, PT Serif, Libre Caslon Text, Merriweather, Archivo, Poppins, Oswald, Noto Serif SC, Noto Sans SC, IBM Plex Mono.
- Excerpts from Wikipedia, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); each GIF lists its sources under the preview.
- Fallback articles, names and bylines are fictional.
- Made by Léo Rinaldi. Code under the [MIT licence](LICENSE).
