/* Scen3d: en till tre figurer i samma scen, ritade med motorn från Passa tecknet.
 *
 * Allt i scener.js skrivs i figurens «mot-koordinater»: x är mot den andra personen, y uppåt och z mot
 * kameran. Då kan samma pose användas på båda sidor. nar är handen närmast kameran, bort är den andra.
 * En scen har ett spår per figur: spar: { A: [[t, { ... }], ...], B: [...] }. Varje nyckel ärver från den förra.
 */
import * as THREE from './motor/rita/three.js';
import { V, ortho, lerpN, MJUK } from './motor/karna/matte.js';
import { handform } from './motor/karna/hand.js';
import { bekvam, vilaPose } from './motor/karna/arm.js';
import { poseVid, MUNFORM } from './motor/engine.js';
import { los, FORVAL } from './motor/utseende.js';
import { PERSONER } from './motor/personer.js';
import { byggArm, stallArm } from './motor/rita/hand.js';
import { byggKropp, stallOverkropp } from './motor/rita/kropp.js';
import { byggHuvud, stallOgon, stallBryn, stallHuvud, undanVidHuvud, stallMun } from './motor/rita/huvud.js';
import { boll, lada, mellan, toon, frigor } from './motor/rita/grund.js';
import { losScen, BARNNAMN } from './roller.js';
import { byggSpar, djupKropp, djupSnabb, djupKapsel, armVid } from './bana.js';
import { armbage } from './motor/karna/arm.js';
import { axelpunkt, kroppAxel } from './motor/karna/figur.js';

const HOFT = -0.42, GOLV = -1.24;
const MUN = {
  ...MUNFORM,
  halvle: { ...MUNFORM.vila, b: 0.98, le: 1.7 },
  leende: { ...MUNFORM.vila, b: 1.12, le: 2.2 },
  skratt: { ...MUNFORM.utdragen, b: 1.1, o: 0.42, le: 1 },
  storskratt: { ...MUNFORM.öppen, b: 1.12, o: 0.7, le: 0.8, ta: 0.8, tu: 0.2 },
  sarad: { ...MUNFORM.glipa, b: 0.72, o: 0.13, ta: 0.1, lt: 1.4 },
  allvar: { ...MUNFORM.vila, le: 0 },
  sur: { ...MUNFORM.vila, b: 0.7, le: -1.1 },
  stel: { ...MUNFORM.utdragen, b: 1.2, o: 0.22, le: 0.1, ta: 1 },
  gasp: { ...MUNFORM.öppen, b: 0.7, o: 1.05, ta: 0.15, tu: 0.3 },
  o: { ...MUNFORM.rund, o: 0.5 },
  prat: { ...MUNFORM.halvöppen, b: 0.9, o: 0.45 },
};

/* ------------------------------------------------------------------ rollerna */
const P = Object.fromEntries(PERSONER.map((p) => [p.namn, { ...p.forval, ...p.andring }]));
/** Barn och tonåringar. De får bara vara med i scener som finns i kidsläget, aldrig i ämnet kärlek. */
export const BARN = {
  Tage: { ...P.Tage },
  Sam: { ...FORVAL.find((f) => f.namn === 'Sam'), overdelFarg: 'gul' },
  Elsa: { hud: 0, har: 'långt', harfarg: 'blond', kon: 'kvinna', alder: 'tonåring', kropp: 'smal', overdel: 'huvtröja', overdelFarg: 'ljusblå', underdel: 'byxor', underdelFarg: 'jeans', skor: 'sneakers', skorFarg: 'vit' },
  Hugo: { hud: 2, har: 'kort', harfarg: 'brun', kon: 'man', alder: 'barn', kropp: 'medel', overdel: 't-shirt', overdelFarg: 'grön', monster: 'ränder', monsterFarg: 'marin', underdel: 'shorts', underdelFarg: 'grafit', skor: 'sneakers', skorFarg: 'vit' },
  Saga: { hud: 3, har: 'knut', harfarg: 'svart', kon: 'kvinna', alder: 'barn', kropp: 'smal', overdel: 'tröja', overdelFarg: 'rosa', underdel: 'byxor', underdelFarg: 'marin', skor: 'sneakers', skorFarg: 'gul' },
};
delete P.Tage;
export const VUXNA = Object.keys(P);
const KLADER = {
  vardag: {},
  kvall: {
    Alma: { overdel: 'tröja', overdelFarg: 'grön', monster: undefined, underdel: 'kjol', underdelFarg: 'svart' },
    Samir: { overdel: 'skjorta', overdelFarg: 'marin', monster: undefined, underdel: 'byxor', underdelFarg: 'grafit' },
    Ingrid: { overdel: 'skjorta', overdelFarg: 'gul', monster: undefined },
    Kofi: { overdel: 't-shirt', overdelFarg: 'skog', monster: undefined, underdel: 'byxor', underdelFarg: 'grafit' },
    Nora: { overdel: 'tröja', overdelFarg: 'mint', huvudbonad: 'ingen', underdel: 'byxor' },
    Mei: { glasogon: false, overdel: 'tröja', overdelFarg: 'ljusblå', hangslen: undefined, underdel: 'kjol', underdelFarg: 'svart' },
    Olle: { overdel: 'skjorta', overdelFarg: 'jeans' },
    Lea: { overdel: 'tröja', overdelFarg: 'plommon' },
    Ravi: { overdel: 'skjorta', overdelFarg: 'natt', monster: undefined, underdel: 'byxor' },
  },
  jobb: {
    Alma: { overdel: 'skjorta', overdelFarg: 'ljusblå', monster: undefined }, Samir: { monster: undefined, overdelFarg: 'grafit' },
    Kofi: { overdel: 'skjorta', overdelFarg: 'mint', monster: undefined, underdel: 'byxor', underdelFarg: 'grafit' },
    Mei: { hangslen: undefined, overdel: 'skjorta', overdelFarg: 'vinröd' }, Ravi: { overdel: 'skjorta', overdelFarg: 'natt' },
    Lea: { overdel: 'skjorta', overdelFarg: 'plommon' }, Nora: { overdel: 'tröja', overdelFarg: 'grön', huvudbonad: 'ingen' },
  },
  gym: Object.fromEntries([...Object.keys(P), ...Object.keys(BARN)].map((n) => [n, { overdel: 't-shirt', underdel: 'shorts', monster: undefined, hangslen: undefined, huvudbonad: n === 'Nora' ? 'pannband' : 'ingen', skor: 'sneakers', underdelFarg: 'svart' }])),
};
Object.assign(KLADER.gym.Kofi, { overdelFarg: 'röd' }); Object.assign(KLADER.gym.Olle, { overdelFarg: 'grafit' }); Object.assign(KLADER.gym.Ingrid, { overdelFarg: 'rosa' });

