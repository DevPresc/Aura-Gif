(function () {
  'use strict';
  const A = (window.AuraGif = window.AuraGif || {});

  const DEBUT = '\u0001';
  const FIN = '\u0002';
  const VISE = '\u0003';

  A.alea = function (graine) {
    let a = graine >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  A.melanger = function (liste, alea) {
    for (let i = liste.length - 1; i > 0; i--) {
      const j = Math.floor(alea() * (i + 1));
      [liste[i], liste[j]] = [liste[j], liste[i]];
    }
    return liste;
  };

  const VOYELLE = /^[aeiouàâäéèêëîïôöùûüœæ]/i;

  function espacesFr(s) {
    return s
      .replace(/« /g, '« ')
      .replace(/ »/g, ' »')
      .replace(/ ([:;!?])/g, ' $1');
  }

  function remplir(modele, mot, langue) {
    let s = langue === 'fr' ? espacesFr(modele) : modele;
    const voyelle = VOYELLE.test(mot);
    s = s.replace(/\{de\}/g, voyelle ? 'd’' : 'de ').replace(/\{que\}/g, voyelle ? 'qu’' : 'que ');
    return s.replace(/\{w\}/g, function (_m, pos, chaine) {
      const avant = chaine.slice(0, pos).replace(/[\s «“"„‘'¿¡「『（(]+$/, '');
      const debutPhrase = avant === '' || /[.!?…。！？]$/.test(avant);
      let m = mot;
      if (debutPhrase && m === m.toLowerCase() && m !== m.toUpperCase()) {
        m = m.charAt(0).toUpperCase() + m.slice(1);
      }
      return DEBUT + m + FIN;
    });
  }

  A.articlesIntegres = function (langue, mot, graine, nombre) {
    const reserve = (A.ARTICLES[langue] || A.ARTICLES.en).slice();
    A.melanger(reserve, A.alea(graine));
    return reserve.slice(0, nombre).map(function (a) {
      return {
        rubrique: remplir(a.rubrique, mot, langue),
        titre: remplir(a.titre, mot, langue),
        chapo: remplir(a.chapo, mot, langue),
        signature: remplir(a.signature, mot, langue),
        corps: a.corps.map(function (p) { return remplir(p, mot, langue); }),
      };
    });
  };

  A.texteBrut = function (articles) {
    return articles
      .map(function (a) { return [a.rubrique, a.titre, a.chapo, a.signature].concat(a.corps).join(' '); })
      .join(' ')
      .replace(/[\u0001\u0002\u0003]/g, '');
  };

  const POLICES_LATINES = [
    { famille: '"Poppins", "Segoe UI", Arial, sans-serif', titre: 700, corps: 400, justifie: false, echelle: 0.9 },
    { famille: '"Newsreader", Georgia, "Times New Roman", serif', titre: 700, corps: 400, justifie: true, echelle: 1 },
    { famille: '"Oswald", "Arial Narrow", sans-serif', titre: 600, corps: 400, justifie: false, echelle: 1 },
    { famille: '"PT Serif", Georgia, "Times New Roman", serif', titre: 700, corps: 400, justifie: true, echelle: 0.95 },
    { famille: '"Archivo", "Segoe UI", Arial, sans-serif', titre: 700, corps: 400, justifie: false, echelle: 0.95 },
    { famille: '"Merriweather", Georgia, serif', titre: 900, corps: 400, justifie: false, echelle: 0.88 },
    { famille: '"Libre Caslon Text", Georgia, "Times New Roman", serif', titre: 700, corps: 400, justifie: true, echelle: 0.9 },
  ];
  const POLICES_CJK = [
    { famille: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif', titre: 700, corps: 400, justifie: true, echelle: 1 },
    { famille: '"Noto Serif SC", "Songti SC", "STSong", "SimSun", serif', titre: 700, corps: 400, justifie: true, echelle: 1 },
  ];

  function estCjk(langue) {
    const l = A.LANGUES.find(function (x) { return x.id === langue; });
    return !!(l && l.cjk);
  }
  function polices(langue) { return estCjk(langue) ? POLICES_CJK : POLICES_LATINES; }

  const STYLES = {
    rubrique: { taille: 24, poids: 'corps', interligne: 1.3, couleur: 'gris' },
    titre: { taille: 76, poids: 'titre', interligne: 1.1 },
    chapo: { taille: 38, poids: 'corps', italique: true, interligne: 1.3 },
    signature: { taille: 22, poids: 'corps', interligne: 1.3, majuscules: true, couleur: 'gris' },
    corps: { taille: 36, poids: 'corps', interligne: 1.55, justifie: true },
  };

  function police(style, taille, jeu, cjk) {
    const italique = style.italique && !cjk ? 'italic ' : '';
    return italique + jeu[style.poids] + ' ' + taille.toFixed(2) + 'px ' + jeu.famille;
  }

  A.chargerPolices = async function (langue, texte) {
    const echantillon = Array.from(new Set(texte)).join('') || 'a';
    const chargements = [];
    polices(langue).forEach(function (jeu) {
      const fam = jeu.famille.split(',')[0];
      chargements.push(document.fonts.load(jeu.titre + ' 36px ' + fam, echantillon));
      chargements.push(document.fonts.load(jeu.corps + ' 36px ' + fam, echantillon));
      chargements.push(document.fonts.load('italic ' + jeu.corps + ' 36px ' + fam, echantillon));
    });
    const delai = new Promise(function (r) { setTimeout(r, 5000); });
    try {
      await Promise.race([Promise.all(chargements), delai]);
    } catch (e) {
      return;
    }
  };

  const ctxMesure = document.createElement('canvas').getContext('2d');
  const largeurs = new Map();
  function mesurer(pol, texte) {
    const cle = pol + '\n' + texte;
    let l = largeurs.get(cle);
    if (l === undefined) {
      ctxMesure.font = pol;
      l = ctxMesure.measureText(texte).width;
      largeurs.set(cle, l);
    }
    return l;
  }
  A.viderMesures = function () { largeurs.clear(); };

  const CAR_CJK = /[⺀-⿿　-〿぀-ヿ㐀-䶿一-鿿豈-﫿＀-￯]/;
  const PAS_EN_DEBUT = new Set('，。、：；！？」』）》〉”’,.;:!?)]}»…%'.split(''));
  const PAS_EN_FIN = new Set('「『（《〈“‘([{«¿¡'.split(''));

  function atomes(texte) {
    const liste = [];
    let suite = '';
    let espace = false;
    function vider() {
      if (suite) {
        liste.push({ texte: suite, surl: false, cjk: false, espace: espace });
        espace = false;
        suite = '';
      }
    }
    for (let i = 0; i < texte.length; i++) {
      const c = texte[i];
      if (c === DEBUT || c === VISE) {
        vider();
        let fin = texte.indexOf(FIN, i + 1);
        if (fin < 0) fin = texte.length;
        const m = texte.slice(i + 1, fin);
        liste.push({ texte: m, surl: true, vise: c === VISE, cjk: CAR_CJK.test(m), espace: espace });
        espace = false;
        i = fin;
        continue;
      }
      if (c === ' ' || c === '\n' || c === '\t') {
        vider();
        espace = true;
        continue;
      }
      if (CAR_CJK.test(c)) {
        vider();
        liste.push({ texte: c, surl: false, cjk: true, espace: espace });
        espace = false;
        continue;
      }
      suite += c;
    }
    vider();

    for (let i = 0; i < liste.length; i++) {
      const a = liste[i];
      const p = liste[i - 1];
      if (!p) { a.coupe = false; continue; }
      if (PAS_EN_DEBUT.has(a.texte[0]) || PAS_EN_FIN.has(p.texte[p.texte.length - 1])) a.coupe = false;
      else a.coupe = a.espace || a.cjk || p.cjk;
    }
    return liste;
  }

  function ecart(p, a, taille, espaceL) {
    if (a.espace) return espaceL;
    if ((a.surl && !a.cjk && p.cjk) || (p.surl && !p.cjk && a.cjk)) return taille * 0.22;
    if ((a.surl && p.cjk) || (p.surl && a.cjk)) return taille * 0.06;
    return 0;
  }

  function grouper(liste, taille, espaceL) {
    const groupes = [];
    let g = null;
    liste.forEach(function (a, i) {
      const e = i > 0 ? ecart(liste[i - 1], a, taille, espaceL) : 0;
      if (!g || a.coupe) {
        g = { atomes: [], larg: 0, avant: e };
        groupes.push(g);
        a.dec = 0;
      } else {
        a.dec = g.larg + e;
      }
      g.atomes.push(a);
      g.larg = a.dec + a.larg;
    });
    return groupes;
  }

  function couper(groupes, largeur) {
    const rangs = [];
    let rang = { groupes: [], fin: 0 };
    groupes.forEach(function (g) {
      if (rang.groupes.length && rang.fin + g.avant + g.larg > largeur + 0.5) {
        rangs.push(rang);
        rang = { groupes: [], fin: 0 };
      }
      const gx = rang.groupes.length ? rang.fin + g.avant : rang.fin;
      g.atomes.forEach(function (a) { a.x = gx + a.dec; });
      rang.fin = gx + g.larg;
      rang.groupes.push(g);
    });
    if (rang.groupes.length) rangs.push(rang);
    return rangs;
  }

  function justifier(rang, largeur) {
    const n = rang.groupes.length - 1;
    const reste = largeur - rang.fin;
    if (n < 1 || reste <= 0 || reste > largeur * 0.28) return;
    rang.groupes.forEach(function (g, i) {
      const d = (reste * i) / n;
      g.atomes.forEach(function (a) { a.x += d; });
    });
  }

  function majusculesHorsMot(texte) {
    return texte.replace(/([^\u0001]*)(\u0001[^\u0002]*\u0002)?/g, function (_m, simple, mot) {
      return simple.toUpperCase() + (mot || '');
    });
  }

  const LARGEUR_PAGE = 1000;

  A.composerPage = function (articles, langue, graine, opts) {
    const enGras = !opts || opts.gras !== false;
    const cjk = estCjk(langue);
    const jeux = polices(langue);
    const decalage = Math.floor(A.alea((graine || 1) + 7)() * jeux.length);
    const cartes = [];
    const cibles = [];

    articles.forEach(function (art, ai) {
      const jeu = jeux[(ai + decalage) % jeux.length];
      const lignes = [];

      function bloc(texte, nomStyle, haut, opt) {
        opt = opt || {};
        const st = STYLES[nomStyle];
        const taille = (opt.taille || st.taille) * (nomStyle === 'corps' ? jeu.echelle : 1);
        const interligne = st.interligne * (cjk ? 1.08 : 1);
        const pol = police(st, taille, jeu, cjk);
        const gras = enGras ? police({ poids: 'titre', italique: st.italique }, taille, jeu, cjk) : pol;
        const src = st.majuscules && !cjk ? majusculesHorsMot(texte) : texte;
        const liste = atomes(src);
        const espaceL = mesurer(pol, ' ');
        liste.forEach(function (a) { a.larg = mesurer(a.surl ? gras : pol, a.texte); });
        const rangs = couper(grouper(liste, taille, espaceL), LARGEUR_PAGE);

        rangs.forEach(function (rang, ri) {
          if (st.justifie && jeu.justifie && ri < rangs.length - 1) justifier(rang, LARGEUR_PAGE);
          const base = haut + taille * interligne * ri + taille * (interligne * 0.5 + 0.32);
          const elements = [];
          const premiere = cibles.length;
          rang.groupes.forEach(function (g) {
            g.atomes.forEach(function (a) {
              const el = { texte: a.texte, x: a.x, larg: a.larg, surl: a.surl, cid: -1 };
              if (a.surl) {
                el.cid = cibles.length;
                cibles.push({
                  cid: el.cid,
                  carte: ai,
                  x: a.x + a.larg / 2,
                  y: base - taille * (cjk ? 0.38 : 0.34),
                  larg: a.larg,
                  taille: taille,
                  vise: !!a.vise,
                  genre: nomStyle,
                });
              }
              elements.push(el);
            });
          });
          if (elements.length) {
            const gauche = elements[0].x;
            const droite = elements[elements.length - 1].x + elements[elements.length - 1].larg;
            for (let k = premiere; k < cibles.length; k++) {
              const c = cibles[k];
              c.marge = Math.min(c.x - c.larg / 2 - gauche, droite - (c.x + c.larg / 2)) / taille;
            }
          }
          lignes.push({ y: base, taille: taille, police: pol, gras: gras, couleur: st.couleur || 'encre', elements: elements });
        });
        return haut + taille * interligne * rangs.length;
      }

      function tailleTitre(texte) {
        const m = /[\u0001\u0003]([^\u0002]*)\u0002/.exec(texte);
        if (!m) return STYLES.titre.taille;
        const l = mesurer(police(STYLES.titre, STYLES.titre.taille, jeu, cjk), m[1]);
        const max = LARGEUR_PAGE * 0.92;
        return l > max ? STYLES.titre.taille * (max / l) : STYLES.titre.taille;
      }

      let y = 0;
      if (art.rubrique) y = bloc(art.rubrique, 'rubrique', y) + 22;
      y = bloc(art.titre, 'titre', y, { taille: tailleTitre(art.titre) }) + 34;
      if (art.chapo) y = bloc(art.chapo, 'chapo', y) + 24;
      if (art.signature) y = bloc(art.signature, 'signature', y) + 30;
      art.corps.forEach(function (p) { y = bloc(p, 'corps', y) + 26; });
      cartes.push({ lignes: lignes, haut: y });
    });

    return { cartes: cartes, cibles: cibles };
  };
})();
