
/* ======================================================================
 * Noyau : hachage + modèle d'identicon fidèle à identicon.js 2.3.3
 * (https://github.com/stewartlord/identicon.js, licence BSD, Stewart Lord)
 * ==================================================================== */
var IdenticonCore = (function () {
  'use strict';

  function utf8(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
    return Uint8Array.from(Buffer.from(str, 'utf8'));
  }
  function hex(words, littleEndian) {
    var s = '';
    for (var i = 0; i < words.length; i++) {
      for (var b = 0; b < 4; b++) {
        var shift = littleEndian ? b * 8 : (3 - b) * 8;
        var v = (words[i] >>> shift) & 0xff;
        s += (v < 16 ? '0' : '') + v.toString(16);
      }
    }
    return s;
  }
  function pad(bytes, littleEndian) {
    var len = bytes.length, total = ((len + 8) >> 6) * 64 + 64;
    var m = new Uint8Array(total);
    m.set(bytes); m[len] = 0x80;
    var bitsLo = (len * 8) >>> 0, bitsHi = Math.floor(len / 0x20000000);
    var dv = new DataView(m.buffer);
    if (littleEndian) { dv.setUint32(total - 8, bitsLo, true); dv.setUint32(total - 4, bitsHi, true); }
    else { dv.setUint32(total - 8, bitsHi, false); dv.setUint32(total - 4, bitsLo, false); }
    return dv;
  }
  function rotl(x, n) { return (x << n) | (x >>> (32 - n)); }

  function md5(bytes) {
    var K = [], S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
                     4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
    for (var i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
    var dv = pad(bytes, true);
    var a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
    for (var off = 0; off < dv.byteLength; off += 64) {
      var M = []; for (var j = 0; j < 16; j++) M[j] = dv.getUint32(off + j * 4, true);
      var A = a0, B = b0, C = c0, D = d0;
      for (i = 0; i < 64; i++) {
        var F, g;
        if (i < 16) { F = (B & C) | (~B & D); g = i; }
        else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
        else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
        else { F = C ^ (B | ~D); g = (7 * i) % 16; }
        F = (F + A + K[i] + M[g]) | 0;
        A = D; D = C; C = B; B = (B + rotl(F, S[i])) | 0;
      }
      a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0;
    }
    return hex([a0, b0, c0, d0], true);
  }

  function sha1(bytes) {
    var dv = pad(bytes, false);
    var h = [0x67452301, 0xefcdab89|0, 0x98badcfe|0, 0x10325476, 0xc3d2e1f0|0];
    var W = new Int32Array(80);
    for (var off = 0; off < dv.byteLength; off += 64) {
      for (var t = 0; t < 16; t++) W[t] = dv.getInt32(off + t * 4, false);
      for (t = 16; t < 80; t++) W[t] = rotl(W[t-3] ^ W[t-8] ^ W[t-14] ^ W[t-16], 1);
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4];
      for (t = 0; t < 80; t++) {
        var f, k;
        if (t < 20) { f = (b & c) | (~b & d); k = 0x5a827999; }
        else if (t < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
        else if (t < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc|0; }
        else { f = b ^ c ^ d; k = 0xca62c1d6|0; }
        var tmp = (rotl(a, 5) + f + e + k + W[t]) | 0;
        e = d; d = c; c = rotl(b, 30); b = a; a = tmp;
      }
      h[0] = (h[0]+a)|0; h[1] = (h[1]+b)|0; h[2] = (h[2]+c)|0; h[3] = (h[3]+d)|0; h[4] = (h[4]+e)|0;
    }
    return hex(h, false);
  }

  var K256 = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function sha256(bytes) {
    var dv = pad(bytes, false);
    var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19].map(function(x){return x|0;});
    var W = new Int32Array(64);
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (var off = 0; off < dv.byteLength; off += 64) {
      for (var t = 0; t < 16; t++) W[t] = dv.getInt32(off + t * 4, false);
      for (t = 16; t < 64; t++) {
        var s0 = rotr(W[t-15], 7) ^ rotr(W[t-15], 18) ^ (W[t-15] >>> 3);
        var s1 = rotr(W[t-2], 17) ^ rotr(W[t-2], 19) ^ (W[t-2] >>> 10);
        W[t] = (W[t-16] + s0 + W[t-7] + s1) | 0;
      }
      var a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e,6) ^ rotr(e,11) ^ rotr(e,25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (hh + S1 + ch + K256[t] + W[t]) | 0;
        var S0 = rotr(a,2) ^ rotr(a,13) ^ rotr(a,22);
        var mj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + mj) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0]=(h[0]+a)|0;h[1]=(h[1]+b)|0;h[2]=(h[2]+c)|0;h[3]=(h[3]+d)|0;h[4]=(h[4]+e)|0;h[5]=(h[5]+f)|0;h[6]=(h[6]+g)|0;h[7]=(h[7]+hh)|0;
    }
    return hex(h, false);
  }

  function hashText(text, algo) {
    if (algo === 'hex') return String(text).toLowerCase();
    var b = utf8(text);
    if (algo === 'sha1') return sha1(b);
    if (algo === 'sha256') return sha256(b);
    return md5(b);
  }

  // Copie conforme de Identicon.prototype.hsl2rgb (identicon.js 2.3.3)
  function hsl2rgb(h, s, b) {
    h *= 6;
    s = [
      b += s *= b < .5 ? b : 1 - b,
      b - h % 1 * s * 2,
      b -= s *= 2,
      b,
      b + h % 1 * s,
      b + s
    ];
    return [
      s[ ~~h    % 6 ] * 255,
      s[ (h|16) % 6 ] * 255,
      s[ (h|8)  % 6 ] * 255
    ];
  }

  /* Reproduit le constructeur + render() d'identicon.js.
   * Retourne la géométrie (entiers) et les couleurs brutes (flottants, comme la librairie). */
  function model(hash, opt) {
    opt = opt || {};
    if (typeof hash !== 'string' || hash.length < 15) throw new Error('Hash d\'au moins 15 caractères requis');
    var size = opt.size || 64;
    var marginF = opt.margin !== undefined ? opt.margin : 0.08;
    var background = opt.background || [240, 240, 240, 255];
    var hue = parseInt(hash.substr(-7), 16) / 0xfffffff;
    var sat = opt.saturation || 0.7, bri = opt.brightness || 0.5;
    var foreground = opt.foreground || hsl2rgb(hue, sat, bri);

    var baseMargin = Math.floor(size * marginF),
        cell = Math.floor((size - (baseMargin * 2)) / 5),
        margin = Math.floor((size - cell * 5) / 2);

    var rects = []; // dans l'ordre exact de la librairie
    for (var i = 0; i < 15; i++) {
      var on = !(parseInt(hash.charAt(i), 16) % 2); // pair => premier plan
      if (i < 5) {
        rects.push({x: 2 * cell + margin, y: i * cell + margin, on: on});
      } else if (i < 10) {
        rects.push({x: 1 * cell + margin, y: (i - 5) * cell + margin, on: on});
        rects.push({x: 3 * cell + margin, y: (i - 5) * cell + margin, on: on});
      } else {
        rects.push({x: 0 * cell + margin, y: (i - 10) * cell + margin, on: on});
        rects.push({x: 4 * cell + margin, y: (i - 10) * cell + margin, on: on});
      }
    }
    return { hash: hash, size: size, cell: cell, margin: margin, foreground: foreground, background: background, rects: rects };
  }

  // Couleurs telles que les écrit chaque sortie de la librairie :
  // PNGlib tronque (opérations binaires), le SVG arrondit (Math.round).
  function rgbaPng(c) { var a = c[3] >= 0 ? c[3] : 255; return [c[0] | 0, c[1] | 0, c[2] | 0, a | 0]; }
  function rgbaSvg(c) {
    var v = [c[0], c[1], c[2]].map(Math.round);
    v.push((c[3] >= 0) && (c[3] <= 255) ? c[3] / 255 : 1);
    return 'rgba(' + v.join(',') + ')';
  }

  // Reproduit Svg.getDump() de la librairie, caractère pour caractère (sert aux tests de fidélité).
  function svgLikeLibrary(m) {
    var fg = rgbaSvg(m.foreground), bg = rgbaSvg(m.background), stroke = m.size * 0.005;
    var xml = "<svg xmlns='http://www.w3.org/2000/svg' width='" + m.size + "' height='" + m.size + "'"
      + " style='background-color:" + bg + ";'>"
      + "<g style='fill:" + fg + "; stroke:" + fg + "; stroke-width:" + stroke + ";'>";
    for (var i = 0; i < m.rects.length; i++) {
      var r = m.rects[i];
      var color = r.on ? fg : bg;
      if (color == bg) continue; // même comportement que la librairie
      xml += "<rect  x='" + r.x + "' y='" + r.y + "' width='" + m.cell + "' height='" + m.cell + "'/>";
    }
    return xml + "</g></svg>";
  }

  // Tampon RGBA équivalent à celui de PNGlib (pour les tests de fidélité et le rendu PNG).
  function rasterize(m) {
    var s = m.size, buf = new Uint8ClampedArray(s * s * 4);
    var fg = rgbaPng(m.foreground), bg = rgbaPng(m.background);
    for (var p = 0; p < s * s; p++) buf.set(bg, p * 4);
    m.rects.forEach(function (r) {
      var c = r.on ? fg : bg;
      for (var x = r.x; x < r.x + m.cell; x++)
        for (var y = r.y; y < r.y + m.cell; y++)
          if (x >= 0 && y >= 0 && x < s && y < s) buf.set(c, (y * s + x) * 4);
    });
    return buf;
  }

  return { md5: md5, sha1: sha1, sha256: sha256, hashText: hashText, hsl2rgb: hsl2rgb, model: model,
           rgbaPng: rgbaPng, rgbaSvg: rgbaSvg, svgLikeLibrary: svgLikeLibrary, rasterize: rasterize };
})();
if (typeof module !== 'undefined') module.exports = IdenticonCore;