const VILA = {
  x: 0, y: 0, z: 0, vand: 0, lut: 0, vrid: 0, axlar: 0,   // plats, vändning mot den andra (grader), lutning mot den andra
  nick: 0, mot: 0, sne: 0, fram: 0,                       // huvudet
  bx: 0, by: 0, bryn: 0, ihop: 0, lock: 0, rod: 0.35,      // blick, bryn, ögonlock, rodnad
  pratar: 0, nickar: 0, skakar: 0, skrattar: 0,           // rörelser som pågår: 0 = av, 1 = fullt
};
const TAL = Object.keys(VILA);
const rad = (g) => g * Math.PI / 180;

for (const n of BARNNAMN) if (!BARN[n]) throw new Error('Barnet saknar utseende: ' + n);

function nyFigur(namn, klader) {
  const u = { ...(P[namn] || BARN[namn]), ...((KLADER[klader] || {})[namn] || {}) };
  const L = los(u);
  const f = { L, yttre: new THREE.Group(), inre: new THREE.Group(), kropp: byggKropp(L), huvud: byggHuvud(L), H: byggArm(L), V: byggArm(L), kinder: [] };
  f.fast = new THREE.Group(); f.fast.add(f.huvud.grupp);
  f.inre.add(f.kropp.grupp, f.fast, f.H.grupp, f.V.grupp);
  f.inre.scale.setScalar(L.skala);
  f.yttre.add(f.inre);
  f.huvud.grupp.traverse((o) => { if (o.geometry && o.geometry.type === 'CircleGeometry') f.kinder.push(o); });
  f.golv = f.kropp.golv * L.skala;
  return f;
}

/* ------------------------------------------------------------------ saker i handen och på huvudet */
const cyl = (r, h, farg, o = 0.004) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), toon(farg));
  m.add(new THREE.Mesh(new THREE.CylinderGeometry(r + o, r + o, h + 2 * o, 24), new THREE.MeshBasicMaterial({ color: '#120e1a', side: THREE.BackSide })));
  return m;
};
/** En sak som ligger i handflatan. Handens egna axlar: y längs fingrarna, z ut ur handflatan, x tvärs över. */
function handsak(typ) {
  const g = new THREE.Group();
  if (typ === 'mobil') {
    // Mobilen sticker upp ovanför fingrarna, så att baksidan syns framifrån.
    const m = lada([0.036, 0.074, 0.005], 0.006, toon('#f2485b'), 0.004); m.position.set(0, 0.125, 0.02); g.add(m);
    const s = lada([0.031, 0.068, 0.001], 0.001, new THREE.MeshBasicMaterial({ color: '#d7efff' })); s.position.set(0, 0.125, 0.0262); g.add(s);
    const k = boll([0.008, 0.008, 0.003], toon('#22222c')); k.position.set(-0.018, 0.175, 0.0135); g.add(k);
  } else if (typ === 'hantel') {
    const st = cyl(0.01, 0.17, '#aab0bd', 0.003); st.rotation.z = Math.PI / 2; st.position.set(0, 0.05, 0.03); g.add(st);
    for (const x of [-0.085, 0.085]) { const v = cyl(0.045, 0.04, '#2b2b36'); v.rotation.z = Math.PI / 2; v.position.set(x, 0.05, 0.03); g.add(v); }
  } else if (typ === 'mugg') {
    const m = cyl(0.03, 0.08, '#fff3ea'); m.rotation.z = Math.PI / 2; m.position.set(0, 0.05, 0.043); g.add(m);
  } else if (typ === 'klocka') {
    const b = lada([0.03, 0.011, 0.021], 0.008, toon('#22222c'), 0.003); b.position.set(0, -0.03, 0); g.add(b);
    const u = cyl(0.017, 0.008, '#fff3ea', 0.003); u.rotation.x = Math.PI / 2; u.position.set(0, -0.03, -0.023); g.add(u);
  } else throw new Error('Okänd sak i handen: ' + typ);
  return g;
}
function horlurar(farg = '#f2485b') {
  const g = new THREE.Group(), mat = toon('#2b2b36');
  const bage = new THREE.Mesh(new THREE.TorusGeometry(0.109, 0.008, 8, 28, Math.PI), mat); bage.position.set(0, 0.004, -0.004); g.add(bage);
  for (const s of [-1, 1]) { const k = boll([0.02, 0.036, 0.032], toon(farg), 0.004); k.position.set(s * 0.104, -0.012, -0.004); g.add(k); }
  return g;
}

