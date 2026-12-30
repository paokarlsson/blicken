/* bana.js: gör om en arms nyckelposer till ett spår som en kropp kan följa.
 *
 * Scenerna skrivs som poser vid vissa tider. Dras handen rakt mellan två poser kan den gå genom bålen eller huvudet,
 * handleden kan brytas och armbågen kan slå över. Här rättas varje pose och varje steg på vägen:
 *   1. Handen trycks ut ur den egna kroppen (och de andras) tills den ligger an mot ytan i stället för i den.
 *   2. Armbågen väljs så att underarmen går fri från bålen och huvudet.
 *   3. Handleden hålls inom BANA.handled grader. Det är samma mått som Passa tecknets kontroll använder.
 *   4. Armbågen följer med steg för steg, så att den inte slår över mellan två lägen.
 *   5. Rörelsen får en mjuk fartkurva. Går den fortare än BANA.fart lånar den tid från stillheten före och efter.
 * Det som är i vägen beskrivs av en funktion djup(P, bara) som ger { d, n }: hur djupt punkten ligger i det närmaste hindret
 * och hållet ut ur det. scen3d.js lägger ihop den egna kroppen, de andras kroppar och de armar som redan har fått sin bana.
 * Kroppens form (djupBal, djupHuvud) är densamma här som i kontroll.js, så att det som rättas är det som mäts.
 * Allt räknas i figurens egna koordinater: x åt sidan (höger hand på minus), y uppåt, z framåt.
 */
import { V, rot, slerp, ortho, lerpN } from './motor/karna/matte.js';
import { armbage, bekvam } from './motor/karna/arm.js';
import { blandaForm, handGeom } from './motor/karna/hand.js';
import { axelpunkt } from './motor/karna/figur.js';

export const BANA = { handled: 46, fart: 1.9, steg: 0.08, marg: 0.003 };
const rad = (g) => g * Math.PI / 180;
const s3 = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** Fartkurvan för en rörelse: stilla i början och slutet, som en hand som sträcker sig. Toppfarten är 1,875 gånger snittet. */
const mjukt = (x) => x * x * x * (10 - 15 * x + 6 * x * x), TOPP = 1.875;
/** Tiden (0 till 1) då fartkurvan har kommit andelen y av vägen. */
function omvantMjukt(y) { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (mjukt(m) < y) lo = m; else hi = m; } return (lo + hi) / 2; }

