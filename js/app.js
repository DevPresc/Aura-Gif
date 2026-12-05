(function () {
  'use strict';
  const A = window.AuraGif;
  const $ = function (sel) { return document.querySelector(sel); };

  const SURLIGNEURS = [
    { nom: 'jaune', hex: '#F4DF4E' },
    { nom: 'rose', hex: '#FFA3C8' },
    { nom: 'menthe', hex: '#A3E8B8' },
    { nom: 'mandarine', hex: '#FFB85C' },
    { nom: 'ciel', hex: '#9CD6F2' },
  ];
  const PAPIERS = {
    journal: { papier: '#ECE8DF', encre: '#1C1B17', vignette: 0.12 },
    blanc: { papier: '#FAFAF7', encre: '#121212', vignette: 0.1 },
    sepia: { papier: '#E8E0D1', encre: '#2A2622', vignette: 0.2 },
    nuit: { papier: '#161614', encre: '#E6E1D6', vignette: 0 },
  };
  const STYLES_MOT = ['surligne', 'gras', 'lesdeux'];
  const FORMATS = { '1:1': [1, 1], '4:5': [4, 5], '9:16': [9, 16] };
  const LARGEURS = [240, 360, 480];
  const EFFETS = ['net', 'telephone'];
  const MIN_ARTICLES = 7;
  const MAX_ARTICLES = 12;
  const ENCRE_SURL = '#151410';
  const CLE_LANGUE = 'auragif-langue';

  function nettoyerMot(m) {
    return (m || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  }

  const params = new URLSearchParams(location.search);
  const langueNav = (navigator.language || 'en').slice(0, 2).toLowerCase();

  let langueSauvee = null;
  try { langueSauvee = localStorage.getItem(CLE_LANGUE); } catch (e) { langueSauvee = null; }
  A.langueSite = A.TEXTES[langueSauvee] ? langueSauvee : langueNav === 'fr' ? 'fr' : 'en';

  const estLangue = function (l) { return A.LANGUES.some(function (x) { return x.id === l; }); };
  const parmi = function (liste, v, defaut) { return liste.indexOf(v) >= 0 ? v : defaut; };
  const surlParam = (params.get('surl') || '').replace('#', '');

  const etat = {
    mot: nettoyerMot(params.get('mot')) || 'Aura',
    langue: estLangue(params.get('langue')) ? params.get('langue') : estLangue(langueNav) ? langueNav : 'en',
    surl: /^[0-9a-f]{6}$/i.test(surlParam) ? '#' + surlParam.toUpperCase() : SURLIGNEURS[0].hex,
    style: parmi(STYLES_MOT, params.get('style'), 'lesdeux'),
    effet: parmi(EFFETS, params.get('effet'), 'net'),
    papier: PAPIERS[params.get('papier')] ? params.get('papier') : 'journal',
    format: FORMATS[params.get('format')] ? params.get('format') : '1:1',
    largeur: parmi(LARGEURS, +params.get('largeur'), 360),
    rythme: A.RYTHMES[params.get('rythme')] ? params.get('rythme') : 'frenetique',
    graine: (parseInt(params.get('graine'), 10) >>> 0) || ((Math.random() * 1e9) >>> 0),
  };

  function majUrl() {
    const p = new URLSearchParams({
      mot: etat.mot,
      langue: etat.langue,
      surl: etat.surl.slice(1),
      style: etat.style,
      effet: etat.effet,
      papier: etat.papier,
      format: etat.format,
      largeur: String(etat.largeur),
      rythme: etat.rythme,
      graine: String(etat.graine),
    });
    try {
      history.replaceState(null, '', '?' + p.toString());
    } catch (e) {
      return;
    }
  }

  function couleurs() {
    const p = PAPIERS[etat.papier];
    return {
      papier: p.papier,
      encre: p.encre,
      gris: A.melangeHex(p.encre, p.papier, 0.45),
      surl: etat.surl,
      encreSurl: ENCRE_SURL,
      vignette: p.vignette,
      style: etat.style,
      effet: etat.effet,
    };
  }

  function groupeRadio(el, options, actuel, auChoix, dessin) {
    el.setAttribute('role', 'radiogroup');
    el.textContent = '';
    const boutons = options.map(function (o) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.dataset.val = String(o.val);
      if (dessin) dessin(b, o);
      else b.textContent = o.lib;
      if (o.titre) b.title = o.titre;
      b.addEventListener('click', function () { choisir(o.val, true); });
      el.appendChild(b);
      return b;
    });
    function choisir(val, declencher) {
      boutons.forEach(function (b) {
        const oui = b.dataset.val === String(val);
        b.setAttribute('aria-checked', oui ? 'true' : 'false');
        b.tabIndex = oui ? 0 : -1;
      });
      if (!boutons.some(function (b) { return b.tabIndex === 0; }) && boutons[0]) boutons[0].tabIndex = 0;
      if (declencher) auChoix(val);
    }
    el.addEventListener('keydown', function (e) {
      const sens = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in sens)) return;
      e.preventDefault();
      const i = boutons.indexOf(document.activeElement);
      const suivant = boutons[(i + sens[e.key] + boutons.length) % boutons.length];
      suivant.focus();
      suivant.click();
    });
    choisir(actuel, false);
    return { choisir: choisir };
  }

  const saisie = $('#mot');
  const canvas = $('#apercu');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const cadre = $('#cadre');
  const btnLecture = $('#lecture');
  const curseur = $('#curseur');
  const temps = $('#temps');
  const badge = $('#badge-pause');
  const btnExport = $('#exporter');
  const libExport = $('#exporter-lib');
  const progression = $('#progression');
  const statut = $('#statut');
  const saisiePerso = $('#surl-perso');
  const teintePerso = saisiePerso.closest('.teinte');
  const noteSource = $('#note-source');
  const blocSources = $('#sources');

  const rendu = new A.Rendu();
  let page = null;
  let anim = null;
  let t = 0;
  let enLecture = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let aRedessiner = true;
  let enExport = false;
  let jeton = 0;
  let requete = null;

  function nomLangue() {
    return A.LANGUES.find(function (l) { return l.id === etat.langue; }).nom;
  }

  let articlesAffiches = [];
  function afficherSources(articles) {
    articlesAffiches = articles;
    const ouvert = !!blocSources.querySelector('details[open]');
    blocSources.textContent = '';
    const vus = new Set();
    const liens = articles.filter(function (a) {
      if (!a.url || vus.has(a.url)) return false;
      vus.add(a.url);
      return true;
    });
    if (!liens.length) return;
    const details = document.createElement('details');
    details.open = ouvert;
    const resume = document.createElement('summary');
    resume.textContent = A.t('sources.resume', { n: liens.length });
    const liste = document.createElement('p');
    details.append(resume, liste);
    blocSources.append(details);
    liens.forEach(function (a, i) {
      if (i) liste.append(' · ');
      const lien = document.createElement('a');
      lien.href = a.url;
      lien.target = '_blank';
      lien.rel = 'noopener';
      lien.textContent = a.source;
      liste.append(lien);
    });
  }

  let note = { cle: 'mot.aide', vars: null };
  function ecrireNote(cle, vars) {
    note = { cle: cle, vars: vars || null };
    noteSource.textContent = A.t(cle, vars);
  }

  async function reconstruire(remiseAZero) {
    const j = ++jeton;

    let extraits = null;
    if (requete) requete.abort();
    requete = new AbortController();
    ecrireNote('note.recherche', { mot: etat.mot, langue: nomLangue() });
    try {
      extraits = await A.chercherExtraits(etat.mot, etat.langue, requete.signal);
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      extraits = null;
    }
    if (j !== jeton) return;

    let articles = [];
    const vars = { mot: etat.mot, langue: nomLangue(), min: MIN_ARTICLES };
    if (extraits && extraits.length) {
      articles = A.extraitsVersArticles(extraits, etat.mot, etat.langue, etat.graine, MAX_ARTICLES);
    }
    const reels = articles.length;
    if (reels < MIN_ARTICLES) {
      const ajout = A.articlesIntegres(etat.langue, etat.mot, etat.graine, MIN_ARTICLES - reels);
      articles = articles.concat(ajout);
      vars.n = reels;
      vars.m = ajout.length;
      if (!extraits) ecrireNote('note.horsligne', vars);
      else if (reels < 3) ecrireNote('note.peu', vars);
      else ecrireNote('note.mixte', vars);
    } else {
      vars.n = reels;
      vars.pages = new Set(articles.map(function (a) { return a.url; })).size;
      ecrireNote('note.reels', vars);
    }
    afficherSources(articles);

    await A.chargerPolices(etat.langue, A.texteBrut(articles));
    if (j !== jeton) return;
    A.viderMesures();
    page = A.composerPage(articles, etat.langue, etat.graine, { gras: etat.style !== 'surligne' });
    anim = A.creerAnimation(page, A.RYTHMES[etat.rythme], etat.graine);
    t = remiseAZero ? 0 : t % anim.duree;
    curseur.max = String(anim.duree);
    canvas.setAttribute('aria-label', A.t('apercu.canvas', { langue: nomLangue(), mot: etat.mot }));
    aRedessiner = true;
    majInfoExport();
  }

  function dimensionner() {
    const r = FORMATS[etat.format];
    document.documentElement.style.setProperty('--ratio', String(r[0] / r[1]));
    cadre.style.aspectRatio = r[0] + ' / ' + r[1];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const l = Math.max(120, Math.min(900, Math.round(cadre.clientWidth * dpr)));
    const h = Math.round((l * r[1]) / r[0]);
    if (canvas.width !== l || canvas.height !== h) {
      canvas.width = l;
      canvas.height = h;
    }
    aRedessiner = true;
  }

  function lire(oui, poser) {
    if (!oui && poser && anim) {
      t = anim.poser(t);
      aRedessiner = true;
    }
    enLecture = oui;
    btnLecture.textContent = A.t(oui ? 'pause' : 'lecture');
    badge.hidden = oui;
  }

  function majLecteur() {
    if (!anim) return;
    curseur.value = String(t);
    temps.textContent = t.toFixed(1) + ' / ' + anim.duree.toFixed(1) + ' s';
  }

  let avant = performance.now();
  let affichee = -1;
  function boucle(maintenant) {
    const dt = Math.min(0.5, (maintenant - avant) / 1000);
    avant = maintenant;
    if (anim && enLecture && !enExport) {
      t = (t + dt) % anim.duree;
      if (anim.indice(t) !== affichee) aRedessiner = true;
      else majLecteur();
    }
    if (aRedessiner && page && !enExport) {
      rendu.dessiner(ctx, canvas.width, canvas.height, page, anim, t, couleurs());
      affichee = anim.indice(t);
      majLecteur();
      aRedessiner = false;
    }
    requestAnimationFrame(boucle);
  }

  function tailleExport() {
    const r = FORMATS[etat.format];
    return [etat.largeur, Math.round((etat.largeur * r[1]) / r[0])];
  }

  function majInfoExport() {
    if (!anim || enExport) return;
    const s = tailleExport();
    statut.textContent = A.t('export.info', { l: s[0], h: s[1], images: anim.nbImages, secs: anim.duree.toFixed(2) });
  }

  function nomFichier() {
    const slug = etat.mot
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase();
    return 'auragif-' + (slug || 'mot') + '-' + etat.langue + '.gif';
  }

  function poids(n) {
    return n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.round(n / 1e3) + ' KB';
  }

  function respirer() {
    return new Promise(function (ok) {
      const canal = new MessageChannel();
      canal.port1.onmessage = function () { ok(); };
      canal.port2.postMessage(null);
    });
  }

  let derniereUrl = null;

  async function exporter() {
    if (!anim || enExport) return;
    enExport = true;
    btnExport.disabled = true;
    progression.hidden = false;
    const barre = progression.firstElementChild;
    barre.style.width = '0%';

    try {
      const [L, H] = tailleExport();
      const toile = document.createElement('canvas');
      toile.width = L;
      toile.height = H;
      const tctx = toile.getContext('2d', { willReadFrequently: true });
      const r = new A.Rendu();
      const coul = couleurs();
      const enc = new A.EncodeurGif(L, H, A.creerPalette(coul));
      const nb = anim.nbImages;

      for (let i = 0; i < nb; i++) {
        r.dessiner(tctx, L, H, page, anim, (i + 0.5) / anim.ips, coul);
        enc.ajouterImage(tctx.getImageData(0, 0, L, H).data, anim.dureeImage);
        const pct = Math.round(((i + 1) / nb) * 100);
        barre.style.width = pct + '%';
        libExport.textContent = A.t('export.encodage', { pct: pct });
        await respirer();
      }

      const fichier = enc.terminer();
      if (derniereUrl) URL.revokeObjectURL(derniereUrl);
      derniereUrl = URL.createObjectURL(fichier);
      const nom = nomFichier();
      const a = document.createElement('a');
      a.href = derniereUrl;
      a.download = nom;
      document.body.appendChild(a);
      a.click();
      a.remove();

      statut.textContent = '';
      statut.append(A.t('export.fait', { nom: nom, poids: poids(fichier.size) }));
      const encore = document.createElement('a');
      encore.href = derniereUrl;
      encore.download = nom;
      encore.textContent = A.t('export.encore');
      statut.append(encore);
    } catch (err) {
      console.error(err);
      statut.textContent = A.t('export.echec', { err: err && err.message ? err.message : err });
    } finally {
      enExport = false;
      btnExport.disabled = false;
      libExport.textContent = A.t('export.lib');
      progression.hidden = true;
      aRedessiner = true;
    }
  }

  saisie.value = etat.mot;
  let minuterie = null;
  saisie.addEventListener('input', function () {
    clearTimeout(minuterie);
    minuterie = setTimeout(function () {
      const m = nettoyerMot(saisie.value) || 'Aura';
      if (m === etat.mot) return;
      etat.mot = m;
      majUrl();
      reconstruire(true);
    }, 450);
  });

  function options(id, valeurs) {
    return valeurs.map(function (v) { return { val: v, lib: A.t(id + '.' + v) }; });
  }

  groupeRadio(
    $('#langue'),
    A.LANGUES.map(function (l) { return { val: l.id, lib: l.lib, titre: l.nom }; }),
    etat.langue,
    function (v) {
      etat.langue = v;
      majUrl();
      reconstruire(true);
    }
  );

  groupeRadio($('#rythme'), options('rythme', Object.keys(A.RYTHMES)), etat.rythme, function (v) {
    etat.rythme = v;
    majUrl();
    reconstruire(true);
  });

  const groupeSurl = groupeRadio(
    $('#surl'),
    SURLIGNEURS.map(function (s) { return { val: s.hex, titre: A.t('surl.' + s.nom), nom: s.nom }; }),
    etat.surl,
    function (v) { choisirSurl(v); },
    function (b, o) {
      b.className = 'teinte';
      b.style.setProperty('--c', o.val);
      b.setAttribute('aria-label', o.titre);
      b.dataset.i18nAria = 'surl.' + o.nom;
      b.dataset.i18nTitle = 'surl.' + o.nom;
    }
  );

  function choisirSurl(hex) {
    etat.surl = hex.toUpperCase();
    document.documentElement.style.setProperty('--surl', etat.surl);
    const predefini = SURLIGNEURS.some(function (s) { return s.hex === etat.surl; });
    teintePerso.classList.toggle('actif', !predefini);
    teintePerso.style.setProperty('--c', predefini ? 'transparent' : etat.surl);
    saisiePerso.value = etat.surl.toLowerCase();
    groupeSurl.choisir(etat.surl, false);
    majUrl();
    aRedessiner = true;
  }
  saisiePerso.addEventListener('input', function () { choisirSurl(saisiePerso.value); });

  groupeRadio($('#style'), options('style', STYLES_MOT), etat.style, function (v) {
    etat.style = v;
    majUrl();
    reconstruire(false);
  });

  groupeRadio($('#effet'), options('effet', EFFETS), etat.effet, function (v) {
    etat.effet = v;
    majUrl();
    aRedessiner = true;
  });

  groupeRadio($('#papier'), options('papier', Object.keys(PAPIERS)), etat.papier, function (v) {
    etat.papier = v;
    majUrl();
    aRedessiner = true;
  });

  groupeRadio(
    $('#format'),
    Object.keys(FORMATS).map(function (k) { return { val: k, lib: k }; }),
    etat.format,
    function (v) {
      etat.format = v;
      majUrl();
      dimensionner();
      majInfoExport();
    }
  );

  groupeRadio(
    $('#largeur'),
    LARGEURS.map(function (l) { return { val: l, lib: String(l) }; }),
    etat.largeur,
    function (v) {
      etat.largeur = +v;
      majUrl();
      majInfoExport();
    }
  );

  $('#melanger').addEventListener('click', function () {
    etat.graine = (Math.random() * 1e9) >>> 0;
    majUrl();
    reconstruire(true);
  });

  btnExport.addEventListener('click', exporter);

  btnLecture.addEventListener('click', function () { lire(!enLecture, true); });
  canvas.addEventListener('click', function () { lire(!enLecture, true); });
  curseur.addEventListener('input', function () {
    lire(false);
    t = +curseur.value;
    aRedessiner = true;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== ' ' || e.target.closest('input, button, textarea, select, a')) return;
    e.preventDefault();
    lire(!enLecture, true);
  });

  const hote = location.hostname;
  if (/\.github\.io$/i.test(hote)) {
    const compte = hote.split('.')[0];
    const depot = location.pathname.split('/').filter(Boolean)[0];
    $('#lien-source').href = 'https://github.com/' + compte + '/' + (depot || compte + '.github.io');
  }

  function appliquerLangueSite() {
    A.traduire();
    ['rythme', 'style', 'effet', 'papier'].forEach(function (id) {
      document.querySelectorAll('#' + id + ' button').forEach(function (b) {
        b.textContent = A.t(id + '.' + b.dataset.val);
      });
    });
    libExport.textContent = A.t('export.lib');
    btnLecture.textContent = A.t(enLecture ? 'pause' : 'lecture');
    noteSource.textContent = A.t(note.cle, note.vars);
    if (anim) {
      canvas.setAttribute('aria-label', A.t('apercu.canvas', { langue: nomLangue(), mot: etat.mot }));
      afficherSources(articlesAffiches);
    }
    majInfoExport();
  }

  groupeRadio(
    $('#langue-site'),
    A.LANGUES_SITE.map(function (l) { return { val: l.id, lib: l.lib, titre: l.nom }; }),
    A.langueSite,
    function (v) {
      A.langueSite = v;
      appliquerLangueSite();
      try { localStorage.setItem(CLE_LANGUE, v); } catch (e) { return; }
    }
  );

  new ResizeObserver(dimensionner).observe(cadre);
  window.addEventListener('resize', dimensionner);

  const reglages = $('.reglages');
  const ecranLarge = window.matchMedia('(min-width: 1000px) and (min-height: 560px)');
  let ajustementPrevu = false;
  function ajuster() {
    ajustementPrevu = false;
    const racine = document.documentElement;
    racine.classList.remove('deux-col');
    if (!ecranLarge.matches) return;
    if (reglages.scrollHeight > reglages.clientHeight + 1) racine.classList.add('deux-col');
  }
  function prevoirAjustement() {
    if (ajustementPrevu) return;
    ajustementPrevu = true;
    requestAnimationFrame(ajuster);
  }
  window.addEventListener('resize', prevoirAjustement);
  const observateur = new ResizeObserver(prevoirAjustement);
  document.querySelectorAll('.reglages__col').forEach(function (col) { observateur.observe(col); });
  document.fonts.ready.then(prevoirAjustement);

  appliquerLangueSite();
  choisirSurl(etat.surl);
  lire(enLecture);
  dimensionner();
  majUrl();
  reconstruire(true);
  requestAnimationFrame(boucle);
})();