/** Det äldre formatet, en lista rader { t, A, B }, som ett spår per figur. */
function franNycklar(rader) {
  const ut = { A: [], B: [] };
  for (const r of rader) for (const id of ['A', 'B']) if (r[id]) ut[id].push([r.t, r[id]]);
  return ut;
}

/** Figurens läge vid tiden t: värdena mellan två nycklar, och nycklarna själva. */
function lageVid(p, t) {
  const N = p.nycklar;
  let i = 1; while (i < N.length - 1 && t > N[i].t) i++;
  const a = N[i - 1], b = N[i], k = MJUK.io(Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)))), st = {};
  for (const n of TAL) st[n] = lerpN(a[n], b[n], k);
  return { st, a, b, k };
}
const sammaLage = (a, b) => TAL.every((n) => Math.abs(a[n] - b[n]) < 1e-6) && a.mun === b.mun && JSON.stringify([a.nar, a.bort]) === JSON.stringify([b.nar, b.bort]);
const mjuktSteg = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const TONA = 0.35;
const minne = new Map();   // lagda spår per scen, läge och figurer
/** Hur mycket plats figuren tar mot den andra, i meter: bred när den står vänd mot kameran, smal när den står vänd mot den andra. */
const plats = (p, k) => { const sk = p.f.L.skala, v = rad(k.vand); return Math.hypot((Math.abs(p.f.L.figur.lage.vila[0]) + 0.065) * sk * Math.cos(v), 0.14 * sk * Math.sin(v)) + Math.max(0, rad(k.lut)) * 0.5 * sk; };   // sekunder som klippet tonar in och ut när slutet inte går ihop med början

function stallGrupp(f, s, st, sitter) {
  // Stående figurer har fötterna på samma golv, sittande har höften på samma höjd.
  const bas = sitter ? HOFT * (1 - f.L.skala) : GOLV - f.golv;
  f.yttre.position.set(s * st.x, HOFT + bas + st.y, st.z);
  f.yttre.rotation.z = -s * rad(st.lut);
  f.inre.position.y = -HOFT;
  f.inre.rotation.y = s * rad(st.vand);
  f.yttre.updateMatrixWorld(true);
}

