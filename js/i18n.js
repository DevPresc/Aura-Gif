(function () {
  'use strict';
  const A = (window.AuraGif = window.AuraGif || {});

  A.LANGUES_SITE = [
    { id: 'en', lib: 'EN', nom: 'English' },
    { id: 'fr', lib: 'FR', nom: 'Français' },
  ];

  A.TEXTES = {
    en: {
      'doc.titre': 'AuraGif — your word, in the news',
      evitement: 'Skip to the settings',
      'site.langue': 'Site language',
      'site.source': 'Source code',
      slogan: 'Type a word. Watch it make the news.',
      'reglages.aria': 'Settings',
      'mot.lib': 'Your word',
      'mot.aide': 'The text around it comes from Wikipedia.',
      'langue.lib': 'Language of the articles',
      'rythme.lib': 'Pace',
      'rythme.frenetique': 'Frantic',
      'rythme.rapide': 'Fast',
      'surl.lib': 'Highlighter',
      'surl.perso': 'Custom highlighter colour',
      'surl.jaune': 'Marker yellow',
      'surl.rose': 'Pink',
      'surl.menthe': 'Mint',
      'surl.mandarine': 'Tangerine',
      'surl.ciel': 'Sky',
      'style.lib': 'Word style',
      'style.surligne': 'Highlight',
      'style.gras': 'Bold',
      'style.lesdeux': 'Both',
      'effet.lib': 'Effect',
      'effet.net': 'Clean',
      'effet.telephone': 'Phone',
      'effet.aide': 'Phone: a filmed screen, bent at the edges.',
      'papier.lib': 'Paper',
      'papier.journal': 'Newsprint',
      'papier.blanc': 'White',
      'papier.sepia': 'Sepia',
      'papier.nuit': 'Night',
      'format.lib': 'Format',
      'largeur.lib': 'Width',
      melanger: 'Shuffle the articles',
      'export.lib': 'Export GIF',
      'export.encodage': 'Encoding {pct}%',
      'export.fait': 'Saved {nom} · {poids} · ',
      'export.encore': 'download again',
      'export.echec': 'Export failed: {err}',
      'export.info': '{l} × {h} px · {images} frames · {secs} s loop · constant speed',
      'apercu.aria': 'Preview',
      'apercu.canvas': 'Animated preview: newspaper articles in {langue} with the word “{mot}” highlighted',
      enpause: 'Paused — go ahead, read it',
      lecture: 'Play',
      pause: 'Pause',
      curseur: 'Position in the animation',
      legende: 'Tap the frame to freeze it: the sentences around your word are real.',
      'sources.resume': 'Sources: {n} Wikipedia pages, CC BY-SA 4.0',
      'note.recherche': 'Looking up “{mot}” on Wikipedia ({langue})…',
      'note.reels': '{n} real excerpts, {pages} Wikipedia pages ({langue}).',
      'note.mixte': '{n} real excerpts about “{mot}” from Wikipedia ({langue}), plus {m} built-in articles to reach {min}.',
      'note.peu': 'Wikipedia has too little on “{mot}”, using built-in articles.',
      'note.horsligne': 'Wikipedia unreachable, using built-in articles.',
      'notes.t': 'Real sentences',
      'notes.p': 'from Wikipedia, about your word.',
      licence: 'Code: MIT licence.',
      auteur: 'By Léo Rinaldi.',
    },
    fr: {
      'doc.titre': 'AuraGif — votre mot fait la une',
      evitement: 'Aller aux réglages',
      'site.langue': 'Langue du site',
      'site.source': 'Code source',
      slogan: 'Tapez un mot. Regardez-le faire la une.',
      'reglages.aria': 'Réglages',
      'mot.lib': 'Votre mot',
      'mot.aide': 'Le texte autour vient de Wikipédia.',
      'langue.lib': 'Langue des articles',
      'rythme.lib': 'Rythme',
      'rythme.frenetique': 'Frénétique',
      'rythme.rapide': 'Rapide',
      'surl.lib': 'Surligneur',
      'surl.perso': 'Couleur de surligneur personnalisée',
      'surl.jaune': 'Jaune fluo',
      'surl.rose': 'Rose',
      'surl.menthe': 'Menthe',
      'surl.mandarine': 'Mandarine',
      'surl.ciel': 'Ciel',
      'style.lib': 'Style du mot',
      'style.surligne': 'Surligné',
      'style.gras': 'Gras',
      'style.lesdeux': 'Les deux',
      'effet.lib': 'Effet',
      'effet.net': 'Net',
      'effet.telephone': 'Téléphone',
      'effet.aide': 'Téléphone : un écran filmé, bords déformés.',
      'papier.lib': 'Papier',
      'papier.journal': 'Journal',
      'papier.blanc': 'Blanc',
      'papier.sepia': 'Sépia',
      'papier.nuit': 'Nuit',
      'format.lib': 'Format',
      'largeur.lib': 'Largeur',
      melanger: 'Mélanger les articles',
      'export.lib': 'Exporter le GIF',
      'export.encodage': 'Encodage {pct} %',
      'export.fait': '{nom} enregistré · {poids} · ',
      'export.encore': 'télécharger à nouveau',
      'export.echec': 'Échec de l’export : {err}',
      'export.info': '{l} × {h} px · {images} images · boucle de {secs} s · vitesse constante',
      'apercu.aria': 'Aperçu',
      'apercu.canvas': 'Aperçu animé : articles de presse en {langue} avec le mot « {mot} » surligné',
      enpause: 'En pause, prenez le temps de lire',
      lecture: 'Lecture',
      pause: 'Pause',
      curseur: 'Position dans l’animation',
      legende: 'Touchez l’image pour la figer : les phrases autour de votre mot sont réelles.',
      'sources.resume': 'Sources : {n} pages Wikipédia, CC BY-SA 4.0',
      'note.recherche': 'Recherche de « {mot} » sur Wikipédia ({langue})…',
      'note.reels': '{n} extraits réels, {pages} pages Wikipédia ({langue}).',
      'note.mixte': '{n} extraits réels sur « {mot} » tirés de Wikipédia ({langue}), plus {m} articles intégrés pour atteindre {min}.',
      'note.peu': 'Wikipédia n’a pas assez sur « {mot} », articles intégrés utilisés.',
      'note.horsligne': 'Wikipédia injoignable, articles intégrés utilisés.',
      'notes.t': 'De vraies phrases',
      'notes.p': 'tirées de Wikipédia, sur votre mot.',
      licence: 'Code : licence MIT.',
      auteur: 'Par Léo Rinaldi.',
    },
  };

  A.langueSite = 'en';

  A.t = function (cle, vars) {
    const table = A.TEXTES[A.langueSite] || A.TEXTES.en;
    let s = cle in table ? table[cle] : A.TEXTES.en[cle];
    if (s === undefined) return cle;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? String(vars[k]) : m; });
    }
    return s;
  };

  A.traduire = function () {
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = A.t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', A.t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) { el.title = A.t(el.dataset.i18nTitle); });
    document.documentElement.lang = A.langueSite;
    document.title = A.t('doc.titre');
  };
})();
