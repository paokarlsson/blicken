import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { SCENER, scenMed } from './scener.js';
import { losScen, BARNNAMN } from './roller.js';
import { AMNEN, FAKTA, FAKTAKORT, CHARADER, VEM, UTMANINGAR, JAG, PRATA, REGLER } from './kort.js';
import { byggLek, kortet, vinnare, priser, enighet, samsyn, slumpare, amnenFor, tolkningsscener, faktatext } from './spel.js';

// 1. Varje scen går att visa i sina lägen, och barn finns aldrig i vuxenläget eller i kärleksscener.
for (const s of SCENER) {
  for (const l of s.lage) { const v = losScen(s, l); assert.ok(AMNEN[v.amne].lage.includes(l) || (s.kort && !s.kort.includes(l)), `${s.id}: ämnet ${v.amne} finns inte i ${l}`); if (v.fakta) assert.ok(FAKTA[v.fakta], `${s.id}: okänd fakta ${v.fakta}`); }
  if (s.lage.includes('vuxen')) assert.ok(!losScen(s, 'vuxen').vem.some((n) => BARNNAMN.includes(n)), s.id);
  if (s.amne === 'karlek') { assert.deepEqual(s.lage, ['vuxen']); assert.throws(() => losScen({ ...s, lage: ['kids', 'vuxen'] }, 'kids')); }
  for (const l of ['kids', 'vuxen']) if (!s.lage.includes(l)) assert.throws(() => losScen(s, l));
}
assert.throws(() => losScen({ ...scenMed('baren'), vem: ['Tage'] }, 'vuxen'));
// 2. Faktakortens scener finns i rätt läge, och alla fakta har källa.
for (const k of FAKTAKORT) { assert.ok(FAKTA[k.fakta], k.id); assert.ok(k.svar[k.ratt], k.id); for (const l of k.lage) losScen(scenMed(k.scen[l]), l); }
for (const [id, f] of Object.entries(FAKTA)) { assert.ok(f.text && f.kalla && /^https:\/\//.test(f.url), id); assert.ok(f.text.length < 260, id + ' är för lång: ' + f.text.length); }
// 2b. Varianter delar animation med sin förlaga, och alla kort har ett ämne som finns.
for (const s of SCENER) if (s.anim) assert.equal(scenMed(s.anim).spar, s.spar, s.id);
for (const k of [...FAKTAKORT, ...CHARADER, ...VEM, ...UTMANINGAR, ...JAG, ...PRATA]) assert.ok(k.amne === 'alla' || AMNEN[k.amne], k.id + ': okänt ämne ' + k.amne);
assert.equal(new Set([...FAKTAKORT, ...CHARADER, ...VEM, ...UTMANINGAR, ...JAG, ...PRATA, ...SCENER].map((k) => k.id)).size, FAKTAKORT.length + CHARADER.length + VEM.length + UTMANINGAR.length + JAG.length + PRATA.length + SCENER.length, 'två kort har samma id');
for (const k of JAG) assert.ok(k.text && k.svar.length >= 2 && k.svar.length <= 4, k.id);
// 3. Kidsläget: inga vuxenord i någon text som kan visas där.
const VUXENORD = /flört|dejt|\bsex\b|bakis|\bex\b|kyss|sovrum|naken|snaps|drink|\bvin\b|\bbar\b|baren|svartsjuk|förför|\bhet\b|\bkär\b|testoster|skild|partner/i;
const kidstexter = [];
for (const s of SCENER.filter((x) => x.lage.includes('kids'))) { const v = losScen(s, 'kids'); kidstexter.push([s.id, [v.fraga, v.prata, v.plats, ...(v.svar || []), ...(v.andar || [])].join(' | ')]); }
for (const k of FAKTAKORT.filter((x) => x.lage.includes('kids'))) kidstexter.push([k.id, k.fraga + ' | ' + k.svar.join(' | ') + ' | ' + faktatext(k.fakta, 'kids').text]);
for (const s of tolkningsscener('kids')) if (s.fakta) kidstexter.push([s.id + '/fakta', faktatext(s.fakta, 'kids').text]);
for (const k of CHARADER.filter((x) => x.lage.includes('kids'))) kidstexter.push([k.id, k.rubrik + ' | ' + k.uppdrag.join(' | ')]);
for (const k of VEM.filter((x) => x.lage.includes('kids'))) kidstexter.push([k.id, k.fraga]);
for (const k of UTMANINGAR.filter((x) => x.lage.includes('kids'))) kidstexter.push([k.id, k.namn + ' | ' + k.text]);
for (const k of JAG.filter((x) => x.lage.includes('kids'))) kidstexter.push([k.id, k.text + ' | ' + k.svar.join(' | ')]);
for (const k of PRATA.filter((x) => x.lage.includes('kids'))) kidstexter.push([k.id, k.text + ' | ' + (REGLER[k.omrade] || '')]);
for (const [id, t] of kidstexter) assert.ok(!VUXENORD.test(t), `${id}: vuxenord i kidsläget: ${t.match(VUXENORD)} i «${t}»`);
// 4. Kortlekar: 300 slumpade matcher per läge. Rätt antal, inga dubbletter, allt går att visa i läget.
const antal = { kids: {}, vuxen: {} };
for (const lage of ['kids', 'vuxen']) for (let fro = 1; fro <= 300; fro++) {
  const slump = slumpare(fro), alla = amnenFor(lage).map(([id]) => id);
  const amnen = fro % 3 ? alla : alla.filter(() => slump() < 0.5).concat(alla[0]).filter((x, i, l) => l.indexOf(x) === i);
  const n = [8, 12, 18][fro % 3], sp = 2 + (fro % 7), lek = byggLek({ lage, amnen, antal: n, antalSpelare: sp, slump });
  const spelare = Array.from({ length: sp }, (_, i) => 'S' + i);
  if (amnen.length === alla.length) assert.equal(lek.length, n, `${lage} frö ${fro}: ${lek.length} kort i stället för ${n}`);
  assert.equal(new Set(lek.map((k) => k.typ + k.id)).size, lek.length, 'dubbletter');
  if (tolkningsscener(lage).some((s) => amnen.includes(s.amne))) assert.equal(lek[0].typ, 'scen');
  const anim = lek.filter((k) => k.typ === 'scen').map((k) => scenMed(k.id).anim || k.id); assert.equal(new Set(anim).size, anim.length, 'samma animation två gånger');
  const fakta = [];
  for (const ref of lek) {
    const k = kortet(ref, lage, spelare); antal[lage][k.typ] = (antal[lage][k.typ] || 0) + 1;
    const scen = losScen(scenMed(k.scenId), lage);
    if (lage === 'kids') assert.notEqual(scen.amne, 'karlek');
    if (k.typ === 'scen' || k.typ === 'fakta') assert.ok(amnen.includes(k.amne) || k.typ === 'fakta', `${k.id}: ämnet ${k.amne} valdes inte`);
    if (k.fakta) { assert.ok(!fakta.includes(k.fakta), `${lage} frö ${fro}: fakta ${k.fakta} två gånger`); fakta.push(k.fakta); }
    if (k.typ === 'vem') assert.ok(sp >= 3);
    if (k.typ === 'jag') assert.ok(k.aktor < sp && k.svar.length >= 2);
    if (k.typ === 'prata') assert.ok(k.forst < sp && k.fraga);
    if (k.typ === 'charad') assert.ok(k.aktor < sp && k.uppdrag[k.hemlig]);
    if (k.typ === 'utmaning') { assert.ok(k.med.every((i) => i < sp) && new Set(k.med).size === k.med.length); assert.ok(!/\{/.test(k.text), k.text); }
  }
}
// 4b. Utan namn: inga kort som pekar ut någon, och leken blir ändå full.
for (const lage of ['kids', 'vuxen']) for (let fro = 1; fro <= 100; fro++) {
  const lek = byggLek({ lage, amnen: amnenFor(lage).map(([id]) => id), antal: [8, 12, 18][fro % 3], antalSpelare: 2 + (fro % 7), anonym: true, slump: slumpare(fro) });
  assert.equal(lek.length, [8, 12, 18][fro % 3]);
  assert.ok(lek.every((k) => ['scen', 'fakta', 'charad', 'jag', 'prata', 'utmaning'].includes(k.typ)), 'kort som pekar ut någon i en match utan namn');
  for (const ref of lek) { const k = kortet(ref, lage, []); if (k.typ === 'utmaning') assert.ok(k.prova && k.alla && !/\{/.test(k.text), k.id); if (k.typ === 'jag') assert.equal(k.aktor, null); if (k.typ === 'prata') assert.equal(k.forst, null); }
}
// 5. Poäng och samsyn.
assert.equal(enighet({ sort: 'val' }, [0, 0, 1, 2]), 0.5); assert.equal(enighet({ sort: 'val' }, [3, 3, 3]), 1); assert.equal(enighet({ sort: 'skala' }, [20, 50, 80]), 0.4);
assert.equal(samsyn([]), null);
assert.deepEqual(samsyn([{ fraga: 'a', e: 1 }, { fraga: 'b', e: 0.5 }, { fraga: 'c', e: 0.75 }]), { procent: 75, mest: { fraga: 'a', e: 1 }, minst: { fraga: 'b', e: 0.5 } });
assert.equal(samsyn([{ fraga: 'a', e: 1 }, { fraga: 'b', e: 1 }]).minst, null);
const val = { typ: 'scen', sort: 'val' }, skala = { typ: 'scen', sort: 'skala' };
assert.deepEqual(vinnare(val, [0, 0, 1]), [0, 1]); assert.deepEqual(vinnare(val, [0, 1, 2]), []); assert.deepEqual(vinnare(val, [1, 1, 2, 2]), [0, 1, 2, 3]);
assert.deepEqual(vinnare(skala, [80, 60, 20]), [1]); assert.deepEqual(vinnare(skala, [50, 60]), [0, 1]); assert.deepEqual(vinnare(skala, [10, 90]), []);
assert.deepEqual(vinnare({ typ: 'fakta', ratt: 1 }, [1, 0, 1]), [0, 2]);
const jag = { typ: 'jag', sort: 'val', aktor: 1 };
assert.deepEqual(vinnare(jag, [2, 2, 0, 2]), [0, 1, 3]); assert.deepEqual(vinnare(jag, [0, 2, 0, 2]), [3]); assert.deepEqual(vinnare(jag, [0, 2, 1]), []); assert.deepEqual(vinnare(jag, [2, 2]), [0, 1]);
assert.deepEqual(vinnare({ ...jag, aktor: null }, [1, 1, 1]), []); assert.deepEqual(vinnare({ typ: 'vem', sort: 'vem' }, [2, 2, 0]), [0, 1]);
const st = { A: { lika: 3, ratt: 0, scen: 1, roster: 0 }, B: { lika: 3, ratt: 2, scen: 0, roster: 0 } };
assert.deepEqual(priser(['A', 'B'], st).map((p) => [p.titel, p.namn]), [['Forskaren', ['B']], ['Skådisen', ['A']]]);
// 6. Appen utan nät: sw.js ska spara varje fil som spelet laddar, och inget som saknas (då misslyckas hela installationen).
{
  const har = (f) => new URL(f, import.meta.url);
  const filer = [...readFileSync(har('sw.js'), 'utf8').match(/const FILER = \[([^]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const f of filer) assert.ok(existsSync(har(f)), `sw.js: ${f} finns inte`);
  const js = (m) => readdirSync(har(m || './'), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (m || e.name === 'motor' ? js(`${m}${e.name}/`) : []) : e.name.endsWith('.js') ? [m + e.name] : []));
  for (const f of js('')) if (!['sw.js', 'kontroll.js'].includes(f)) assert.ok(filer.includes(f), `sw.js: ${f} saknas i FILER`);
  for (const i of JSON.parse(readFileSync(har('manifest.webmanifest'), 'utf8')).icons) assert.ok(filer.includes(i.src), `sw.js: ${i.src} saknas i FILER`);
}
console.log('Alla tester gick igenom.', SCENER.length, 'scener,', tolkningsscener('kids').length, 'tolkningskort i kidsläget,', tolkningsscener('vuxen').length, 'i vuxenläget.');
console.log('Kort:', { fakta: FAKTAKORT.length, charader: CHARADER.length, vem: VEM.length, utmaningar: UTMANINGAR.length, gissamig: JAG.length, prataom: PRATA.length, faktatexter: Object.keys(FAKTA).length }, 'Fördelning i 300 matcher:', JSON.stringify(antal));