export class Scen3d {
  constructor(duk) {
    this.duk = duk;
    this.r = new THREE.WebGLRenderer({ canvas: duk, antialias: true, alpha: true });
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.varld = new THREE.Scene();
    this.kamera = new THREE.PerspectiveCamera(21, 1, 0.5, 14);
    this.varld.add(new THREE.HemisphereLight(0xfff6ee, 0xd0a8a0, 1.5));
    const sol = new THREE.DirectionalLight(0xfff4e6, 2.3); sol.position.set(-0.9, 2, 3.4); sol.castShadow = true;
    sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -1.1, right: 1.1, top: 1, bottom: -1, near: 1.5, far: 6 });
    sol.shadow.normalBias = 0.014; sol.shadow.bias = -0.0015; sol.shadow.radius = 7; sol.shadow.intensity = 0.5;
    this.varld.add(sol);
    this.figurer = new Map();
  }

  /** Figuren ur minnet, eller nybyggd. De som användes senast sparas; behall är nycklarna som scenen behöver nu. */
  figur(namn, klader, behall) {
    const nyckel = namn + '/' + klader;
    let f = this.figurer.get(nyckel);
    if (f) this.figurer.delete(nyckel);
    else f = nyFigur(namn, klader);
    this.figurer.set(nyckel, f);
    for (const [k, g] of this.figurer) {
      if (this.figurer.size <= 10) break;
      if (!behall.includes(k)) { frigor(g.yttre); this.figurer.delete(k); }
    }
    return f;
  }

  /** Byt scen: bygg spåren för figurerna och ställ fram rekvisitan. lage är 'kids' eller 'vuxen'. */
  visa(scen, lage = 'vuxen') {
    const sc = losScen(scen, lage);
    if (this.saker) { this.varld.remove(this.saker); frigor(this.saker); }
    for (const p of this.par || []) { this.varld.remove(p.f.yttre); for (const t of p.tillbehor) { t.parent.remove(t); frigor(t); } }
    this.scen = sc;
    const sidor = sc.sidor || [1, -1, -1];
    const klader = sc.klader || 'vardag', behall = sc.vem.map((n) => n + '/' + klader);
    this.par = sc.vem.map((namn, i) => ({ f: this.figur(namn, klader, behall), s: sidor[i], id: 'ABC'[i], tillbehor: [] }));
    for (const p of this.par) this.varld.add(p.f.yttre);
    this.saker = rekvisita(sc.saker || []); this.varld.add(this.saker);

    // Är scenen redan lagd för de här figurerna används spåren igen.
    const nyckel = [sc.id, lage, sc.vem.join('+'), klader].join('/'), sparad = minne.get(nyckel);
    if (sparad) {
      this.par.forEach((p, i) => { p.nycklar = sparad.nycklar[i]; p.spar = sparad.spar[i]; p.narH = sparad.narH[i]; });
      this.sluten = sparad.sluten; this.utokad = sparad.utokad; this.jobb = []; this.noll = null; this.sakerIHand();
      return;
    }
    // Alla tider där någon har en nyckel. Varje figur ärver sitt eget förra läge.
    const spar = sc.spar || franNycklar(sc.nycklar), tider = [...new Set(Object.values(spar).flat().map((r) => r[0]))].sort((a, b) => a - b).concat(sc.tid);
    const sist = tider.length - 1;
    for (const p of this.par) {
      let nu = { ...VILA, mun: 'vila', nar: null, bort: null };
      const egna = new Map((spar[p.id] || []).map(([t, v]) => [t, v]));
      p.nycklar = tider.map((t) => { nu = { ...nu, ...(egna.get(t) || {}) }; return { ...nu, t }; });
      for (const k of p.nycklar) if (!MUN[k.mun]) throw new Error(`${sc.id}: okänd mun ${k.mun}`);
    }
    // Slutar alla som de började går klippet runt utan skarv. Annars ligger sista läget kvar till slutet, och klippet tonar ut och in.
    this.sluten = this.par.every((p) => sammaLage(p.nycklar[0], p.nycklar[sist - 1]));
    for (const p of this.par) p.nycklar[sist] = { ...p.nycklar[this.sluten ? 0 : sist - 1], t: sc.tid };
    // Två kroppar får inte stå i varandra: figurer som står för nära flyttas isär tills de nuddar varandra.
    this.utokad = 0;
    tider.forEach((_, i) => {
      for (let varv = 0; varv < 2; varv++) for (const p of this.par) for (const q of this.par) {
        const a = p.nycklar[i], b = q.nycklar[i], xa = p.s * a.x, xb = q.s * b.x;
        if (p.id >= q.id || Math.abs(a.z - b.z) > 0.25) continue;
        const brist = plats(p, a) + plats(q, b) - Math.abs(xa - xb);
        if (brist < 0.004) continue;
        const hall = xa <= xb ? -1 : 1;
        a.x += p.s * hall * brist / 2; b.x -= q.s * hall * brist / 2; this.utokad = Math.max(this.utokad, brist);
      }
    });
    // «nar» är handen närmast kameran. Men ligger båda händerna på ett bord och armarna då skulle gå i kors byter de plats
    // i den nyckeln, så att varje hand tar platsen på sin egen sida. Den som håller något i handen byter inte.
    for (const p of this.par) {
      p.narH = p.s > 0;
      const haller = Object.keys((sc.haller || {})[p.id] || {}).length > 0;
      p.byt = tider.map((_, i) => {
        const k = p.nycklar[i];
        if (haller || !(k.nar && k.bort && k.nar.pa && k.bort.pa)) return false;
        stallGrupp(p.f, p.s, k, sc.sitter);
        // Sett från kameran: ligger nar-handens plats på andra sidan om bort-handens än vad axlarna gör, går armarna i kors.
        const ax = (namn) => p.f.inre.localToWorld(new THREE.Vector3(...p.f.L.figur.axel[namn])).x;
        const axlar = ax(p.narH ? 'H' : 'V') - ax(p.narH ? 'V' : 'H'), platser = (k.nar.pa[0] - k.bort.pa[0]) * p.s;
        return axlar * platser < 0 && Math.abs(platser) > 0.01;
      });
    }
    this.sakerIHand();
    // Nyckelposerna för varje hand, med alla figurer på plats vid nyckeltiden.
    const poser = new Map(this.par.map((p) => [p, { H: [], V: [] }]));
    tider.forEach((_, i) => {
      for (const p of this.par) stallGrupp(p.f, p.s, p.nycklar[i], sc.sitter);
      for (const p of this.par) {
        const k = p.nycklar[i], narH = p.narH !== p.byt[i];
        poser.get(p)[narH ? 'H' : 'V'].push(this.hand(p, k.nar, narH ? 1 : -1, k.t, true));
        poser.get(p)[narH ? 'V' : 'H'].push(this.hand(p, k.bort, narH ? -1 : 1, k.t, false));
      }
    });
    // Spåren läggs en arm i taget (bana.js). Varje arm går runt den egna kroppen, de andras kroppar och de andra armarna.
    // Första varvet känner bara till de armar som redan är lagda. Andra varvet lägger om varje arm med alla de andra på plats.
    const armar = this.par.flatMap((p) => [['H', 1], ['V', -1]].map(([namn, sida]) => ({ p, namn, sida, spar: null })));
    for (const p of this.par) p.spar = {};
    const lagg = (a) => () => {
      a.spar = a.p.spar[a.namn] = byggSpar(poser.get(a.p)[a.namn], a.sida, { K: a.p.f.L.kropp, fig: a.p.f.L.figur }, (t, kontakt) => this.hinder(a.p, t, armar.filter((b) => b !== a && b.spar && (!kontakt || b.p === a.p)), kontakt));
    };
    this.jobb = armar.map(lagg).concat(armar.slice(0, -1).map(lagg));
    this.jobb.push(() => { if (minne.size > 16) minne.delete(minne.keys().next().value); minne.set(nyckel, { nycklar: this.par.map((p) => p.nycklar), spar: this.par.map((p) => p.spar), narH: this.par.map((p) => p.narH), sluten: this.sluten, utokad: this.utokad }); });
    this.noll = null;
    if (!this.stegvis) this.byggKlart();
  }

  /** Sätt sakerna i händerna och på huvudet. narH säger om handen närmast kameran är figurens högra. */
  sakerIHand() {
    for (const p of this.par) {
      for (const [vilken, typ] of Object.entries((this.scen.haller || {})[p.id] || {})) {
        const arm = (vilken === 'nar') === p.narH ? p.f.H : p.f.V, sak = handsak(typ);
        arm.flata.add(sak); p.tillbehor.push(sak);
      }
      if ((this.scen.huvud || {})[p.id]) { const l = horlurar(); p.f.huvud.grupp.add(l); p.tillbehor.push(l); }
    }
  }

  /** Lägg alla spår som återstår, på en gång. */
  byggKlart() { while (this.jobb.length) this.jobb.shift()(); }

  /** Figuren p:s kropp som hinder vid tiden t: måtten, och huvudet så som det är vänt just då. */
  kropp(p, t) {
    const fig = p.f.L.figur, st = lageVid(p, t).st, hv = new THREE.Object3D();
    stallHuvud(hv, { nick: rad(st.nick + st.nickar * 5), vrid: p.s * rad(st.mot), luta: -p.s * rad(st.sne), fram: st.fram }, fig);
    hv.updateMatrix();
    const inv = hv.matrix.clone().invert(), q = new THREE.Quaternion().setFromRotationMatrix(hv.matrix);
    return { K: p.f.L.kropp, fig, huvud: {
      till: (P) => { const v = new THREE.Vector3(P[0], P[1], P[2]).applyMatrix4(inv); return [v.x, v.y, v.z]; },
      fran: (n) => { const v = new THREE.Vector3(n[0], n[1], n[2]).applyQuaternion(q); return [v.x, v.y, v.z]; } } };
  }

  /** Ställ alla figurer på sin plats vid tiden t (bara plats, vändning och lutning). */
  placera(t) { for (const p of this.par) stallGrupp(p.f, p.s, lageVid(p, t).st, this.scen.sitter); }

  /**
   * Det som är i vägen för figuren p:s arm vid tiden t, som en funktion djup(P, bara) i p:s egna koordinater:
   * den egna kroppen, de andras kroppar och armarna i lagda. Svaret är { d, n }: djupet och hållet ut. Med bara = true ges bara d.
   * kontakt: posen är lagd mot en annan figur och står som den är skriven. Då räknas bara den egna kroppen och den egna andra armen.
   */
  hinder(p, t, lagda, kontakt) {
    const kr = this.kropp(p, t), sp = p.f.L.skala, andra = kontakt ? [] : this.par.filter((q) => q !== p), krAndra = new Map(andra.map((q) => [q, this.kropp(q, t)]));
    if (this.par.length > 1) this.placera(t);
    const tillP = (q, P) => { if (q === p) return P; const v = p.f.inre.worldToLocal(q.f.inre.localToWorld(new THREE.Vector3(P[0], P[1], P[2]))); return [v.x, v.y, v.z]; };
    const kapslar = [];
    for (const a of lagda) {
      const q = a.p, fig = q.f.L.figur, pose = poseVid(a.spar, t), Sx = axelpunkt(fig, a.sida), k = q.f.L.skala / sp, aR = q.f.L.kropp.armR;
      const { E, W } = armbage(Sx, pose.W, a.sida, armVid(a.spar, t, Sx, a.sida, fig, poseVid).phi, fig);
      kapslar.push({ A: tillP(q, V.lerp(Sx, E, 0.35)), B: tillP(q, E), r: 0.05 * aR * k }, { A: tillP(q, E), B: tillP(q, W), r: 0.042 * aR * k },
        { A: tillP(q, W), B: tillP(q, V.mad(W, pose.d, 0.11 * fig.handskala)), r: 0.02 * fig.handskala * k });
    }
    const djup = (P, bara) => {
      let b = bara ? { d: djupSnabb(kr, P) } : djupKropp(kr, P);
      for (const k of kapslar) {
        const h = djupKapsel(k, P);
        if (h.d > b.d) b = { d: h.d, n: bara ? null : V.norm(V.add(V.norm(V.sub(P, h.C)), [0, 0, 0.35])) };   // helst framför den andra armen
      }
      if (andra.length) {
        const v = p.f.inre.localToWorld(new THREE.Vector3(P[0], P[1], P[2]));
        for (const q of andra) {
          const l = q.f.inre.worldToLocal(v.clone()), L = [l.x, l.y, l.z], krq = krAndra.get(q), k = q.f.L.skala / sp;
          if (bara) { const d = djupSnabb(krq, L) * k; if (d > b.d) b = { d }; continue; }
          const h = djupKropp(krq, L, true);
          if (h.d * k > b.d) b = { d: h.d * k, n: V.norm(V.sub(tillP(q, V.mad(L, h.n, 0.05)), P)) };
        }
      }
      return b;
    };
    return djup;
  }

  /** En handpose ur { pa | lage | hos, ut, d, n, form, mitt } till figurens egna koordinater. */
  hand(p, h, sida, t, arNar) {
    const fig = p.f.L.figur;
    if (!h) { const v = vilaPose(sida, fig); return { t, ...v, ...bekvam(v, sida, 0, fig), form: v.form, mjuk: 'io' }; }
    const inre = p.f.inre, varld = (v) => new THREE.Vector3(v[0] * p.s, v[1], v[2]);
    const lokal = (v) => { const q = inre.getWorldQuaternion(new THREE.Quaternion()).invert(), u = varld(v).applyQuaternion(q); return [u.x, u.y, u.z]; };
    // En hand mot det egna huvudet kan följa huvudet (medHuvud): då är ut, d och n skrivna som om figuren såg rakt mot kameran,
    // och vrids med kroppen och huvudet. Så ligger handflatan mot pannan eller munnen också när huvudet är vänt mot den andra.
    if (h.medHuvud && h.lage && !h.hos) {
      const st = lageVid(p, t).st, hv = new THREE.Object3D(), h0 = new THREE.Object3D();
      stallHuvud(hv, { nick: rad(st.nick + st.nickar * 5), vrid: p.s * rad(st.mot), luta: -p.s * rad(st.sne), fram: st.fram }, fig); hv.updateMatrix();
      stallHuvud(h0, { nick: 0, vrid: 0, luta: 0, fram: 0 }, fig); h0.updateMatrix();
      const rel = hv.matrix.clone().multiply(h0.matrix.clone().invert()), q = new THREE.Quaternion().setFromRotationMatrix(rel);
      const med = (v) => { const u = new THREE.Vector3(v[0] * p.s, v[1], v[2]).applyQuaternion(q); return [u.x, u.y, u.z]; };
      if (!fig.lage[h.lage]) throw new Error('Okänt läge: ' + h.lage);
      const l = fig.lage[h.lage].slice(), ut = h.ut || [0, 0, 0]; l[0] *= sida;
      const P = new THREE.Vector3(l[0] + ut[0] * p.s, l[1] + ut[1], l[2] + ut[2]).applyMatrix4(rel);
      const [d, n] = ortho(med(V.norm(h.d)), med(V.norm(h.n)));
      const pose = { W: V.mad([P.x, P.y, P.z], d, -(h.mitt == null ? 0.09 : h.mitt)), d, n, form: handform(h.form || 'avslappnad') };
      return { t, ...bekvam(pose, sida, h.bekvam || 0, fig), form: pose.form, mjuk: 'io', kontakt: false };
    }
    let punkt;
    if (h.pa) punkt = varld(h.pa);
    else {
      const agare = h.hos ? this.par.find((q) => (h.av ? q.id === h.av : q !== p && q.id !== 'C')) || this.par.find((q) => q !== p) : p, namn = h.hos || h.lage;
      if (!agare.f.L.figur.lage[namn]) throw new Error('Okänt läge: ' + namn);
      const l = agare.f.L.figur.lage[namn].slice();
      if (h.sida) l[0] = Math.abs(l[0]) * h.sida * agare.s; else if (h.lage) l[0] *= sida;
      punkt = agare.f.inre.localToWorld(new THREE.Vector3(...l));
      if (h.ut) punkt.add(varld(h.ut));
      // En fri, pratande hand: den närmast kameran hålls på sin sida och den bortre lite närmare den andra, så att de inte täcker varandra.
      if (h.fri) punkt.add(varld([arNar ? -0.05 : 0.07, arNar ? 0 : -0.03, 0]));
    }
    const [d, n] = ortho(lokal(V.norm(h.d)), lokal(V.norm(h.n)));
    const lp = inre.worldToLocal(punkt.clone());
    const W = V.mad([lp.x, lp.y, lp.z], d, -(h.mitt == null ? 0.09 : h.mitt));
    const pose = { W, d, n, form: handform(h.form || 'avslappnad') };
    return { t, ...bekvam(pose, sida, h.bekvam || 0, fig), form: pose.form, mjuk: 'io', kontakt: !!h.hos };
  }

  storlek() {
    const b = this.duk.clientWidth, h = this.duk.clientHeight;
    if (!b || !h || (b === this.b && h === this.h)) return;
    this.b = b; this.h = h;
    this.r.setPixelRatio(Math.min(2, globalThis.devicePixelRatio || 1)); this.r.setSize(b, h, false);
    this.kamera.aspect = b / h;
  }

  rita(tid) {
    if (!this.scen) return;
    this.storlek();
    // Spåren läggs några millisekunder i taget, så att sidan inte hackar. Klippet börjar när de är klara.
    if (this.jobb.length) {
      const slut = performance.now() + 10;
      do this.jobb.shift()(); while (this.jobb.length && performance.now() < slut);
      if (this.jobb.length) { if (this.ton !== 0) { this.ton = 0; this.duk.style.opacity = 0; } return; }
    }
    if (this.noll == null) this.noll = this.stegvis ? tid : 0;
    tid = Math.max(0, tid - this.noll);
    const t = tid % this.scen.tid;
    this.par.forEach((p, nr) => {
      const { st, a, b, k } = lageVid(p, t);
      const andas = Math.sin(tid * 1.9 + nr * 1.3), fnitter = st.skrattar * (0.5 + 0.5 * Math.sin(tid * 26 + nr));
      st.lut += andas * 0.25;
      st.nick += st.nickar * 11 * Math.max(0, Math.sin(tid * 7.5 + nr)) + fnitter * 3;
      st.mot += st.skakar * 13 * Math.sin(tid * 8 + nr);
      const { f, s } = p, fig = f.L.figur;
      stallGrupp(f, s, st, this.scen.sitter);
      const kl = { luta: 0, vrid: s * rad(st.vrid), axlar: Math.min(1, st.axlar + 0.04 + 0.04 * andas + fnitter * 0.3) };
      stallOverkropp([f.kropp.ov, f.fast], kl, fig);
      p.nu = { H: armVid(p.spar.H, t, kroppAxel(1, kl, fig), 1, fig, poseVid), V: armVid(p.spar.V, t, kroppAxel(-1, kl, fig), -1, fig, poseVid), kl };   // det som ritas just nu: kontroll.js mäter på det
      stallArm(f.H, p.nu.H, 1, kl, fig);
      stallArm(f.V, p.nu.V, -1, kl, fig);
      const bl = (tid + nr * 1.7) % 4.1, blink = bl < 0.16 ? Math.sin(Math.PI * bl / 0.16) : 0;
      stallOgon(f.huvud.ansikte, { x: s * st.bx, y: st.by }, 0, Math.max(Math.min(0.68, st.lock * 1.5), blink), f.L.ansikte.oga);
      stallBryn(f.huvud.ansikte, st.bryn, st.ihop);
      stallHuvud(f.huvud.grupp, { nick: rad(st.nick), vrid: s * rad(st.mot), luta: -s * rad(st.sne), fram: st.fram }, fig);
      undanVidHuvud(f.huvud.grupp, null);
      const ma = MUN[a.mun], mb = MUN[b.mun], m = {}, tal = st.pratar * (0.5 + 0.5 * Math.sin(tid * 13 + nr * 2) * Math.sin(tid * 4.3));
      for (const n in ma) m[n] = lerpN(lerpN(ma[n], mb[n], k), MUN.prat[n], tal);
      stallMun(f.huvud.ansikte, m);
      for (const c of f.kinder) c.material.opacity = st.rod;
    });
    const laga = this.saker.getObjectByName('laga'); if (laga) laga.scale.y = 1 + 0.12 * Math.sin(tid * 9);
    // Kameran: scenens ruta (bredd × hojd kring höjden y) ska få plats i den del av duken som är fri.
    // marginal säger hur många bildpunkter upptill och nedtill som täcks av skylt, knapp och blad.
    const { bredd: b0 = 1.04, hojd: h0 = 0.98, y: y0 = 0.1 } = this.scen.bild || {}, D = 3.6, hojd = h0 + 0.04, bredd = b0 + (this.utokad || 0) * 1.15;
    const px = this.h || 1, m = this.marginal || {}, topp = Math.min(0.4, (m.topp || 0) / px), botten = Math.min(0.3, (m.botten || 0) / px);
    const syn = Math.max(hojd / (1 - topp - botten), bredd / this.kamera.aspect), over = syn * (1 - topp - botten) - hojd;
    const y = y0 + hojd / 2 + syn * topp + over / 2 - syn / 2;
    this.kamera.fov = 2 * Math.atan(syn / 2 / D) * 180 / Math.PI;
    this.kamera.position.set(0, y + 0.22, D); this.kamera.lookAt(0, y, 0); this.kamera.updateProjectionMatrix();
    const ton = this.sluten || this.utanToning ? 1 : mjuktSteg(Math.min(t, this.scen.tid - t) / TONA);
    if (ton !== this.ton) { this.ton = ton; this.duk.style.opacity = ton; }
    if (!this.utanBild) this.r.render(this.varld, this.kamera);
  }
}