/** Djup (meter, positivt = inne) i bålen för punkten q. Samma form som rita/kropp.js bygger. K är utseendets kroppsmått. */
export function djupBal(K, q) {
  const hy = 0.305, y = q[1] + 0.09, k0 = (y + hy) / (2 * hy), k = Math.max(0, Math.min(1, k0));
  const b = k < 0.3 ? K.hoft + (K.midja - K.hoft) * s3(k / 0.3) : K.midja + (1 - K.midja) * s3((k - 0.3) / 0.52);
  const wx = K.balB * b, z = q[2] + 0.035;
  let wz = K.balD * (0.92 + 0.08 * k);
  if (z > 0) {
    wz += K.byst * Math.exp(-(((k - 0.7) / 0.085) ** 2)) * (0.55 + 0.45 * Math.exp(-(((Math.abs(q[0]) - 0.07) / 0.06) ** 2)));
    wz += K.mage * Math.exp(-(((k - 0.3) / 0.22) ** 2)) * Math.exp(-((q[0] / 0.17) ** 2));
  }
  const r = Math.pow(Math.abs(q[0] / wx) ** 4 + Math.abs(z / wz) ** 4, 0.25);   // rundad låda
  const sida = r < 1 ? (1 - r) * Math.min(wx, wz) : -(1 - 1 / r) * Math.hypot(q[0], z);   // inne: djupet. Ute: avståndet längs strålen från mitten
  const over = Math.max(k0 - 1, -k0) * 2 * hy;             // så långt ovanför eller nedanför bålen
  if (over > 0) return sida < 0 ? -Math.hypot(over, sida) : -over;
  return Math.min(sida, (1 - k) * 2 * hy + 0.02, k * 2 * hy + 0.05);
}
/** Djup i huvudets ellipsoid för punkten q räknad från huvudets mitt. */
export function djupHuvud(fig, q) {
  const sk = fig.huvudSkala || 1, R = fig.huvudR, n = Math.hypot(q[0] / (R[0] * sk), q[1] / (R[1] * sk), q[2] / (R[2] * sk));
  if (n < 1e-9) return R[0] * sk;
  return (1 - n) * V.len(q) / n;
}
/** Den kroppsdel som punkten P ligger djupast i: { d: djupet, n: hållet ut ur den }. kr = { K, fig }. Långt från kroppen ges bara d. rak: närmaste vägen ut, även bakåt. */
export function djupKropp(kr, P, rak) {
  // kr.huvud (om det finns) är huvudets läge just nu: { till(P) -> punkten räknad från huvudets mitt, fran(n) -> riktningen tillbaka }
  const R = kr.fig.huvudR, sk = kr.fig.huvudSkala || 1, hq = kr.huvud ? kr.huvud.till(P) : V.sub(P, kr.fig.huvud), dh = djupHuvud(kr.fig, hq), db = djupBal(kr.K, P);
  const hals = (kr.K.halsR || 0.045) + 0.004 - Math.hypot(P[0], P[2] + 0.008), dn = P[1] > 0.19 && P[1] < kr.fig.huvud[1] ? hals : -1;
  const d = Math.max(dh, db, dn);
  if (d < -0.08) return { d, n: [0, 0, 1] };
  if (dh >= db && dh >= dn) { const n = V.norm([hq[0] / (R[0] * sk) ** 2, hq[1] / (R[1] * sk) ** 2, hq[2] / (R[2] * sk) ** 2]); return { d, n: kr.huvud ? kr.huvud.fran(n) : n }; }
  if (dn >= db) return { d, n: V.norm([P[0], 0, P[2] + 0.008 + 1e-6]) };
  const e = 0.004, g = [0, 1, 2].map((i) => { const a = P.slice(), b = P.slice(); a[i] += e; b[i] -= e; return djupBal(kr.K, b) - djupBal(kr.K, a); });
  let n = V.len(g) > 1e-9 ? V.norm(g) : [0, 0, 1];
  if (!rak && n[2] < 0.2 && P[2] > -0.06) n = V.norm([n[0], n[1] * 0.5, Math.abs(n[2]) + 0.6]);   // en hand på väg genom den egna kroppen ska ut framåt, inte bakåt
  return { d, n };
}
/** Flytta ut kulan (P, r) ur kroppen kr. Ger den nya punkten (samma punkt om den redan är fri). */
export function utUr(kr, P, r, marg = BANA.marg) {
  let Q = P;
  for (let i = 0; i < 8; i++) {
    const h = djupKropp(kr, Q), over = h.d + r + marg;
    if (over <= 0) break;
    Q = V.mad(Q, h.n, Math.min(over, 0.05) + 0.0005);
  }
  return Q;
}

/** Djupet i kroppen utan riktning: snabbare, för att pröva många lägen. */
export function djupSnabb(kr, P) {
  const hals = P[1] > 0.19 && P[1] < kr.fig.huvud[1] ? (kr.K.halsR || 0.045) + 0.004 - Math.hypot(P[0], P[2] + 0.008) : -1;
  return Math.max(djupBal(kr.K, P), djupHuvud(kr.fig, kr.huvud ? kr.huvud.till(P) : V.sub(P, kr.fig.huvud)), hals);
}
/** Djupet i en kapsel { A, B, r }: { d, C } där C är närmaste punkten på kapselns mittlinje. */
export function djupKapsel(k, P) {
  const ab = V.sub(k.B, k.A), l2 = V.dot(ab, ab), t = l2 > 1e-12 ? Math.max(0, Math.min(1, V.dot(V.sub(P, k.A), ab) / l2)) : 0, C = V.mad(k.A, ab, t);
  return { d: k.r - V.len(V.sub(P, C)), C };
}

