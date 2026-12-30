/* Spelets logik utan skärm: vilka kort som finns i ett läge, hur en kortlek blandas och vem som får poäng. */
import { SCENER, scenMed } from './scener.js';
import { losScen } from './roller.js';
import { AMNEN, FAKTA, FAKTAKORT, CHARADER, VEM, UTMANINGAR, JAG, PRATA, REGLER } from './kort.js';

export const LANGDER = [['Kort', 8], ['Lagom', 12], ['Lång', 18]];
export const SORTNAMN = { scen: 'Tolka', fakta: 'Vad säger forskningen?', charad: 'Charad', vem: 'Vem i rummet?', utmaning: 'Utmaning', jag: 'Gissa mig', prata: 'Prata om' };

/** Ämnena i ett läge, som [id, ämne]. */
export const amnenFor = (lage) => Object.entries(AMNEN).filter(([, a]) => a.lage.includes(lage));
/** Scenerna som är egna tolkningskort i läget, så som de visas där. */
export const tolkningsscener = (lage) => SCENER.filter((s) => (s.kort || s.lage).includes(lage)).map((s) => losScen(s, lage));
/** Faktatexten för läget, eller null. */
export const faktatext = (id, lage) => (FAKTA[id] ? { ...FAKTA[id], text: (lage === 'kids' && FAKTA[id].kids) || FAKTA[id].text } : null);