/* ------------------------------------------------------------------ rekvisita */
function rekvisita(lista) {
  const g = new THREE.Group(), VIT = '#fff3ea';
  const satt = (o, x, y, z) => { o.position.set(x, y, z); g.add(o); return o; };
  const skiva = (r, h, farg, x, y, z) => satt(cyl(r, h, farg), x, y, z);
  const glas = (x, y, z, farg) => {
    skiva(0.028, 0.005, VIT, x, y + 0.003, z);
    g.add(mellan([x, y, z], [x, y + 0.07, z], 0.004, 0.004, toon(VIT), 0.002));
    satt(boll([0.034, 0.042, 0.034], toon(farg), 0.0035), x, y + 0.105, z);
  };
  const kon = (r, h, farg, x, y, z) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 20), toon(farg));
    m.add(new THREE.Mesh(new THREE.ConeGeometry(r + 0.012, h + 0.02, 20), new THREE.MeshBasicMaterial({ color: '#120e1a', side: THREE.BackSide })));
    return satt(m, x, y, z);
  };
  const gor = {
    bord: ({ y = -0.27, z = 0.26, farg = '#5b1f2b', sida = '#3b0f1c' }) => { satt(lada([1.6, 0.022, 0.17], 0.012, toon(farg), 0.004), 0, y, z); satt(lada([1.6, 0.5, 0.185], 0.01, toon(sida), 0.004), 0, y - 0.52, z); },
    glas: ({ x, y = -0.248, z = 0.3, farg = '#8d1230' }) => glas(x, y, z, farg),
    ljus: ({ x, y = -0.248, z = 0.3 }) => {
      g.add(mellan([x, y, z], [x, y + 0.075, z], 0.017, 0.017, toon(VIT), 0.003));
      const l = satt(boll([0.009, 0.02, 0.009], new THREE.MeshBasicMaterial({ color: '#ffd25e' }), 0.002), x, y + 0.108, z); l.name = 'laga';
    },
    tallrikar: ({ x, y = -0.248, z = 0.3 }) => { for (let i = 0; i < 5; i++) skiva(0.085, 0.01, VIT, x, y + 0.008 + i * 0.018, z); },
    tallrik: ({ x, y, z }) => { skiva(0.095, 0.012, VIT, x, y, z).rotation.x = 1.45; const m = skiva(0.06, 0.012, '#ffdccb', x, y, z + 0.006); m.rotation.x = 1.45; m.children[0].visible = false; },
    mat: ({ x, y = -0.244, z = 0.3, farg = '#e9a23b' }) => { skiva(0.085, 0.008, VIT, x, y, z); satt(boll([0.05, 0.018, 0.04], toon(farg), 0.003), x, y + 0.012, z); },
    mugg: ({ x, y = -0.248, z = 0.3, farg = VIT }) => skiva(0.03, 0.075, farg, x, y + 0.04, z),
    mobil: ({ x, y = -0.244, z = 0.32 }) => satt(lada([0.024, 0.004, 0.045], 0.004, toon('#22222c'), 0.003), x, y, z),
    skarm: ({ x = 0, y = -0.248, z = 0.3 }) => {   // bärbar dator, sedd bakifrån
      satt(lada([0.15, 0.006, 0.1], 0.005, toon('#aab0bd'), 0.004), x, y + 0.006, z);
      const lock = satt(lada([0.15, 0.1, 0.006], 0.005, toon('#c9ced8'), 0.004), x, y + 0.105, z + 0.11); lock.rotation.x = 0.2;
      satt(boll([0.016, 0.016, 0.003], toon('#8d93a1')), x, y + 0.11, z + 0.119);
    },
    tavla: ({ x = 0, y = 0.34, b = 0.62 }) => {    // whiteboard bakom figurerna
      satt(lada([b, 0.3, 0.012], 0.01, toon('#fdfdfb'), 0.006), x, y, -0.42);
      const rita = (a, c, farg) => g.add(mellan([x + a[0], y + a[1], -0.4], [x + c[0], y + c[1], -0.4], 0.007, 0.007, new THREE.MeshBasicMaterial({ color: farg })));
      rita([-0.5 * b, -0.18], [-0.2 * b, -0.02], '#f2485b'); rita([-0.2 * b, -0.02], [0.1 * b, -0.1], '#f2485b'); rita([0.1 * b, -0.1], [0.55 * b, 0.17], '#f2485b');
      rita([-0.6 * b, 0.2], [-0.1 * b, 0.2], '#34467d'); rita([-0.6 * b, 0.14], [-0.3 * b, 0.14], '#34467d');
    },
    spegel: ({ x = 0, b = 0.5 }) => { satt(lada([b + 0.03, 0.62, 0.012], 0.012, toon('#3d3d49'), 0.006), x, 0.12, -0.44); satt(lada([b, 0.59, 0.012], 0.01, toon('#e8f6ff')), x, 0.12, -0.43); },
    rack: ({ y = -0.4, z = -0.32 }) => {           // hantelställ bakom figurerna
      satt(lada([1.6, 0.02, 0.09], 0.012, toon('#3d3d49'), 0.004), 0, y, z);
      for (let i = -3; i <= 3; i++) { const r = 0.04 + 0.006 * Math.abs(i); for (const dx of [-0.05, 0.05]) { const v = skiva(r, 0.035, '#2b2b36', i * 0.24 + dx, y + 0.02 + r, z); v.rotation.z = Math.PI / 2; } }
    },
    soffa: ({ farg = '#34467d' }) => {             // ryggstöd bakom och armstöd vid sidorna; sitsen ligger under bild
      satt(lada([0.92, 0.22, 0.09], 0.07, toon(farg), 0.006), 0, -0.16, -0.3);
      satt(lada([0.92, 0.09, 0.26], 0.06, toon(farg), 0.006), 0, -0.56, -0.02);
      for (const s of [-1, 1]) satt(lada([0.09, 0.17, 0.27], 0.07, toon(farg), 0.006), s * 0.92, -0.36, -0.03);
    },
    gran: ({ x = 0.62, y = -0.3, z = -0.4 }) => {
      satt(cyl(0.035, 0.2, '#6b4a33'), x, y - 0.3, z);
      [[0.3, 0.42, 0], [0.24, 0.36, 0.26], [0.17, 0.3, 0.5]].forEach(([r, h, dy]) => kon(r, h, '#2f6b5e', x, y + dy, z));
      satt(boll(0.035, new THREE.MeshBasicMaterial({ color: '#ffd25e' }), 0.005), x, y + 0.69, z);
      [[-0.13, 0.02, '#f2485b'], [0.1, 0.12, '#ffd25e'], [-0.06, 0.3, '#74bfff'], [0.07, 0.43, '#f2485b'], [0.15, -0.08, '#74bfff']].forEach(([dx, dy, f]) => satt(boll(0.024, toon(f), 0.003), x + dx, y + dy, z + 0.2 - dy * 0.25));
    },
    paket: ({ x = 0, y = -0.19, z = 0.3, farg = '#f2485b', band = '#ffd25e', s = 1 }) => {
      satt(lada([0.075 * s, 0.055 * s, 0.075 * s], 0.008, toon(farg), 0.004), x, y, z);
      satt(lada([0.078 * s, 0.057 * s, 0.014], 0.004, toon(band)), x, y, z); satt(lada([0.014, 0.057 * s, 0.078 * s], 0.004, toon(band)), x, y, z);
      for (const d of [-1, 1]) satt(boll([0.022, 0.014, 0.012], toon(band), 0.003), x + d * 0.02, y + 0.065 * s, z);
    },
    skap: ({ farg = '#74bfff' }) => {              // skolans skåp
      for (let i = -2; i <= 2; i++) {
        satt(lada([0.2, 0.62, 0.02], 0.012, toon(farg), 0.006), i * 0.42, 0.14, -0.42);
        for (let j = 0; j < 3; j++) satt(lada([0.09, 0.006, 0.004], 0.003, toon('#120e1a')), i * 0.42, 0.56 - j * 0.035, -0.395);
        satt(boll(0.014, toon('#ffd25e'), 0.003), i * 0.42 + 0.13, 0.12, -0.39);
      }
    },
    boll: ({ x = 0, y = -0.4, z = 0.2, r = 0.085, farg = VIT }) => { satt(boll(r, toon(farg), 0.006), x, y, z); satt(boll(r * 0.36, toon('#22222c')), x - r * 0.2, y + r * 0.25, z + r * 0.76); },
    mal: ({ x = 0 }) => {                          // fotbollsmål bakom
      const stolpe = (a, c) => g.add(mellan(a, c, 0.022, 0.022, toon(VIT), 0.006));
      stolpe([x - 0.75, -0.6, -0.5], [x - 0.75, 0.62, -0.5]); stolpe([x + 0.75, -0.6, -0.5], [x + 0.75, 0.62, -0.5]); stolpe([x - 0.75, 0.62, -0.5], [x + 0.75, 0.62, -0.5]);
    },
    burk: ({ x = 0, y = -0.248, z = 0.3 }) => { skiva(0.06, 0.12, '#e9a23b', x, y + 0.06, z); skiva(0.064, 0.02, '#8a5a2b', x, y + 0.128, z); },
    hiss: () => {
      for (const s of [-1, 1]) satt(lada([0.42, 1.2, 0.02], 0.01, toon('#ff9b86'), 0.005), s * 0.43, 0, -0.42);
      satt(lada([0.1, 0.035, 0.01], 0.01, toon('#3b0f1c'), 0.003), 0, 0.68, -0.36);
    },
  };
  for (const [typ, val = {}] of lista) { if (!gor[typ]) throw new Error('Okänd rekvisita: ' + typ); gor[typ](val); }
  return g;
}