const knuten = (form) => form.f.reduce((s, f) => s + f[0] + f[1], 0) / 4 > 120;
/** Handens mätpunkter som förskjutningar från handleden: [[dx, dy, dz], radie]. Fingrarna tas ur handens verkliga form. */
function handpunkter(W, d, n, sida, form, fig) {
  const S = fig.handskala, g = handGeom(W, d, n, sida, form, fig), ut = [[[0, 0, 0], 0.027 * S], [V.mul(d, 0.055 * S), 0.016 * S]];
  for (const f of g.fingrar) for (const j of [1, 2, 3]) ut.push([V.sub(f.pts[j], W), 0.0095 * S]);
  const tp = g.tumme.pts; ut.push([V.sub(tp[tp.length - 1], W), 0.0095 * S]);
  return ut;
}
/**
 * Hur långt överarmen ligger utanför axelns rörelseomfång (0 = inom). Armbågen går inte in bakom ryggen,
 * och bara en bit bakåt: mest när armen hänger, mindre när den är lyft.
 */
export function axelOver(Sx, E, sida) {
  const u = V.norm(V.sub(E, Sx)), ut = -sida * u[0], fram = u[2];
  const bak = Math.max(0, -fram - 0.42 - 0.3 * Math.max(0, Math.min(1, (-u[1] - 0.2) / 0.5)));
  const inat = Math.max(0, -ut - (fram < 0.05 ? 0.12 : 0.8));
  return bak + inat;
}
const armpunkter = (E, W) => [[E, 0.047], [V.lerp(E, W, 0.3), 0.043], [V.lerp(E, W, 0.6), 0.04]];
/** Hur djupt armbågen och underarmen ligger i något hinder vid svängvinkeln phi: { v, E }. */
function armdjup(Sx, W, sida, phi, kr, djup) {
  const { E, W: Wk } = armbage(Sx, W, sida, phi, kr.fig), aR = kr.K.armR;
  let v = -1;
  for (const [P, r] of armpunkter(E, Wk)) v = Math.max(v, djup(P, true).d + r * aR);
  return { v, E };
}
const VINKLAR = []; for (let g = -60; g <= 110; g += 5) VINKLAR.push(rad(g));
/**
 * Svängvinkeln för armbågen. mal är den bekväma vinkeln, eller en punkt som armbågen ska ligga nära (mitt i en rörelse).
 * Efter är armbågens förra läge (eller null). Vald blir den vinkel som ligger nära målet, går fri från hindren
 * och inte flyttar armbågen mer än nödvändigt.
 */
function valjArmbage(Sx, W, sida, mal, kr, djup, Efter) {
  const punkt = Array.isArray(mal), forst = punkt ? phiFran(Sx, W, sida, mal, kr.fig) : mal;
  const kostnad = (phi) => {
    const a = armdjup(Sx, W, sida, phi, kr, djup), steg = Efter ? V.len(V.sub(a.E, Efter)) : 0;
    const fran = punkt ? V.len(V.sub(a.E, mal)) ** 2 * 150 : (phi - mal) ** 2 * 0.6, led = axelOver(Sx, a.E, sida);
    return { k: fran + Math.max(0, a.v) * 1500 + (a.v > 0.004 ? 2 : 0) + steg * steg * 200 + led * 60 + (led > 0.02 ? 3 : 0), a, steg, led };
  };
  let b = kostnad(forst), best = forst;
  if (b.a.v <= 0.002 && b.steg < 0.07 && b.led <= 0.02) return { phi: best, E: b.a.E, v: b.a.v };
  for (const phi of VINKLAR) { const c = kostnad(phi); if (c.k < b.k) { b = c; best = phi; } }
  return { phi: best, E: b.a.E, v: b.a.v };
}

