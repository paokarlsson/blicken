/* kontroll.js: mäter varje klipp bild för bild, utan att rita. Ett verktyg, inte en del av spelet.
 *
 * Gränserna för handled (51°) och fart (2,2 m/s) är samma som i Passa tecknets egen kontroll (motor/kontroll.js där).
 * Utöver handen mäts här hela armen, mot den egna kroppen, den egna andra armen och de andra figurerna:
 *   bål, huvud        hur djupt en del av armen eller handen går in i den egna bålen eller det egna huvudet (meter)
 *   arm               hur djupt de egna armarna eller händerna går in i varandra
 *   annan             hur djupt en arm eller hand går in i en annan figurs bål, huvud eller arm
 *   handled           vinkeln mellan underarmen och handen (grader)
 *   fart              fingertoppens fart (m/s), armbage: armbågens fart (m/s)
 * Varje mätvärde gäller figurens egna mått: barn räknas om till sin storlek.
 */
import * as THREE from './motor/rita/three.js';
import { V } from './motor/karna/matte.js';
import { armbage, handGeom, kroppAxel } from './motor/engine.js';
import { djupBal, djupHuvud, axelOver } from './bana.js';

export const GRANS = { bal: 0.012, huvud: 0.012, arm: 0.012, annan: 0.012, kropp: 0.012, handled: 51, fart: 2.2, armbage: 2.2, axel: 0.08 };
/** Kortaste avståndet mellan två sträckor. */
function strackor(p1, q1, p2, q2) {
  const d1 = V.sub(q1, p1), d2 = V.sub(q2, p2), r = V.sub(p1, p2), a = V.dot(d1, d1), e = V.dot(d2, d2), f = V.dot(d2, r);
  let s, t;
  if (a < 1e-9 && e < 1e-9) return V.len(r);
  if (a < 1e-9) { s = 0; t = Math.max(0, Math.min(1, f / e)); }
  else {
    const c = V.dot(d1, r);
    if (e < 1e-9) { t = 0; s = Math.max(0, Math.min(1, -c / a)); }
    else {
      const b = V.dot(d1, d2), den = a * e - b * b;
      s = den > 1e-9 ? Math.max(0, Math.min(1, (b * f - c * e) / den)) : 0;
      t = (b * s + f) / e;
      if (t < 0) { t = 0; s = Math.max(0, Math.min(1, -c / a)); } else if (t > 1) { t = 1; s = Math.max(0, Math.min(1, (b - c) / a)); }
    }
  }
  return V.len(V.sub(V.mad(p1, d1, s), V.mad(p2, d2, t)));
}

/** Armens delar i världen för figuren p och sidan sida: punkter med radie, och sträckor för överarm och underarm. */
export function armdelar(p, sida) {
  const f = p.f, fig = f.L.figur, pose = p.nu[sida > 0 ? 'H' : 'V'], S = fig.handskala, aR = f.L.kropp.armR, sk = f.L.skala;
  const Sx = kroppAxel(sida, p.nu.kl, fig), { E, W } = armbage(Sx, pose.W, sida, pose.phi || 0, fig), g = handGeom(W, pose.d, pose.n, sida, pose.form, fig);
  const w = (P) => { const v = f.inre.localToWorld(new THREE.Vector3(P[0], P[1], P[2])); return [v.x, v.y, v.z]; };
  const pt = (del, P, r) => ({ del, P: w(P), r: r * sk });
  const d = V.norm(pose.d), fa = V.norm(V.sub(W, E));
  const punkter = [
    pt('överarm', V.lerp(Sx, E, 0.55), 0.05 * aR), pt('överarm', V.lerp(Sx, E, 0.8), 0.049 * aR), pt('armbåge', E, 0.047 * aR),
    pt('underarm', V.lerp(E, W, 0.25), 0.043 * aR), pt('underarm', V.lerp(E, W, 0.5), 0.041 * aR), pt('underarm', V.lerp(E, W, 0.75), 0.038 * aR),
    pt('handled', W, 0.027 * S), pt('hand', V.mad(W, d, 0.055 * S), 0.016 * S), pt('hand', V.mad(W, d, 0.1 * S), 0.014 * S),
    ...g.fingrar.map((fi) => pt('finger', fi.pts[fi.pts.length - 1], 0.008 * S)),
  ];
  const boj = Math.acos(Math.max(-1, Math.min(1, V.dot(fa, d)))) * 180 / Math.PI;
  return { sida, punkter, boj, led: axelOver(Sx, E, sida), E: w(E), topp: w(V.mad(W, d, 0.18)), skala: sk,
    strackor: [{ del: 'överarm', A: w(V.lerp(Sx, E, 0.35)), B: w(E), r: 0.05 * aR * sk }, { del: 'underarm', A: w(E), B: w(W), r: 0.041 * aR * sk },
      { del: 'hand', A: w(W), B: w(V.mad(W, d, 0.11 * S)), r: 0.018 * S * sk }] };
}

/** Punkten Pw (världen) i figuren q: djup i bål och huvud, i q:s egna meter. */
function iKropp(q, Pw) {
  const v = new THREE.Vector3(Pw[0], Pw[1], Pw[2]);
  const b = q.f.kropp.ov.worldToLocal(v.clone()), h = q.f.huvud.grupp.worldToLocal(v.clone());
  return { bal: djupBal(q.f.L.kropp, [b.x, b.y, b.z]), huvud: djupHuvud(q.f.L.figur, [h.x, h.y, h.z]) };
}

