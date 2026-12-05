(function () {
  'use strict';
  const A = (window.AuraGif = window.AuraGif || {});

  A.RYTHMES = {
    frenetique: { tenue: 1, cs: 7, balayage: 0.25, plans: 12 },
    rapide: { tenue: 2, cs: 6, balayage: 0.2, plans: 12 },
  };
  const MIN_IMAGES = 24;
  const TAILLE_MOT = 0.125;
  const MOT_MAX = 0.78;

  A.hexVersRvb = function (hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  A.melangeHex = function (a, b, t) {
    const x = A.hexVersRvb(a);
    const y = A.hexVersRvb(b);
    return '#' + x.map(function (v, i) {
      return Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0');
    }).join('');
  };

  const MARGE_OK = 3;
  const MIN_PLANS = 6;
  function note(c) {
    return Math.min(c.marge || 0, 4) + (c.vise ? 0.4 : 0);
  }

  function choisirPlans(page, max) {
    const parCarte = page.cartes.map(function () { return { corps: null, titre: null }; });
    page.cibles.forEach(function (c) {
      const p = parCarte[c.carte];
      if (c.genre === 'titre') {
        if ((c.marge || 0) >= MARGE_OK && (!p.titre || note(c) > note(p.titre))) p.titre = c;
      } else if (!p.corps || note(c) > note(p.corps)) {
        p.corps = c;
      }
    });
    const bons = [];
    const mauvais = [];
    parCarte.forEach(function (p) {
      if (p.corps) ((p.corps.marge || 0) >= MARGE_OK ? bons : mauvais).push(p.corps);
    });
    const pris = new Set(bons.map(function (c) { return c.cid; }));
    const autres = page.cibles.filter(function (c) {
      return c.genre !== 'titre' && !pris.has(c.cid) && (c.marge || 0) >= MARGE_OK;
    });
    mauvais.sort(function (a, b) { return note(b) - note(a); });
    let corps = bons.concat(autres);
    if (corps.length < MIN_PLANS) corps = corps.concat(mauvais);
    const titres = parCarte.map(function (p) { return p.titre; }).filter(Boolean);
    const plans = [];
    const nt = Math.min(titres.length, Math.ceil(max / 4));
    corps.slice(0, max - nt).forEach(function (c, i) {
      plans.push(c);
      if (i % 3 === 1 && titres.length) plans.push(titres.shift());
    });
    return plans.slice(0, max);
  }

  A.creerAnimation = function (page, rythme, graine) {
    const R = rythme;
    const alea = A.alea(((graine || 1) ^ 0x5bd1e995) >>> 0);
    const dureeImage = R.cs;
    const ips = 100 / dureeImage;

    const plans = choisirPlans(page, R.plans).map(function (c) {
      return {
        c: c,
        jx: (alea() - 0.5) * 0.03,
        jy: (alea() - 0.5) * 0.02,
        rot: (alea() - 0.5) * 0.028,
        zoom: 0.94 + alea() * 0.12,
        nettete: 0.8 + alea() * 0.5,
        dx: (alea() - 0.5) * 0.008,
        dy: (alea() - 0.5) * 0.004,
      };
    });

    let ordre = [];
    function planSuivant(prec) {
      if (!ordre.length) {
        ordre = A.melanger(plans.map(function (_p, i) { return i; }), alea);
        if (ordre.length > 1 && ordre[ordre.length - 1] === prec) ordre.unshift(ordre.pop());
      }
      return ordre.pop();
    }

    const tenue = Math.max(1, R.tenue);
    const passe = Math.max(1, tenue * plans.length);
    const n = passe * Math.ceil(MIN_IMAGES / passe);
    const images = [];
    let prec = -1;
    while (images.length < n && plans.length) {
      const p = planSuivant(prec);
      const balaye = prec >= 0 && plans.length > 1 && alea() < R.balayage;
      const angle = alea() < 0.6 ? (alea() < 0.5 ? 0 : Math.PI) : (alea() < 0.5 ? 1 : -1) * Math.PI / 2;
      for (let k = 0; k < tenue; k++) {
        images.push({
          plan: p,
          k: k,
          balayage: balaye && k === 0 ? { de: prec, angle: angle + (alea() - 0.5) * 0.4 } : null,
        });
      }
      prec = p;
    }
    if (images.length > tenue && images[0].plan === images[n - 1].plan && plans.length > 2) {
      const avant = images[n - tenue - 1].plan;
      let autre = 0;
      while (autre === images[0].plan || autre === avant) autre++;
      for (let i = n - tenue; i < n; i++) images[i].plan = autre;
    }

    const duree = n / ips;

    function indice(temps) {
      const tt = ((temps % duree) + duree) % duree;
      return Math.min(n - 1, Math.floor(tt * ips + 1e-6));
    }

    return {
      ips: ips,
      dureeImage: dureeImage,
      nbImages: n,
      duree: duree,
      plans: plans,
      images: images,
      indice: indice,
      poser: function (temps) {
        let i = indice(temps);
        for (let j = 0; j < n && images[i] && images[i].balayage; j++) i = (i + 1) % n;
        return (i + 0.5) / ips;
      },
    };
  };

  const ESPACE_CARTES = 50;

  function dessinerCarte(x, carte, dy, cid, couleurs) {
    const boite = couleurs.style !== 'gras';
    for (let i = 0; i < carte.lignes.length; i++) {
      const ln = carte.lignes[i];
      const s = ln.taille;
      const y = ln.y + dy;
      if (boite && cid >= 0) {
        for (let j = 0; j < ln.elements.length; j++) {
          const el = ln.elements[j];
          if (el.cid !== cid) continue;
          const m = s * 0.12;
          x.fillStyle = couleurs.surl;
          x.fillRect(el.x - m, y - s * 0.84, el.larg + m * 2, s * 1.1);
        }
      }
      const encre = ln.couleur === 'gris' ? couleurs.gris : couleurs.encre;
      for (let j = 0; j < ln.elements.length; j++) {
        const el = ln.elements[j];
        x.font = el.surl ? ln.gras : ln.police;
        x.fillStyle = boite && el.cid === cid && cid >= 0 ? couleurs.encreSurl : encre;
        x.fillText(el.texte, el.x, y);
      }
    }
  }

  function dessinerPlan(x, page, plan, k, L, PL, PH, couleurs) {
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = couleurs.papier;
    x.fillRect(0, 0, PL, PH);
    if (!plan) return;

    const c = plan.c;
    const cartes = page.cartes;
    const N = cartes.length;
    const carte = cartes[c.carte];
    const echelle = Math.min((L * TAILLE_MOT) / c.taille, (L * MOT_MAX) / c.larg) * plan.zoom * (1 + 0.012 * k);
    x.setTransform(1, 0, 0, 1, PL / 2 + (plan.jx + plan.dx * k) * L, PH / 2 + (plan.jy + plan.dy * k) * L);
    x.rotate(plan.rot);
    x.scale(echelle, echelle);
    x.translate(-c.x, -c.y);
    x.textBaseline = 'alphabetic';
    x.textAlign = 'left';

    dessinerCarte(x, carte, 0, c.cid, couleurs);

    const demi = Math.hypot(PL, PH) / 2 / echelle;
    let y = 0;
    let j = c.carte;
    for (let n = 0; n < N * 4 && y > c.y - demi; n++) {
      j = (j - 1 + N) % N;
      y -= cartes[j].haut + ESPACE_CARTES;
      dessinerCarte(x, cartes[j], y, -1, couleurs);
    }
    y = carte.haut + ESPACE_CARTES;
    j = c.carte;
    for (let n = 0; n < N * 4 && y < c.y + demi; n++) {
      j = (j + 1) % N;
      dessinerCarte(x, cartes[j], y, -1, couleurs);
      y += cartes[j].haut + ESPACE_CARTES;
    }
    x.setTransform(1, 0, 0, 1, 0, 0);
  }

  function masqueEllipse(x, L, H, rx, ry, plein) {
    x.save();
    x.globalCompositeOperation = 'destination-in';
    x.globalAlpha = 1;
    x.translate(L / 2, H / 2);
    x.scale(rx, ry);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(plein, 'rgba(0,0,0,1)');
    const pas = 6;
    for (let i = 1; i <= pas; i++) {
      const u = i / pas;
      const alpha = 1 - u * u * (3 - 2 * u);
      g.addColorStop(plein + (1 - plein) * u, 'rgba(0,0,0,' + alpha.toFixed(3) + ')');
    }
    x.fillStyle = g;
    const R = Math.max(L / rx, H / ry) * 2 + 2;
    x.fillRect(-R, -R, R * 2, R * 2);
    x.restore();
  }

  function filtreDispo() {
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 9;
      const x = c.getContext('2d');
      if (!('filter' in x)) return false;
      x.filter = 'blur(2px)';
      x.fillStyle = '#000';
      x.fillRect(4, 4, 1, 1);
      return x.getImageData(1, 4, 1, 1).data[3] > 0;
    } catch (e) {
      return false;
    }
  }

  class Rendu {
    constructor() {
      this.surfaces = {};
      this.filtreOk = filtreDispo();
    }

    surface(nom, l, h) {
      let s = this.surfaces[nom];
      if (!s) {
        const c = document.createElement('canvas');
        s = this.surfaces[nom] = { c: c, x: c.getContext('2d') };
      }
      if (s.c.width !== l || s.c.height !== h) {
        s.c.width = l;
        s.c.height = h;
      }
      return s;
    }

    flouter(dst, src, dl, dh, rayon, nom) {
      const x = dst.x;
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
      x.clearRect(0, 0, dst.c.width, dst.c.height);
      x.imageSmoothingEnabled = true;
      x.imageSmoothingQuality = 'high';
      if (this.filtreOk) {
        x.filter = 'blur(' + rayon.toFixed(2) + 'px)';
        x.drawImage(src, 0, 0, dl, dh);
        x.filter = 'none';
        return;
      }
      const f = Math.max(2, rayon / 1.6);
      const pl = Math.max(1, Math.round(dl / f));
      const ph = Math.max(1, Math.round(dh / f));
      const mini = this.surface(nom + '-mini', pl, ph);
      mini.x.imageSmoothingEnabled = true;
      mini.x.imageSmoothingQuality = 'high';
      mini.x.clearRect(0, 0, pl, ph);
      mini.x.drawImage(src, 0, 0, pl, ph);
      x.drawImage(mini.c, 0, 0, dl, dh);
    }

    dessiner(sortie, L, H, page, anim, t, couleurs) {
      const marge = Math.ceil(L * 0.2);
      const PL = L + marge * 2;
      const PH = H + marge * 2;
      const im = anim.images[anim.indice(t)] || null;
      const plan = im ? anim.plans[im.plan] : null;

      const scene = this.surface('scene', PL, PH);
      dessinerPlan(scene.x, page, plan, im ? im.k : 0, L, PL, PH, couleurs);
      let src = scene.c;
      let nettete = 1;

      if (im && im.balayage) {
        const fantome = this.surface('fantome', PL, PH);
        dessinerPlan(fantome.x, page, anim.plans[im.balayage.de], 2, L, PL, PH, couleurs);
        const s = scene.x;
        s.globalAlpha = 0.45;
        s.drawImage(fantome.c, 0, 0);
        s.globalAlpha = 1;

        const lg = L * 0.045;
        const dx = Math.cos(im.balayage.angle) * lg;
        const dy = Math.sin(im.balayage.angle) * lg;
        const mo = this.surface('mouvement', PL, PH);
        const m = mo.x;
        const n = 8;
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.globalCompositeOperation = 'source-over';
        m.globalAlpha = 1;
        m.fillStyle = couleurs.papier;
        m.fillRect(0, 0, PL, PH);
        for (let i = 0; i < n; i++) {
          const f = i / (n - 1) - 0.5;
          m.globalAlpha = 1 / (i + 1);
          m.drawImage(scene.c, dx * f, dy * f);
        }
        m.globalAlpha = 1;
        src = mo.c;
        nettete = 0.55;
      }

      const pdc = plan ? plan.nettete : 1;
      const ll = Math.ceil(PL / 2);
      const lh = Math.ceil(PH / 2);
      const loin = this.surface('loin', ll, lh);
      this.flouter(loin, src, ll, lh, (L * 0.02) / 2, 'loin');
      const milieu = this.surface('milieu', PL, PH);
      this.flouter(milieu, src, PL, PH, L * 0.006, 'milieu');

      sortie.save();
      sortie.setTransform(1, 0, 0, 1, 0, 0);
      sortie.globalAlpha = 1;
      sortie.globalCompositeOperation = 'source-over';
      sortie.imageSmoothingEnabled = true;
      sortie.imageSmoothingQuality = 'high';
      sortie.fillStyle = couleurs.papier;
      sortie.fillRect(0, 0, L, H);
      sortie.drawImage(loin.c, 0, 0, ll, lh, -marge, -marge, ll * 2, lh * 2);

      const masque = this.surface('masque', L, H);
      const mx = masque.x;
      mx.setTransform(1, 0, 0, 1, 0, 0);
      mx.globalAlpha = 1;
      mx.globalCompositeOperation = 'copy';
      mx.drawImage(milieu.c, -marge, -marge);
      masqueEllipse(mx, L, H, L * 1.1, L * 0.3 * pdc, 0.3);
      sortie.drawImage(masque.c, 0, 0);

      mx.globalCompositeOperation = 'copy';
      mx.drawImage(src, -marge, -marge);
      masqueEllipse(mx, L, H, L * 0.85, L * 0.11 * pdc, 0.55);
      sortie.globalAlpha = nettete;
      sortie.drawImage(masque.c, 0, 0);
      sortie.globalAlpha = 1;

      const R = Math.hypot(L, H) / 2;
      const g = sortie.createRadialGradient(L / 2, H / 2, R * 0.45, L / 2, H / 2, R);
      const encre = A.hexVersRvb(couleurs.encre).join(',');
      g.addColorStop(0, 'rgba(' + encre + ',0)');
      g.addColorStop(1, 'rgba(' + encre + ',' + (couleurs.vignette || 0.16) + ')');
      sortie.fillStyle = g;
      sortie.fillRect(0, 0, L, H);
      sortie.restore();

      if (couleurs.effet === 'telephone') this.telephone(sortie, L, H, anim.indice(t));
    }

    telephone(sortie, L, H, image) {
      const src = sortie.getImageData(0, 0, L, H).data;
      const imgDst = this.tampon && this.tampon.width === L && this.tampon.height === H
        ? this.tampon
        : (this.tampon = sortie.createImageData(L, H));
      const dst = imgDst.data;
      const carte = this.deformation(L, H);
      const alea = A.alea(image * 7919 + 1);
      const graine = (alea() * 4294967296) >>> 0;
      const grain = 10;
      const scintille = 1 + (alea() - 0.5) * 0.05;
      const phase = alea() * Math.PI * 2 + image * 1.7;
      const fy = 2.1;
      const fx = 0.23;

      for (let y = 0, p = 0; y < H; y++) {
        for (let x = 0; x < L; x++, p++) {
          let sx = carte.sx[p];
          let sy = carte.sy[p];
          if (sx < 0) sx = 0; else if (sx > L - 1.001) sx = L - 1.001;
          if (sy < 0) sy = 0; else if (sy > H - 1.001) sy = H - 1.001;
          const x0 = sx | 0;
          const y0 = sy | 0;
          const ax = sx - x0;
          const ay = sy - y0;
          const i00 = (y0 * L + x0) * 4;
          const i10 = i00 + 4;
          const i01 = i00 + L * 4;
          const i11 = i01 + 4;
          const p00 = (1 - ax) * (1 - ay);
          const p10 = ax * (1 - ay);
          const p01 = (1 - ax) * ay;
          const p11 = ax * ay;

          const ombre = carte.ombre[p] * scintille *
            (1 - 0.08 * (0.5 + 0.5 * Math.sin(sy * fy + sx * fx + phase)));
          let h = (p * 374761393 + graine) | 0;
          h = Math.imul(h ^ (h >>> 13), 1274126177);
          const bruit = (((h ^ (h >>> 16)) & 255) / 255 - 0.5) * grain;

          const o = p * 4;
          for (let c = 0; c < 3; c++) {
            const v = src[i00 + c] * p00 + src[i10 + c] * p10 + src[i01 + c] * p01 + src[i11 + c] * p11;
            dst[o + c] = v * ombre + bruit;
          }
          dst[o + 3] = 255;
        }
      }
      sortie.putImageData(imgDst, 0, 0);
    }

    deformation(L, H) {
      const cle = L + 'x' + H;
      if (this.cleDeformation === cle) return this.carteDeformation;
      const N = L * H;
      const m = { sx: new Float32Array(N), sy: new Float32Array(N), ombre: new Float32Array(N) };
      const cx = (L - 1) / 2;
      const cy = (H - 1) / 2;
      const R = Math.hypot(cx, cy);
      const k = 0.34;
      for (let y = 0, p = 0; y < H; y++) {
        for (let x = 0; x < L; x++, p++) {
          const nx = (x - cx) / R;
          const ny = (y - cy) / R;
          const r2 = nx * nx + ny * ny;
          const f = (1 + k * r2) / (1 + k);
          const pente = 1 + 0.05 * ny;
          m.sx[p] = cx + nx * R * f * pente;
          m.sy[p] = cy + ny * R * f;
          m.ombre[p] = 1 - 0.42 * Math.pow(r2, 1.5);
        }
      }
      this.cleDeformation = cle;
      this.carteDeformation = m;
      return m;
    }
  }

  A.Rendu = Rendu;
})();
