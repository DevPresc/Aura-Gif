(function () {
  'use strict';
  const A = (window.AuraGif = window.AuraGif || {});

  const SURL = '\u0001';
  const VISE = '\u0003';
  const FIN = '\u0002';
  const CJK = /[㐀-鿿豈-﫿]/;
  const cache = new Map();
  const ACCUEIL = { en: 'Home', fr: 'Accueil', es: 'Inicio', it: 'Home', zh: '首页' };

  function echapper(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  }

  function motifMot(mot) {
    const coeur = echapper(mot);
    if (CJK.test(mot)) return new RegExp(coeur, 'gu');
    return new RegExp('(?<![\\p{L}\\p{N}])' + coeur + '(?![\\p{L}\\p{N}])', 'giu');
  }

  async function api(langue, params, signal) {
    const p = new URLSearchParams(
      Object.assign({ action: 'query', format: 'json', formatversion: '2', origin: '*' }, params)
    );
    if (langue === 'zh') p.set('variant', 'zh-cn');
    const r = await fetch('https://' + langue + '.wikipedia.org/w/api.php?' + p.toString(), { signal: signal });
    if (!r.ok) throw new Error('Wikipedia HTTP ' + r.status);
    return r.json();
  }

  function estHomonymie(texte) {
    const t = texte.trim();
    return t.length < 300 && /[:：]$/.test(t);
  }

  async function chercherPages(mot, langue, signal) {
    const rep = await api(
      langue,
      {
        generator: 'search',
        gsrsearch: mot,
        gsrlimit: '30',
        gsrnamespace: '0',
        prop: 'extracts|info',
        inprop: 'url',
        exintro: '1',
        explaintext: '1',
        exlimit: '20',
      },
      signal
    );
    const mm = mot.toLowerCase();
    const pages = ((rep.query && rep.query.pages) || [])
      .filter(function (p) {
        return p.extract && !estHomonymie(p.extract) &&
          !/\((disambiguation|homonymie|desambiguación|disambigua)\)|消歧义/i.test(p.title);
      })
      .map(function (p) {
        const t = p.title.toLowerCase();
        const note = t === mm || t.indexOf(mm + ' (') === 0 ? 3 : t.indexOf(mm) >= 0 ? 1 : 0;
        return { titre: p.title, url: p.fullurl, texte: p.extract, note: note, rang: p.index };
      })
      .sort(function (a, b) { return b.note - a.note || a.rang - b.rang; });

    const tete = pages.slice(0, 8);
    const complets = await Promise.all(
      tete.map(function (p) {
        return api(langue, { prop: 'extracts', explaintext: '1', exlimit: '1', titles: p.titre }, signal)
          .then(function (j) { return (j.query.pages[0] || {}).extract || ''; })
          .catch(function () { return ''; });
      })
    );
    tete.forEach(function (p, i) { if (complets[i]) p.texte = complets[i]; });
    return pages;
  }

  function nettoyer(par) {
    return par
      .replace(/\s*[（(][^()（）]*[)）]/g, function (m) {
        const dedans = m.replace(/^\s*[（(]|[)）]$/g, '').trim();
        return !dedans || /[\/ˈ;；]|\d{3}/.test(m) || m.length > 45 ? '' : m;
      })
      .replace(/\s+/g, ' ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .trim();
  }

  const decoupeurs = {};
  function phrases(par, langue) {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      const d = decoupeurs[langue] || (decoupeurs[langue] = new Intl.Segmenter(langue, { granularity: 'sentence' }));
      return Array.from(d.segment(par), function (s) { return s.segment.trim(); }).filter(Boolean);
    }
    return par.match(/[^.!?。！？]+[.!?。！？]+["”’»」]*/g) || [par];
  }

  function bonnePhrase(s, cjk) {
    const n = s.length;
    if (cjk ? n < 10 || n > 90 : n < 45 || n > 230) return false;
    if (/[{}\\=|<>^_]|displaystyle|https?:/.test(s)) return false;
    return /[.!?。！？»”"」)]$/.test(s);
  }

  A.chercherExtraits = async function (mot, langue, signal) {
    const cle = langue + '\n' + mot.toLowerCase();
    if (cache.has(cle)) return cache.get(cle);

    const cjk = langue === 'zh';
    const re = motifMot(mot);
    const pages = await chercherPages(mot, langue, signal);
    const parPage = pages.map(function (p) {
      const trouves = [];
      p.texte.split(/\n+/).forEach(function (brut) {
        if (/^=+.*=+$/.test(brut.trim())) return;
        const par = nettoyer(brut);
        if (par.length < (cjk ? 15 : 60)) return;
        const ph = phrases(par, langue);
        ph.forEach(function (s, i) {
          re.lastIndex = 0;
          if (!re.test(s) || !bonnePhrase(s, cjk)) return;
          const joint = cjk ? '' : ' ';
          const garder = function (x) { return bonnePhrase(x, cjk); };
          const avant = ph.slice(Math.max(0, i - 2), i).filter(garder).join(joint);
          const apres = ph.slice(i + 1, i + 4).filter(garder).join(joint);
          trouves.push({ titre: p.titre, url: p.url, avant: avant, s: s, apres: apres, note: p.note });
        });
      });
      return trouves.slice(0, p.note >= 3 ? 4 : p.note ? 3 : 2);
    });

    const sortie = [];
    const vus = new Set();
    for (let tour = 0; tour < 4; tour++) {
      parPage.forEach(function (liste) {
        const c = liste[tour];
        if (c && !vus.has(c.s)) {
          vus.add(c.s);
          sortie.push(c);
        }
      });
    }
    cache.set(cle, sortie);
    return sortie;
  };

  function marquer(texte, re, viserPremier) {
    let premier = viserPremier;
    re.lastIndex = 0;
    return texte.replace(re, function (m) {
      const debut = premier ? VISE : SURL;
      premier = false;
      return debut + m + FIN;
    });
  }

  A.extraitsVersArticles = function (extraits, mot, langue, graine, nombre) {
    const re = motifMot(mot);
    const joint = langue === 'zh' ? '' : ' ';
    const alea = A.alea(graine);
    const groupes = new Map();
    A.melanger(extraits.slice(), alea).forEach(function (c) {
      if (!groupes.has(c.titre)) groupes.set(c.titre, []);
      groupes.get(c.titre).push(c);
    });
    const tries = Array.from(groupes.values()).sort(function (a, b) { return (b[0].note || 0) - (a[0].note || 0); });
    const reserve = [];
    for (let tour = 0; reserve.length < nombre && tour < 4; tour++) {
      tries.forEach(function (g) { if (g[tour] && reserve.length < nombre) reserve.push(g[tour]); });
    }
    return A.melanger(reserve, alea).map(function (c) {
      const corps = [marquer(c.avant, re, false), marquer(c.s, re, true), marquer(c.apres, re, false)]
        .filter(Boolean)
        .join(joint);
      return {
        rubrique: (ACCUEIL[langue] || 'Home') + ' / ' + c.titre.replace(/\s*\(.*\)$/, ''),
        titre: marquer(c.titre, re, false),
        chapo: '',
        signature: '',
        corps: [corps],
        url: c.url,
        source: c.titre,
      };
    });
  };
})();