/** Alla mätvärden för bilden som scenen visar just nu. Ger en lista { kat, v, vem, hand, del }. */
export function matBild(scen) {
  const ut = [], armar = new Map();
  for (const p of scen.par) { p.f.yttre.updateMatrixWorld(true); armar.set(p, [armdelar(p, 1), armdelar(p, -1)]); }
  const hand = (a) => (a.sida > 0 ? 'H' : 'V');
  for (const p of scen.par) {
    const [H, Vn] = armar.get(p), sk = p.f.L.skala;
    for (const a of [H, Vn]) {
      for (const m of a.punkter) {
        const d = iKropp(p, m.P), r = m.r / sk;
        if (m.del !== 'överarm') ut.push({ kat: 'bal', v: d.bal + r, vem: p.id, hand: hand(a), del: m.del });
        ut.push({ kat: 'huvud', v: d.huvud + r, vem: p.id, hand: hand(a), del: m.del });
      }
      ut.push({ kat: 'handled', v: a.boj, vem: p.id, hand: hand(a), del: 'handled' });
      ut.push({ kat: 'axel', v: a.led, vem: p.id, hand: hand(a), del: 'överarm' });
    }
    // de egna armarna mot varandra: underarm och hand mot den andra armens alla sträckor (överarm mot överarm möts aldrig)
    for (const s1 of H.strackor) for (const s2 of Vn.strackor) {
      if (s1.del === 'överarm' && s2.del === 'överarm') continue;
      ut.push({ kat: 'arm', v: (s1.r + s2.r - strackor(s1.A, s1.B, s2.A, s2.B)) / sk, vem: p.id, hand: 'HV', del: s1.del + '/' + s2.del });
    }
    // mot de andra figurerna
    for (const q of scen.par) {
      if (q === p) continue;
      const sq = q.f.L.skala, fig = p.f.L.figur;
      // kropp mot kropp: axlarna och huvudet i den andras bål eller huvud
      for (const [namn, P, r] of [['axel', fig.axel.H, 0.05], ['axel', fig.axel.V, 0.05], ['huvud', fig.huvud, fig.huvudR[0] * (fig.huvudSkala || 1) * 0.9]]) {
        const v = (namn === 'huvud' ? p.f.fast : p.f.inre).localToWorld(new THREE.Vector3(P[0], P[1], P[2])), d = iKropp(q, [v.x, v.y, v.z]);
        ut.push({ kat: 'kropp', v: Math.max(d.bal, d.huvud) + r * sk / sq, vem: p.id, hand: '-', del: namn + ' i ' + q.id });
      }
      for (const a of [H, Vn]) {
        for (const m of a.punkter) {
          const d = iKropp(q, m.P), r = m.r / sq;
          ut.push({ kat: 'annan', v: Math.max(d.bal, d.huvud) + r, vem: p.id, hand: hand(a), del: m.del + ' i ' + q.id + (d.bal > d.huvud ? ':bål' : ':huvud') });
        }
        if (p.id < q.id) for (const b of armar.get(q)) for (const s1 of a.strackor) for (const s2 of b.strackor)
          ut.push({ kat: 'annan', v: (s1.r + s2.r - strackor(s1.A, s1.B, s2.A, s2.B)) / sk, vem: p.id, hand: hand(a), del: s1.del + ' mot ' + q.id + ':' + s2.del });
      }
    }
  }
  return { ut, armar };
}

/** Mät en hel scen. Ger { varst: { kat: { v, t, vem, hand, del } }, fel: [{ kat, vem, hand, del, t0, t1, v, t }] }. */
export function matScen(scen, steg = 1 / 30) {
  const tid = scen.scen.tid, varst = {}, oppna = new Map(), fel = [];
  let forra = null;
  const not = (r, t) => {
    if (!varst[r.kat] || r.v > varst[r.kat].v) varst[r.kat] = { ...r, t };
    const nyckel = [r.kat, r.vem, r.hand, r.del.split(' ')[0]].join('|');
    if (r.v > GRANS[r.kat]) { const o = oppna.get(nyckel); if (o) { o.t1 = t; if (r.v > o.v) { o.v = r.v; o.t = t; o.del = r.del; } } else oppna.set(nyckel, { ...r, t0: t, t1: t, t }); }
    else if (oppna.has(nyckel)) { fel.push(oppna.get(nyckel)); oppna.delete(nyckel); }
  };
  for (let t = 0; t < tid - 1e-6; t += steg) {
    scen.rita(t);
    const { ut, armar } = matBild(scen), bild = new Map();
    // Flera mätpunkter hör till samma del: ta det värsta värdet per del i varje bild.
    for (const r of ut) { const n = [r.kat, r.vem, r.hand, r.del.split(' ')[0]].join('|'); if (!bild.has(n) || r.v > bild.get(n).v) bild.set(n, r); }
    for (const r of bild.values()) not(r, t);
    if (forra) for (const p of scen.par) armar.get(p).forEach((a, i) => {
      const b = forra.get(p)[i], h = a.sida > 0 ? 'H' : 'V';
      not({ kat: 'fart', v: V.len(V.sub(a.topp, b.topp)) / steg / a.skala, vem: p.id, hand: h, del: 'fingertopp' }, t);
      not({ kat: 'armbage', v: V.len(V.sub(a.E, b.E)) / steg / a.skala, vem: p.id, hand: h, del: 'armbåge' }, t);
    });
    forra = armar;
  }
  for (const o of oppna.values()) fel.push(o);
  const nycklar = [...new Set(scen.par.flatMap((p) => p.nycklar.map((k) => k.t)))];
  for (const f of fel) f.still = nycklar.some((k) => k >= f.t0 - 0.05 && k <= f.t1 + 0.05) && f.t1 - f.t0 > 0.5;   // felet ligger kvar över en nyckel: posen själv är fel
  return { varst, fel };
}
