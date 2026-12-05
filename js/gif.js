(function () {
  'use strict';
  const A = (window.AuraGif = window.AuraGif || {});

  A.creerPalette = function (couleurs) {
    const P = A.hexVersRvb(couleurs.papier);
    const E = A.hexVersRvb(couleurs.encre);
    const S = A.hexVersRvb(couleurs.surl);
    const K = A.hexVersRvb(couleurs.encreSurl);
    const liste = [];
    const vues = new Set();

    function ajouter(c) {
      const r = Math.round(c[0]);
      const v = Math.round(c[1]);
      const b = Math.round(c[2]);
      const cle = (r << 16) | (v << 8) | b;
      if (vues.has(cle) || liste.length >= 256) return;
      vues.add(cle);
      liste.push([r, v, b]);
    }
    function melange(a, b, t) {
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    }
    function degrade(a, b, n) {
      for (let i = 0; i < n; i++) ajouter(melange(a, b, i / (n - 1)));
    }

    degrade(P, E, 96);
    degrade(P, S, 40);
    degrade(S, E, 40);
    degrade(S, K, 32);
    const n = 8;
    for (let a = 1; a < n; a++) {
      for (let b = 1; a + b < n; b++) {
        const c = n - a - b;
        ajouter([
          (P[0] * a + E[0] * b + S[0] * c) / n,
          (P[1] * a + E[1] * b + S[1] * c) / n,
          (P[2] * a + E[2] * b + S[2] * c) / n,
        ]);
      }
    }

    const table = new Uint8Array(256 * 3);
    liste.forEach(function (c, i) {
      table[i * 3] = c[0];
      table[i * 3 + 1] = c[1];
      table[i * 3 + 2] = c[2];
    });
    return { table: table, nb: liste.length };
  };

  class Octets {
    constructor() {
      this.morceaux = [];
      this.tampon = new Uint8Array(1 << 16);
      this.pos = 0;
    }
    vider() {
      if (this.pos) this.morceaux.push(this.tampon.slice(0, this.pos));
      this.pos = 0;
    }
    octet(b) {
      if (this.pos >= this.tampon.length) this.vider();
      this.tampon[this.pos++] = b;
    }
    u16(v) {
      this.octet(v & 255);
      this.octet((v >> 8) & 255);
    }
    texte(s) {
      for (let i = 0; i < s.length; i++) this.octet(s.charCodeAt(i));
    }
    octets(tab) {
      if (tab.length > this.tampon.length - this.pos) this.vider();
      if (tab.length > this.tampon.length) {
        this.morceaux.push(tab.slice());
        return;
      }
      this.tampon.set(tab, this.pos);
      this.pos += tab.length;
    }
    fichier(type) {
      this.vider();
      return new Blob(this.morceaux, { type: type });
    }
  }

  class EncodeurGif {
    constructor(largeur, hauteur, palette) {
      this.l = largeur;
      this.h = hauteur;
      this.pal = palette.table;
      this.nb = palette.nb;
      this.cache = new Int16Array(1 << 18).fill(-1);
      this.indices = new Uint8Array(largeur * hauteur);
      this.marque = new Int32Array(1 << 20);
      this.codes = new Int16Array(1 << 20);
      this.gen = 0;
      this.tamponLzw = new Uint8Array(largeur * hauteur * 2 + 64);
      this.sortie = new Octets();
      this.entete();
    }

    entete() {
      const o = this.sortie;
      o.texte('GIF89a');
      o.u16(this.l);
      o.u16(this.h);
      o.octet(0xf7);
      o.octet(0);
      o.octet(0);
      o.octets(this.pal);
      o.octet(0x21);
      o.octet(0xff);
      o.octet(11);
      o.texte('NETSCAPE2.0');
      o.octet(3);
      o.octet(1);
      o.u16(0);
      o.octet(0);
    }

    plusProche(r, v, b) {
      const pal = this.pal;
      let meilleur = 0;
      let meilleurD = Infinity;
      for (let i = 0; i < this.nb; i++) {
        const dr = pal[i * 3] - r;
        const dv = pal[i * 3 + 1] - v;
        const db = pal[i * 3 + 2] - b;
        const d = dr * dr * 3 + dv * dv * 4 + db * db * 2;
        if (d < meilleurD) {
          meilleurD = d;
          meilleur = i;
        }
      }
      return meilleur;
    }

    quantifier(rvba) {
      const sortie = this.indices;
      const cache = this.cache;
      for (let i = 0, j = 0; j < sortie.length; i += 4, j++) {
        const r = rvba[i];
        const v = rvba[i + 1];
        const b = rvba[i + 2];
        const cle = ((r >> 2) << 12) | ((v >> 2) << 6) | (b >> 2);
        let idx = cache[cle];
        if (idx < 0) {
          idx = this.plusProche(r, v, b);
          cache[cle] = idx;
        }
        sortie[j] = idx;
      }
    }

    lzw(indices) {
      const MIN = 8;
      const RAZ = 1 << MIN;
      const FIN = RAZ + 1;
      const sortie = this.tamponLzw;
      const marque = this.marque;
      const codes = this.codes;
      let taille = MIN + 1;
      let suivant = FIN + 1;
      let gen = ++this.gen;
      let p = 0;
      let acc = 0;
      let bits = 0;

      function emettre(code) {
        acc |= code << bits;
        bits += taille;
        while (bits >= 8) {
          sortie[p++] = acc & 255;
          acc >>>= 8;
          bits -= 8;
        }
      }

      emettre(RAZ);
      let prefixe = indices[0];
      for (let i = 1; i < indices.length; i++) {
        const k = indices[i];
        const cle = (prefixe << 8) | k;
        if (marque[cle] === gen) {
          prefixe = codes[cle];
          continue;
        }
        emettre(prefixe);
        if (suivant < 4096) {
          if (suivant >= 1 << taille && taille < 12) taille++;
          codes[cle] = suivant++;
          marque[cle] = gen;
        } else {
          emettre(RAZ);
          gen = ++this.gen;
          taille = MIN + 1;
          suivant = FIN + 1;
        }
        prefixe = k;
      }
      emettre(prefixe);
      if (suivant >= 1 << taille && taille < 12) taille++;
      emettre(FIN);
      if (bits > 0) sortie[p++] = acc & 255;
      return sortie.subarray(0, p);
    }

    ajouterImage(rvba, delaiCs) {
      const o = this.sortie;
      this.quantifier(rvba);

      o.octet(0x21);
      o.octet(0xf9);
      o.octet(4);
      o.octet(0x04);
      o.u16(delaiCs);
      o.octet(0);
      o.octet(0);

      o.octet(0x2c);
      o.u16(0);
      o.u16(0);
      o.u16(this.l);
      o.u16(this.h);
      o.octet(0);

      o.octet(8);
      const donnees = this.lzw(this.indices);
      for (let dec = 0; dec < donnees.length; dec += 255) {
        const n = Math.min(255, donnees.length - dec);
        o.octet(n);
        o.octets(donnees.subarray(dec, dec + n));
      }
      o.octet(0);
    }

    terminer() {
      this.sortie.octet(0x3b);
      return this.sortie.fichier('image/gif');
    }
  }

  A.EncodeurGif = EncodeurGif;
})();