/** En slumpgenerator med frö, för test och omspel. */
export function slumpare(fro) {
  let a = fro >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function blanda(l, slump) {
  const ut = l.slice();
  for (let i = ut.length - 1; i > 0; i--) { const j = Math.floor(slump() * (i + 1)); [ut[i], ut[j]] = [ut[j], ut[i]]; }
  return ut;
}

const MONSTER = ['scen', 'scen', 'aktiv', 'fakta', 'scen', 'aktiv', 'scen', 'fakta', 'scen', 'aktiv'];

/**
 * En kortlek för en match: en lista kortreferenser { typ, id, ... }. Kort man inte har sett nyligen (sedda) kommer först.
 * Bara kort som får finnas i läget och hör till de valda ämnena kommer med. Samma fakta visas inte två gånger.
 * anonym: spelarna har inga namn, så inga kort som pekar ut någon tas med.
 */
export function byggLek({ lage, amnen, antal, antalSpelare, anonym = false, slump = Math.random, sedda = [] }) {
  const ok = (k) => k.lage.includes(lage) && (k.amne === 'alla' || amnen.includes(k.amne));
  const ny = (l) => { const b = blanda(l, slump); return b.filter((k) => !sedda.includes(k.id)).concat(b.filter((k) => sedda.includes(k.id))); };
  // Scenerna varvas mellan ämnena, så att inget ämne tar över.
  const perAmne = new Map();
  for (const s of ny(tolkningsscener(lage).filter((s) => amnen.includes(s.amne)))) perAmne.set(s.amne, (perAmne.get(s.amne) || []).concat(s));
  const scener = [], hogar = blanda([...perAmne.values()], slump);
  for (let i = 0; hogar.some((h) => h.length > i); i++) for (const h of hogar) if (h[i]) scener.push(h[i]);
  // Utan namn (anonym) kommer inga kort med som pekar ut någon: varken utmaningar eller Vem i rummet.
  // Prova-kort för hela bordet pekar inte ut någon, så de får vara med.
  const ko = { fakta: ny(FAKTAKORT.filter(ok)), charad: ny(CHARADER.filter(ok)), utmaning: ny(UTMANINGAR.filter((k) => ok(k) && (!anonym || (k.prova && k.antal === 'alla')))),
    vem: antalSpelare >= 3 && !anonym ? ny(VEM.filter(ok)) : [], jag: ny(JAG.filter(ok)), prata: ny(PRATA.filter(ok)) };
  const aktiva = ['charad', 'jag', 'prata', 'vem', 'utmaning', 'jag', 'charad', 'prata', 'vem', 'jag', 'utmaning', 'prata'];
  const anim = (id) => { const s = scenMed(id); return s.anim || s.id; }, animTagna = new Set();
  const lek = [], faktaTagna = new Set(), scenTagna = new Set();
  let aktivNr = 0, aktor = Math.floor(slump() * antalSpelare);
  const taScen = () => {
    const i = scener.findIndex((s) => (!s.fakta || !faktaTagna.has(s.fakta)) && !animTagna.has(s.anim || s.id));   // samma rörelser bara en gång per match
    if (i < 0) return false;
    const [s] = scener.splice(i, 1);
    if (s.fakta) faktaTagna.add(s.fakta); scenTagna.add(s.id); animTagna.add(s.anim || s.id);
    lek.push({ typ: 'scen', id: s.id }); return true;
  };
  const taFakta = () => {
    const i = ko.fakta.findIndex((k) => !faktaTagna.has(k.fakta) && !animTagna.has(anim(k.scen[lage])));
    if (i < 0) return false;
    const [k] = ko.fakta.splice(i, 1); faktaTagna.add(k.fakta);
    lek.push({ typ: 'fakta', id: k.id }); return true;
  };
  const taAktiv = () => {
    for (let forsok = 0; forsok < aktiva.length; forsok++) {
      const typ = aktiva[aktivNr++ % aktiva.length], k = ko[typ].shift();
      if (!k) continue;
      if (typ === 'charad') lek.push({ typ, id: k.id, hemlig: Math.floor(slump() * 4), aktor: aktor++ % antalSpelare });
      else if (typ === 'utmaning') {
        const alla = [...Array(antalSpelare).keys()], forst = aktor++ % antalSpelare;
        const med = k.antal === 'alla' ? alla : k.antal === 1 ? [forst] : [forst, blanda(alla.filter((i) => i !== forst), slump)[0]];
        lek.push({ typ, id: k.id, med });
      } else if (typ === 'jag' || typ === 'prata') lek.push({ typ, id: k.id, aktor: anonym ? null : aktor++ % antalSpelare });   // huvudpersonen, eller den som börjar
      else lek.push({ typ, id: k.id });
      return true;
    }
    return false;
  };
  const ta = { scen: taScen, fakta: taFakta, aktiv: taAktiv };
  for (let i = 0; lek.length < antal && i < antal * 3; i++) {
    const vill = MONSTER[i % MONSTER.length];
    if (!ta[vill]()) { const annat = ['scen', 'aktiv', 'fakta'].find((t) => t !== vill && ta[t]()); if (!annat) break; }
  }
  return lek;
}

/** Kortet bakom en referens, med allt skärmen behöver. spelare är namnen. */
export function kortet(ref, lage, spelare) {
  const hitta = (lista) => { const k = lista.find((x) => x.id === ref.id); if (!k || !k.lage.includes(lage)) throw new Error(`Kortet ${ref.id} finns inte i läget ${lage}`); return k; };
  if (ref.typ === 'scen') {
    const s = losScen(scenMed(ref.id), lage);
    return { typ: 'scen', id: s.id, scenId: s.id, amne: s.amne, plats: s.plats, rubrik: s.rubrik, sort: s.typ, fraga: s.fraga, svar: s.svar, andar: s.andar, prata: s.prata, fakta: s.fakta || null, hjalp: !!s.hjalp };
  }
  if (ref.typ === 'fakta') {
    const k = hitta(FAKTAKORT), s = losScen(scenMed(k.scen[lage]), lage);
    return { typ: 'fakta', id: k.id, scenId: s.id, amne: s.amne, tema: k.amne, omrade: k.omrade || null, sort: 'val', fraga: k.fraga, svar: k.svar, ratt: k.ratt, fakta: k.fakta };
  }
  if (ref.typ === 'vem') {
    const k = hitta(VEM);
    return { typ: 'vem', id: k.id, scenId: 'd-publik', sort: 'vem', fraga: k.fraga };
  }
  if (ref.typ === 'charad') {
    const k = hitta(CHARADER);
    return { typ: 'charad', id: k.id, scenId: 'd-publik', rubrik: k.rubrik, uppdrag: k.uppdrag, hemlig: ref.hemlig, aktor: ref.aktor };
  }
  if (ref.typ === 'utmaning') {
    const k = hitta(UTMANINGAR), namn = ref.med.map((i) => spelare[i]);
    return { typ: 'utmaning', id: k.id, scenId: 'd-blick', namn: k.namn, text: k.text.replace(/\{([12])\}/g, (_, n) => namn[n - 1]), med: ref.med, tid: k.tid, avgor: k.avgor, alla: k.antal === 'alla', prova: !!k.prova, omrade: k.omrade || null, tema: k.amne };
  }
  if (ref.typ === 'jag') {   // aktor är huvudpersonen, eller null när alla svarar om sig själva
    const k = hitta(JAG);
    return { typ: 'jag', id: k.id, scenId: 'd-jag', tema: k.amne, sort: 'val', fraga: k.text, svar: k.svar, aktor: ref.aktor ?? null, omrade: k.omrade || null };
  }
  if (ref.typ === 'prata') {
    const k = hitta(PRATA);
    return { typ: 'prata', id: k.id, scenId: 'd-publik', tema: k.amne, fraga: k.text, forst: ref.aktor ?? null, omrade: k.omrade, regel: REGLER[k.omrade] || null };
  }
  throw new Error('Okänd korttyp: ' + ref.typ);
}

/**
 * Vilka spelare (platser i listan) får poäng för rösterna? Tolkning och Vem i rummet: de som svarat som flest, om minst två.
 * Skala: närmast snittet, eller båda om två spelare hamnar inom 15 steg. Fakta: de som har rätt. Gissa mig: se nedan.
 */
export function vinnare(kort, roster) {
  const alla = roster.map((_, i) => i);
  if (kort.typ === 'jag') {   // de som gissade huvudpersonens svar, och huvudpersonen själv om minst hälften prickade rätt
    if (kort.aktor == null) return [];
    const andra = alla.filter((i) => i !== kort.aktor), ratt = andra.filter((i) => roster[i] === roster[kort.aktor]);
    return ratt.length && ratt.length * 2 >= andra.length ? alla.filter((i) => i === kort.aktor || ratt.includes(i)) : ratt;
  }
  if (kort.typ === 'fakta') return alla.filter((i) => roster[i] === kort.ratt);
  if (kort.sort === 'skala') {
    if (roster.length === 2) return Math.abs(roster[0] - roster[1]) <= 15 ? [0, 1] : [];
    const snitt = roster.reduce((a, b) => a + b, 0) / roster.length, d = roster.map((r) => Math.abs(r - snitt)), m = Math.min(...d);
    return alla.filter((i) => d[i] - m < 1e-9);
  }
  const n = roster.map((r) => roster.filter((q) => q === r).length), m = Math.max(...n);
  return m < 2 ? [] : alla.filter((i) => n[i] === m);
}

/** Priserna när matchen är slut: en titel till den eller dem som har mest av varje sort. stat[namn] = { lika, ratt, scen, roster, kanner, bok }. */
export function priser(spelare, stat) {
  const sorter = [['lika', 'Tankeläsaren', 'tänkte oftast som bordet'], ['ratt', 'Forskaren', 'hade flest rätt om forskningen'], ['scen', 'Skådisen', 'tog flest poäng på charader och utmaningar'], ['roster', 'Samtalsämnet', 'fick flest röster i Vem i rummet'],
    ['kanner', 'Människokännaren', 'gissade oftast rätt i Gissa mig'], ['bok', 'Öppna boken', 'var lättast att gissa']];
  return sorter.map(([nyckel, titel, vad]) => {
    const m = Math.max(0, ...spelare.map((n) => stat[n][nyckel] || 0));
    const namn = spelare.filter((n) => (stat[n][nyckel] || 0) === m);
    return m > 0 && (namn.length < spelare.length || spelare.length === 1) ? { titel, vad, namn } : null;   // ingen titel när alla delar på den
  }).filter(Boolean);
}

/** Hur överens bordet var om ett kort, från 0 till 1. Val: andelen som gav det vanligaste svaret. Skala: 1 minus avståndet mellan högsta och lägsta. */
export function enighet(kort, roster) {
  if (kort.sort === 'skala') return 1 - (Math.max(...roster) - Math.min(...roster)) / 100;
  return Math.max(...roster.map((r) => roster.filter((q) => q === r).length)) / roster.length;
}

/** Kvällens samsyn ur loggen [{ fraga, e }]: snittet i procent, och frågorna där bordet var mest överens och mest oense. */
export function samsyn(logg) {
  if (!logg.length) return null;
  const s = logg.slice().sort((a, b) => b.e - a.e), sist = s[s.length - 1];
  return { procent: Math.round(logg.reduce((a, x) => a + x.e, 0) / logg.length * 100), mest: s[0], minst: sist.e < s[0].e ? sist : null };
}
