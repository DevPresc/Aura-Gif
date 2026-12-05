# AuraGif

Type a word, pick a language, get a looping GIF of newspaper articles where your word is highlighted, like the “Aura” GIF everyone keeps reposting.

**[Try it in your browser →](https://YOUR-USERNAME.github.io/auragif/)**

<!-- Export a GIF from the site, save it as docs/demo.gif, then uncomment:
![AuraGif demo](docs/demo.gif)
-->

## What makes it different

Most "highlighted word" generators drop your word into lorem ipsum. Here the text around the word is **about the word**: it is looked up on Wikipedia in the language you pick, and every excerpt is a real sentence that uses it, with the sentence before and after. Pause the GIF on any stop and you read something like:

> An **aura** is a perceptual disturbance experienced by some with epilepsy or migraine.
> L’**aura** désigne un contour coloré, comme un « halo de lumière »…

Like the original, every frame is a hard cut to another clipping, at about 15 fps, with your word always in the middle and always the same size.

## Features

- Any word or short phrase, up to 24 characters
- Context from Wikipedia in English, French, Spanish, Italian and Simplified Chinese, with hand-written fallback articles for words Wikipedia doesn't know
- Two paces at a constant speed: frantic, the default (a new clipping every 0.07 s), and fast (every 0.12 s)
- Effects: clean, or phone (a screen filmed with a phone: lens distortion on the edges, moiré, noise)
- At least 7 clippings per GIF, up to 12, each from a different Wikipedia page when possible
- Interface in English or French
- Word style: highlighted, bold, or both
- Five highlighter colours plus a custom one, four paper styles (newsprint, white, sepia, night)
- 1:1, 4:5 and 9:16 formats, 240 / 360 / 480 px wide
- Export to an animated GIF that loops forever, encoded in the browser
- Settings live in the URL, so you can share a link to an exact GIF: `?mot=aura&langue=fr&rythme=frenetique&effet=net&style=lesdeux&surl=F4DF4E&papier=journal&format=1:1&largeur=360&graine=42`
- No build step, no dependencies, no server, no tracking. The only request leaving the page is the Wikipedia lookup of your word

## How it works

```
index.html
css/style.css
js/i18n.js       interface text, English and French
js/articles.js   hand-written fallback articles, per language
js/layout.js     fills the templates, breaks lines, lays out a newspaper column
js/sources.js    Wikipedia lookup: real sentences containing the word
js/render.js     the edit: one clipping per frame, word centred, depth of field and smeared cuts
js/gif.js        small GIF89a encoder (LZW) with a palette built from the scene colours
js/app.js        UI, live preview, export
```

1. **Context.** The word is searched on `<lang>.wikipedia.org` (public API, no key). Pages whose title is the word itself ("Aura (paranormal)", "Aura (symptom)") come first; disambiguation pages are skipped. Their text is split into sentences with `Intl.Segmenter`, and each sentence containing the word (whole-word match) becomes an excerpt together with its neighbours.
2. **Fallback.** If Wikipedia returns fewer than three usable sentences, the page uses hand-written articles built around a `{w}` placeholder, where the word is treated as a name or a term so the grammar always holds (French elision `d’Aura` / `de Rizz` included).
3. **Layout.** Excerpts are set in a justified newspaper column, measured with the real web fonts. Chinese text breaks between characters and respects basic punctuation rules.
4. **Edit.** Each excerpt becomes its own clipping, set in its own typeface (seven Latin, two Chinese). The GIF cuts to a different clipping on every frame or two, in shuffled order, always centred on the word at the same size, with a little jitter in framing and tilt. Shots favour occurrences in the middle of a line, so the frame is always full of text. Every clipping stays on screen for the same number of frames and every frame of a GIF has the same delay (6 cs in fast, 7 cs in frantic), so the speed never changes.
5. **Look.** The neighbouring clippings continue above and below the one being filmed, so tall formats never show a blank band. Each frame stacks a blurred layer, a slightly soft band and a sharp strip around the word, plus a light vignette. Some cuts get a transition frame: the previous clipping shows through and both are smeared along a random direction.
6. **GIF.** The renderer only ever produces blends of paper, ink and highlighter, so the 256-colour palette is built from those ramps instead of being computed per frame. Frames are LZW-encoded on the main thread, all with the same delay.

## Run it locally

Any static file server works, for example:

```sh
npx serve .
# or
python -m http.server 8000
```

Then open the printed address.

## Add a language

1. Open `js/articles.js`.
2. Add an entry to `AuraGif.LANGUES`, e.g. `{ id: 'de', lib: 'DE', nom: 'Deutsch' }`. Set `cjk: true` for Chinese, Japanese or Korean.
3. Add six articles under `AuraGif.ARTICLES.de` (fields `rubrique`, `titre`, `chapo`, `signature`, `corps`), with `{w}` where the word goes. Writing rules:
   - no article or adjective that must agree with `{w}` right before it,
   - no past participle that agrees with `{w}`,
   - `{w}` in every title and at least once in the body,
   - every sentence must still read naturally when the GIF is paused on the word.
4. If the language needs special typography (like French spacing or elision), add it in `remplir()` in `js/layout.js`.
5. Check it with a few very different words: a name, a lowercase slang word, a two-word phrase, a word starting with a vowel.

Pull requests with new languages or better articles are welcome.

## Deploying your own copy

Fork the repository, then in **Settings → Pages** choose **Deploy from a branch**, branch `main`, folder `/ (root)`. The site appears at `https://<your-username>.github.io/<repo-name>/` after a minute or two.

## Credits

- Fonts: [Newsreader](https://fonts.google.com/specimen/Newsreader), [PT Serif](https://fonts.google.com/specimen/PT+Serif), [Libre Caslon Text](https://fonts.google.com/specimen/Libre+Caslon+Text), [Archivo](https://fonts.google.com/specimen/Archivo), [Poppins](https://fonts.google.com/specimen/Poppins), [Oswald](https://fonts.google.com/specimen/Oswald), [Merriweather](https://fonts.google.com/specimen/Merriweather), [Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC), [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), served by Google Fonts. If they cannot load, the page falls back to system serif fonts.
- Excerpts come from Wikipedia and are licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); the page lists and links the source articles under the preview.
- The fallback articles, names and bylines are fictional.

## Licence

[MIT](LICENSE)