/**
 * Rätta en pose { W, d, n, form } för armen på sidan sida. djup(P, bara) beskriver hindren (se filens huvud).
 * mal är punkten som armbågen ska ligga nära (annars väljs den bekväma vinkeln) och Efter armbågens förra läge. Ger { W, d, n, form, phi, E }.
 */
export function rattaPose(p, sida, kr, djup, mal, Efter) {
  const Sx = axelpunkt(kr.fig, sida), max = rad(BANA.handled);
  let W = p.W, d = p.d, n = p.n, phi = 0, E = null;
  for (let varv = 0; varv < 4; varv++) {
    // 1. handen ut ur hindren: den punkt som ligger djupast flyttar hela handen
    const delar = handpunkter(W, d, n, sida, p.form, kr.fig);
    for (let i = 0; i < 5; i++) {
      let flytt = null, storst = 1e-4;
      for (const [o, r] of delar) {
        const h = djup(V.add(W, o), false), over = h.d + r + BANA.marg;
        if (over > storst) { storst = over; flytt = V.mul(h.n, Math.min(over, 0.05) + 0.0005); }
      }
      if (!flytt) break;
      W = V.add(W, flytt);
    }
    // 2. armbågen: bekväm, fri och nära sitt förra läge. Går underarmen ändå i ett hinder flyttas handen ut.
    const bekv = mal == null ? bekvam({ W, d, n, form: p.form }, sida, 0, kr.fig).phi : mal;
    const a = valjArmbage(Sx, W, sida, bekv, kr, djup, Efter);
    phi = a.phi; E = a.E;
    const arm = armbage(Sx, W, sida, phi, kr.fig);
    W = arm.W;
    if (a.v > 0.004 && varv < 3) {
      let varst = null, dj = 0;
      for (const [P, r] of armpunkter(arm.E, arm.W)) { const h = djup(P, false), over = h.d + r * kr.K.armR; if (over > dj) { dj = over; varst = h.n; } }
      if (varst) { W = V.mad(W, varst, Math.min(dj, 0.04) + 0.002); continue; }
    }
    // 3. handleden inom sitt rörelseomfång: vrid handen mot underarmen med det som är för mycket
    const u = V.norm(V.sub(arm.W, arm.E)), boj = Math.acos(Math.max(-1, Math.min(1, V.dot(u, d)))), ax = V.cross(d, u);
    if (boj <= max || V.len(ax) < 1e-5) break;
    d = V.norm(rot(d, V.norm(ax), boj - max + 0.01)); n = rot(n, V.norm(ax), boj - max + 0.01); [d, n] = ortho(d, n);
  }
  return { W, d, n, form: p.form, phi, E };
}

/** Armbågens läge på vägen mellan två lägen: en båge runt axeln Sx, så att armbågen aldrig tar vägen genom axeln. */
function armbagsBage(Sx, Ea, Eb, k, L) {
  const ea = V.norm(V.sub(Ea, Sx)), eb = V.norm(V.sub(Eb, Sx));
  return V.mad(Sx, V.dot(ea, eb) > -0.95 ? slerp(ea, eb, k) : V.norm(V.lerp(ea, eb, k < 0.5 ? k * 0.9 : 1 - (1 - k) * 0.9)), L);
}
const sammaPose = (a, b) => V.len(V.sub(a.W, b.W)) < 1e-4 && V.dot(a.d, b.d) > 0.99995 && V.dot(a.n, b.n) > 0.99995 && a.formNyckel === b.formNyckel;
const fingertopp = (p) => V.mad(p.W, p.d, 0.18);

/**
 * Bygg ett handspår av nyckelposerna nycklar [{ t, W, d, n, form }] (en per nyckeltid, i tidsordning).
 * hinder(t, kontakt) ger funktionen djup för tiden t (kontakt: posen är lagd mot en annan figur, se scen3d.js). Ger nycklar { t, W, d, n, form, phi, E, mjuk: 'lin' } för armVid (och motorns poseVid).
 * E är armbågens läge: mellan två nycklar följer armbågen den raka vägen mellan lägena, inte svängvinkeln.
 */
export function byggSpar(nycklar, sida, kr, hinder) {
  // En pose som är lagd mot den andras kropp (kontakt) står som den är skriven: där räknas den andra inte som hinder.
  const K = nycklar.map((k) => { const r = rattaPose(k, sida, kr, hinder(k.t, k.kontakt)); r.t = k.t; r.kontakt = k.kontakt; r.formNyckel = JSON.stringify(k.form); return r; });
  const N = K.length, stilla = [];                         // stilla[i]: posen ligger kvar mellan nyckel i och i + 1
  for (let i = 0; i < N - 1; i++) stilla.push(sammaPose(K[i], K[i + 1]));
  const ledigt = stilla.map((s, i) => (s ? Math.max(0, K[i + 1].t - K[i].t - 0.06) : 0));   // tid som går att låna ur varje stillhet
  const ut = [{ ...K[0], mjuk: 'lin' }];
  const lagg = (p, t) => { if (t > ut[ut.length - 1].t + 1e-6) ut.push({ W: p.W, d: p.d, n: p.n, form: p.form, phi: p.phi, E: p.E, t, mjuk: 'lin' }); };
  for (let i = 0; i < N - 1; i++) {
    const a = K[i], b = K[i + 1];
    if (stilla[i]) { Object.assign(b, { W: a.W, d: a.d, n: a.n, phi: a.phi, E: a.E }); continue; }   // samma pose: ligg helt stilla
    const M = Math.max(5, Math.min(12, Math.ceil((b.t - a.t) / BANA.steg))), H = [], P = [];
    for (let j = 0; j <= M; j++) { H.push(hinder(lerpN(a.t, b.t, j / M), (a.kontakt && j / M < 0.3) || (b.kontakt && j / M > 0.7))); P.push(V.lerp(a.W, b.W, j / M)); }
    // 1. Vägen som ett spänt band mellan poserna: varje punkt dras mot sina grannar och trycks ut ur det som är i vägen,
    //    tills bandet ligger runt hindret i stället för genom det. Mitt på vägen hålls handen en bit från kroppen.
    //    Går den raka vägen djupt genom den egna kroppen läggs bandet först i en båge runt den, åt det håll där poserna ligger
    //    och helst framför kroppen. Annars kan bandet hamna bakom ryggen, dit handen inte når.
    let djupast = 0.04, jd = 0;
    for (let j = 1; j < M; j++) { const h = djupKropp(kr, P[j]); if (h.d > djupast) { djupast = h.d; jd = j; } }
    //    Ska handen från framsidan till bakom huvudet (eller tillbaka) går den förbi huvudet på armens egen sida.
    const zf = -0.01, kk = (zf - a.W[2]) / (b.W[2] - a.W[2] || 1e-9), C = V.lerp(a.W, b.W, Math.max(0, Math.min(1, kk)));
    const vidHuvud = kk > 0.05 && kk < 0.95 && Math.abs(a.W[2] - b.W[2]) > 0.08 && C[1] > 0.2;
    const bredvid = kr.fig.huvudR[0] * (kr.fig.huvudSkala || 1) + 0.09;
    if (vidHuvud && -sida * C[0] < bredvid) {
      const via = [-sida * (bredvid + 0.02), C[1], zf], jv = Math.max(1, Math.min(M - 1, Math.round(kk * M)));
      for (let j = 1; j < M; j++) P[j] = j <= jv ? V.lerp(a.W, via, j / jv) : V.lerp(via, b.W, (j - jv) / (M - jv));
    } else if (jd) {
      const hor = (p) => { const l = Math.hypot(p[0], p[2] + 0.035); return l > 1e-4 ? [p[0] / l, 0, (p[2] + 0.035) / l] : [0, 0, 0]; };
      // Ligger poserna på var sin sida om kroppen (en framför, en bakom) går vägen på armens egen sida.
      let ut = V.add(hor(a.W), hor(b.W));
      ut = V.len(ut) < 0.8 ? V.norm([-sida, 0, 0.25]) : V.norm(V.add(ut, [0, 0, 0.5]));
      let via = P[jd];
      for (let n = 0; n < 16 && djupKropp(kr, via).d > -0.07; n++) via = V.mad(via, ut, 0.03);
      for (let j = 1; j < M; j++) P[j] = j <= jd ? V.lerp(a.W, via, j / jd) : V.lerp(via, b.W, (j - jd) / (M - jd));
    }
    //    Handen hålls också en bit från den egna axeln: närmare än så går den inte utan att armen viks ihop helt.
    const S = kr.fig.handskala, Sx = axelpunkt(kr.fig, sida), rs = (kr.fig.overarm + kr.fig.underarm) * 0.38;
    const ra = V.len(V.sub(a.W, Sx)), rb = V.len(V.sub(b.W, Sx));
    for (let varv = 0; varv < 14; varv++) for (let j = 1; j < M; j++) {
      let Q = V.add(V.mul(P[j], 0.5), V.mul(V.add(P[j - 1], P[j + 1]), 0.25));
      const fr = V.sub(Q, Sx), ls = V.len(fr), rj = Math.min(rs, lerpN(ra, rb, j / M));
      if (ls < rj) Q = V.mad(Q, V.norm(V.add(V.mul(fr, 1 / Math.max(ls, 1e-4)), [-sida * 0.35, 0, 0.35])), Math.min(rj - ls, 0.04));
      const c = V.mad(Q, slerp(a.d, b.d, j / M), 0.07 * S), h = H[j](c, false), over = h.d + 0.05 * S + 0.03 * Math.sin(Math.PI * j / M);
      if (over > 0) Q = V.mad(Q, h.n, Math.min(over, 0.04));
      P[j] = Q;
    }
    let langd = [0]; for (let j = 1; j <= M; j++) langd.push(langd[j - 1] + V.len(V.sub(P[j], P[j - 1])));
    // 2. Poserna längs vägen. Varje steg rättas, och armbågen utgår från det förra stegets läge.
    //    Armbågens mål går i en båge runt axeln, från sitt läge i den första posen till sitt läge i den andra. (Den raka vägen
    //    mellan lägena går nära axeln, och där slår armbågen över från den ena sidan till den andra.)
    const armb = (k) => armbagsBage(Sx, a.E, b.E, k, kr.fig.overarm);
    const vag = [a], Hv = [H[0]], kv = [0];
    for (let j = 1; j <= M; j++) {
      const k = langd[M] > 1e-6 ? langd[j] / langd[M] : j / M, d = slerp(a.d, b.d, k);
      const ra = j === M ? b : { W: P[j], d, n: ortho(d, slerp(a.n, b.n, k))[1], form: blandaForm(a.form, b.form, k) };
      const r = rattaPose(ra, sida, kr, H[j], armb(k), vag[j - 1].E);
      if (j === M) vag.push(Object.assign(b, { W: r.W, d: r.d, n: r.n, phi: r.phi, E: r.E })); else vag.push(r);
      Hv.push(H[j]); kv.push(k);
    }
    //    Blev ett steg långt har posen tryckts långt från bandet, och då skulle handen gå rakt genom det som är i vägen.
    //    Där läggs fler poser emellan, så att handen glider runt hindret.
    for (let varv = 0; varv < 3; varv++) for (let j = vag.length - 1; j > 0; j--) {
      const p0 = vag[j - 1], p1 = vag[j];
      if (V.len(V.sub(p1.W, p0.W)) < 0.09 && V.len(V.sub(p1.E, p0.E)) < 0.14) continue;
      const d = slerp(p0.d, p1.d, 0.5), k = (kv[j - 1] + kv[j]) / 2;
      const ra = { W: V.lerp(p0.W, p1.W, 0.5), d, n: ortho(d, slerp(p0.n, p1.n, 0.5))[1], form: blandaForm(p0.form, p1.form, 0.5) };
      vag.splice(j, 0, rattaPose(ra, sida, kr, Hv[j], armbagsBage(Sx, p0.E, p1.E, 0.5, kr.fig.overarm), p0.E)); Hv.splice(j, 0, Hv[j]); kv.splice(j, 0, k);
    }
    const M2 = vag.length - 1;
    // 3. Tiderna: farten följer den mjuka kurvan längs vägens längd. Längden räknas för den del som rör sig mest.
    langd = [0];
    for (let j = 1; j <= M2; j++) langd.push(langd[j - 1] + Math.max(V.len(V.sub(fingertopp(vag[j]), fingertopp(vag[j - 1]))), V.len(V.sub(vag[j].W, vag[j - 1].W)), V.len(V.sub(vag[j].E, vag[j - 1].E)), 1e-5));
    const tid = b.t - a.t, behov = TOPP * langd[M2] / BANA.fart;
    let t0 = a.t, t1 = b.t;
    if (behov > tid) {
      let brist = behov - tid;
      const fore = i > 0 ? Math.min(brist, ledigt[i - 1]) : 0; if (fore) { t0 -= fore; ledigt[i - 1] -= fore; brist -= fore; }
      const efter = i < N - 2 ? Math.min(brist, ledigt[i + 1] * 0.6) : 0; if (efter) { t1 += efter; ledigt[i + 1] -= efter; }
    }
    lagg(a, t0);
    for (let j = 1; j < M2; j++) lagg(vag[j], lerpN(t0, t1, omvantMjukt(langd[j] / langd[M2])));
    lagg(b, t1);
  }
  lagg(K[N - 1], K[N - 1].t);
  return ut;
}

/** Svängvinkeln som lägger armbågen så nära punkten Emal som armen tillåter. Samma ram som motorns armbage (karna/arm.js). */
export function phiFran(Sx, W, sida, Emal, fig) {
  const a = fig.overarm, b = fig.underarm, v = V.sub(W, Sx), al = V.norm(v);
  const c = Math.max(Math.abs(a - b) + 0.02, Math.min(a + b - 0.004, V.len(v))), fot = V.mad(Sx, al, (a * a - b * b + c * c) / (2 * c));
  const pol = [-0.6 * sida, -0.76, -0.22];
  let p = V.sub(pol, V.mul(al, V.dot(pol, al)));
  if (V.len(p) < 1e-4) p = [-sida, 0, 0];
  p = V.norm(p);
  const u = V.sub(Emal, fot), w = V.sub(u, V.mul(al, V.dot(u, al)));
  if (V.len(w) < 1e-5) return 0;
  return Math.atan2(V.dot(V.cross(p, w), al), V.dot(p, w)) * sida;
}
/** Armens pose vid tiden t i ett spår ur byggSpar, för axelpunkten Sx: som poseVid, men med armbågen på vägen mellan nycklarnas lägen. */
export function armVid(spar, t, Sx, sida, fig, poseVid) {
  const pose = poseVid(spar, t);
  let i = 1; while (i < spar.length - 1 && t > spar[i].t) i++;
  const a = spar[i - 1], b = spar[i];
  if (!a.E || !b.E) return pose;
  const k = b.t - a.t > 1e-6 ? Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))) : 1;
  return { W: pose.W, d: pose.d, n: pose.n, form: pose.form, phi: phiFran(Sx, pose.W, sida, armbagsBage(Sx, a.E, b.E, k, fig.overarm), fig) };
}
