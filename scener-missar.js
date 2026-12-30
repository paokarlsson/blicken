/* Ämnet Missförstånd: vanliga krockar i samtal hemma, bland vänner och på jobbet. Lättsamt, och utan rätta svar.
 * En animation bär flera kort: variant() byter personer, plats och fråga men behåller rörelserna. anim säger vilken animation det är,
 * så att samma rörelser inte kommer två gånger i en match. hjalp: kortet frågar «Vad hade hjälpt?» i stället för hur scenen ska tolkas. */
import * as G from './gester.js';

const BADA = ['kids', 'vuxen'], VUXEN = ['vuxen'], KIDS = ['kids'];
/** Ett nytt kort på en animation som redan finns. Det som inte anges ärvs, utom kidsbyten, fakta och hjalp. */
export const variant = (bas, v) => ({ ...bas, kids: undefined, kort: undefined, fakta: undefined, hjalp: undefined, ...v, anim: bas.anim || bas.id });

const PEK_UPP = { lage: 'axel', ut: [0.0, 0.15, 0.14], d: [0.08, 1, 0], n: [0, 0, 1], form: 'pek', mitt: 0.04 };
const PA_BROSTET = { lage: 'bröst', ut: [0.0, 0.0, 0.07], d: [0.6, 0.7, 0], n: [0, 0, -1], form: 'flat', mitt: 0.05 };

/* ------------------------------------------------------------ animationerna */
const jagar = { id: 'jagar', amne: 'missar', typ: 'val', lage: VUXEN, plats: 'Hallen, efter middagen', vem: ['Nora', 'Kofi'], fakta: 'jagar',
  fraga: '{A} vill prata om det nu. {B} blir tystare och tystare. Vad tänker {B}?',
  svar: ['Ge mig fem minuter', 'Allt jag säger blir fel', 'Står jag still går det över', 'Jag lyssnar, jag lovar'],
  prata: 'Är du den som vill prata nu, eller den som vill prata sen?',
  tid: 9, bild: { bredd: 1.26 },
  spar: {
    A: [[0, { x: -0.3, vand: 36, mot: 10, bx: 0.7, pratar: 1, mun: 'allvar', nar: G.PRAT(0.02), bort: G.HOFTER.bort }], [1.5, { nar: G.PRAT(0.1), bryn: 0.5 }], [3, { x: -0.25, lut: 5, nar: G.PRAT(0.04), bort: G.PRAT(0) }],
      [4.8, { ...G.OPPNA_ARMAR, bryn: 0.9, mun: 'o' }], [6.4, { x: -0.21, lut: 8, nar: G.PRAT(0.12), bort: G.PRAT(0.04), mun: 'allvar', bryn: 0.4 }], [7.6, { ...G.OSKYLDIG, pratar: 0, mun: 'sur', axlar: 0.5, lut: 2 }], [8.6, {}]],
    B: [[0, { x: -0.3, vand: 34, mot: 6, bx: 0.5, mun: 'vila' }], [1.5, { bx: 0, by: -0.4, mun: 'stel' }], [3, { ...G.KORS, x: -0.34, mot: -8 }], [4.8, { mot: -18, bx: -0.7, vand: 50, axlar: 0.3 }],
      [6.4, { x: -0.36, nick: 8, by: -0.7, lock: 0.3, axlar: 0 }], [7.6, { mun: 'allvar', lock: 0.5 }], [8.6, {}]],
  } };

const sucken = { id: 'sucken', amne: 'missar', typ: 'val', lage: VUXEN, plats: 'Köket, bredvid diskberget', vem: ['Mei', 'Olle'], haller: { B: { nar: 'mobil' } }, fakta: 'genomskinlig',
  fraga: '{A} suckar för tredje gången. {B} märker ingenting. Vad betyder sucken?',
  svar: ['Fråga hur jag mår', 'Disken diskar inte sig själv', 'Jag har redan sagt det, utan ord', 'Jag är bara trött'],
  prata: 'Vad väntar du på att någon ska fatta utan att du säger det?',
  tid: 9,
  spar: {
    A: [[0, { x: -0.3, vand: 46, bx: 0.3, mun: 'allvar', ...G.KORS }], [1, { axlar: 0.7, mun: 'o', lock: 0.6, nick: -4 }], [1.9, { axlar: 0, mun: 'sur', lock: 0, nick: 0, bx: 0.8, mot: 10 }], [3, { bx: 0, mot: 0, by: 0.6 }],
      [4, { axlar: 0.9, mun: 'o', lock: 0.7, nick: -6, by: 0 }], [5, { axlar: 0, mun: 'sur', lock: 0, nick: 0, bx: 0.9, mot: 14, ihop: 0.8 }], [6.6, { mot: -14, bx: -0.6, vand: 56, nick: -3, lock: 0.3, ihop: 0.3 }], [8.6, {}]],
    B: [[0, { x: -0.3, vand: 30, nar: G.MOBIL, nick: 14, by: -0.8, mun: 'halvle' }], [2.4, { mun: 'leende', skrattar: 0.3 }], [3.4, { skrattar: 0, mun: 'halvle' }], [5.6, { nick: 2, by: 0, bx: 0.8, mot: 12, bryn: 0.9, mun: 'o' }],
      [6.8, { sne: 8, bryn: 1, mun: 'vila', axlar: 0.4 }], [7.8, { axlar: 0, sne: 0, nick: 14, by: -0.8, bx: 0, mot: 0, bryn: 0 }], [8.6, {}]],
  } };

const radet = { id: 'radet', amne: 'missar', typ: 'val', lage: BADA, plats: 'Efter jobbet, en usel dag', vem: ['Lea', 'Kofi'], kids: { vem: ['Hugo', 'Tage'], plats: 'Efter matchen, en usel dag', fakta: null }, fakta: 'stod',
  fraga: '{A} berättar om en usel dag. {B} har redan tre lösningar. Vad vill {A} ha?',
  svar: ['Någon som lyssnar', 'En kram', 'En lösning, faktiskt', 'Att {B} håller med om att allt är orättvist'],
  prata: 'Tröst eller råd: vad vill du helst ha när det har gått dåligt?',
  tid: 9,
  spar: {
    A: [[0, { x: -0.28, vand: 40, mot: 6, bx: 0.5, pratar: 0.7, mun: 'sarad', nar: G.PRAT(-0.02), axlar: 0.2, nick: 4 }], [1.6, { pratar: 0, by: -0.5, nar: null, nick: 8 }], [2.6, { bx: 0.5, by: 0, nick: 3, bryn: 0.3, axlar: 0 }],
      [4, { by: -0.6, bx: 0, nick: 10, ...G.PILLAR, mun: 'sur', bryn: 0 }], [5.6, { lock: 0.4, nick: 12 }], [7, { nar: { ...G.PANNA, medHuvud: true }, bort: null, mun: 'stel', lock: 0.8 }], [8.6, {}]],
    B: [[0, { x: -0.28, vand: 36, mot: 10, bx: 0.7, mun: 'vila', nickar: 0.5 }], [1.6, { nickar: 0, bryn: 0.8, mun: 'o' }], [2.4, { pratar: 1, mun: 'leende', nar: PEK_UPP, bryn: 0.5 }], [3.8, { nar: G.PEKA(0.08), lut: 4 }],
      [5.2, { nar: G.PRAT(0.08), bort: G.PRAT(0), bryn: 0.7, lut: 2 }], [6.6, { nar: G.TUMME, bort: null, pratar: 0.4, nickar: 0.6 }], [8.6, {}]],
  } };

const nyheten = { id: 'nyheten', amne: 'missar', typ: 'val', lage: BADA, plats: 'Vardagsrummet, 18.20', vem: ['Samir', 'Alma'], kids: { vem: ['Sam', 'Hugo'], plats: 'Rasten', fakta: null }, haller: { B: { bort: 'mobil' } }, fakta: 'godanyheter',
  fraga: '{A} har världens bästa nyhet. {B} gör tummen upp. Vad säger tummen?',
  svar: ['Grattis, på riktigt', 'Jag hörde inte vad du sa', 'Jag är mitt i något', 'Jag är lite avundsjuk'],
  prata: 'Vem berättar du för först när något går bra? Varför just den?',
  tid: 9, bild: { hojd: 1.26, y: 0.06 },
  spar: {
    A: [[0, { x: -0.3, vand: 40, mot: 10, bx: 0.7, mun: 'skratt', bryn: 0.9, ...G.JUBEL, pratar: 0.8, skrattar: 0.4 }], [1.8, { nar: G.PRAT(0.1), bort: G.PRAT(0.03), pratar: 1, mun: 'leende' }], [3.4, { pratar: 0, mun: 'halvle', bryn: 0.5, skrattar: 0 }],
      [4.4, { nar: null, bort: null, mun: 'vila', bryn: 0.2 }], [5.6, { mun: 'sarad', by: -0.5, nick: 6, axlar: 0.3 }], [7, { bx: 0.6, by: 0, mun: 'allvar', axlar: 0 }], [8.6, {}]],
    B: [[0, { x: -0.3, vand: 28, bort: G.MOBIL, nick: 14, by: -0.8, mun: 'vila' }], [1.6, { nick: 5, by: 0, bx: 0.7, mot: 10, bryn: 0.5 }], [2.6, { nar: G.TUMME, mun: 'halvle', nickar: 0.5 }],
      [3.6, { nick: 14, by: -0.8, bx: 0, mot: 0, bryn: 0, nickar: 0 }], [4.4, { nar: null }], [6, { mun: 'leende' }], [8.6, {}]],
  } };

const pingpong = { id: 'pingpong', amne: 'missar', typ: 'val', lage: VUXEN, plats: 'Parkeringen. Tanken är tom.', vem: ['Alma', 'Ravi'], fakta: 'treminuter',
  fraga: '”Du gör alltid så.” ”Jag? Du då!” Vem vinner?',
  svar: ['{A}', '{B}', 'Ingen', 'Grannarna, som hör allt'],
  prata: 'Vilket är ditt vanligaste försvarstal?',
  tid: 9,
  spar: {
    A: [[0, { x: -0.3, vand: 38, mot: 10, bx: 0.7, pratar: 1, mun: 'allvar', ihop: 0.7, nar: G.PEKA(0.02), bort: G.HOFTER.bort }], [1.4, { pratar: 0.3 }], [2.4, { ...G.OSKYLDIG, pratar: 0, bryn: 0.9, ihop: 0, mun: 'gasp' }],
      [3.6, { nar: G.PEKA(0.0), bort: G.HOFTER.bort, lut: 6, pratar: 1, mun: 'allvar', ihop: 0.9, bryn: 0 }], [6, { ...G.KORS, mot: -14, bx: -0.7, vand: 52, mun: 'sur', pratar: 0, lut: 0, x: -0.33, nick: -3 }],
      [7.2, { bx: 0.6 }], [7.8, { bx: -0.7 }], [8.8, {}]],
    B: [[0, { x: -0.3, vand: 36, mot: 8, bx: 0.6, mun: 'vila' }], [1.2, { ...G.OSKYLDIG, bryn: 0.9, mun: 'gasp' }], [2.4, { nar: G.PEKA(0.14), bort: G.HOFTER.bort, pratar: 1, mun: 'allvar', ihop: 0.8, bryn: 0, lut: 5 }], [3.6, { pratar: 0.4 }],
      [4.8, { nar: G.PEKA(0.18), lut: 7, pratar: 1 }], [6, { ...G.KORS, mot: -14, bx: -0.7, vand: 50, mun: 'sur', pratar: 0, lut: 0, x: -0.33, nick: -3 }], [8, { bx: 0.6 }], [8.5, { bx: -0.7 }], [8.8, {}]],
  } };

const pausen = { id: 'pausen', amne: 'missar', typ: 'val', lage: BADA, plats: 'Köket, mitt i bråket', vem: ['Kofi', 'Lea'], kids: { vem: ['Tage', 'Saga'], plats: 'Rummet, mitt i bråket' }, fakta: 'pulsen',
  fraga: 'Mitt i bråket håller {B} upp handen. Vad betyder handen?',
  svar: ['Paus, jag kokar', 'Tyst, nu pratar jag', 'Jag ger upp', 'Vi fortsätter efter maten'],
  prata: 'Hur märker du på dig själv att du behöver en paus?',
  tid: 9,
  spar: {
    A: [[0, { x: -0.33, vand: 38, mot: 10, bx: 0.7, pratar: 1, mun: 'allvar', ihop: 0.8, nar: G.PRAT(0.08, 0.06), bort: G.HOFTER.bort, lut: 4 }], [1.6, { nar: G.PEKA(0.1) }], [2.4, { pratar: 0.5 }],
      [3, { pratar: 0, mun: 'stel', bryn: 0.6, ihop: 0, lut: 0, nar: null, bort: null }], [4, { axlar: 0.7, lock: 0.8 }], [5.2, { axlar: 0, lock: 0, mun: 'vila', bryn: 0.2 }], [6.4, { mun: 'halvle', nickar: 0.5 }], [7.4, { mun: 'leende', nickar: 0 }], [8.6, {}]],
    B: [[0, { x: -0.33, vand: 36, mot: 10, bx: 0.7, pratar: 0.8, mun: 'allvar', ihop: 0.8, bort: G.HOFTER.bort, lut: 3 }], [1.6, { pratar: 1, nar: G.PRAT(0.02, 0.06) }],
      [2.4, { nar: G.STOPP, bort: null, pratar: 0, lut: 0, lock: 0.6, mun: 'stel', ihop: 0.3 }], [4, { axlar: 0.7, lock: 0.9, nar: PA_BROSTET }], [5.2, { axlar: 0, lock: 0, ihop: 0, mun: 'vila', nar: null }],
      [6, { ...G.OSKYLDIG, axlar: 0.5, sne: 8, mun: 'halvle', bryn: 0.6 }], [7.4, { axlar: 0, nar: null, bort: null, mun: 'leende', sne: 4, bryn: 0.2 }], [8.6, {}]],
  } };

const okej = { id: 'okej', amne: 'missar', typ: 'val', lage: BADA, plats: 'Två soffor, samma chatt', vem: ['Lea', 'Mei'], kids: { vem: ['Saga', 'Elsa'], plats: 'Två rum, samma chatt' }, haller: { A: { nar: 'mobil' }, B: { nar: 'mobil' } }, fakta: 'sms',
  fraga: '{B} svarar ”Ok.” med punkt. Hur läser {A} det?',
  svar: ['Okej', 'Jag är sur', 'Jag har inte tid med dig', 'Det här pratar vi om sen'],
  prata: 'Vilket ord eller vilken emoji blir alltid fel när du skriver?',
  tid: 9, bild: { bredd: 1.1 },
  spar: {
    A: [[0, { x: -0.3, vand: -32, mot: -8, nar: G.MOBIL, nick: 12, by: -0.8, mun: 'halvle' }], [2.2, { bryn: 0.8 }], [3, { bryn: 0, ihop: 0.7, mun: 'allvar' }], [4, { nick: 2, by: 0.4, mun: 'sur' }],
      [5, { nick: 14, by: -0.8, ihop: 0.9 }], [6, { mun: 'sarad', axlar: 0.4 }], [7, { axlar: 0, mun: 'sur' }], [8.8, {}]],
    B: [[0, { x: -0.3, vand: -32, mot: -8, nar: G.MOBIL, nick: 12, by: -0.8, mun: 'vila' }], [1, { nickar: 0.3, mun: 'halvle' }], [1.9, { nickar: 0, bryn: 0.4 }], [2.4, { nar: null, nick: 0, by: 0, bx: -0.3, bryn: 0, mun: 'leende' }],
      [3.4, { mun: 'o', sne: 6, by: 0.4 }], [6.4, { nar: G.MOBIL, nick: 12, by: -0.8, sne: 0, mun: 'vila' }], [7.2, { bryn: 1, mun: 'gasp', nick: 6 }], [8, { sne: -8, bryn: 0.8, mun: 'o' }], [8.8, {}]],
  } };

const forlatda = { id: 'forlatda', amne: 'missar', typ: 'skala', lage: BADA, plats: 'Hallen, dagen efter', vem: ['Olle', 'Nora'], kids: { vem: ['Hugo', 'Sam'], plats: 'Korridoren, dagen efter' }, fakta: 'forlat',
  fraga: '{A} säger förlåt två gånger. Hur äkta var det första?', andar: ['Ren teater', 'Rakt från hjärtat'],
  prata: 'Hur låter ett förlåt som du tror på?',
  tid: 9,
  spar: {
    A: [[0, { x: -0.3, vand: 44, mot: -6, bx: -0.4, ...G.KORS, mun: 'sur' }], [1, { mot: 4, bx: 0.3, pratar: 0.6, mun: 'allvar', by: 0.9, sne: -6 }], [1.9, { pratar: 0, by: 0, bx: -0.5, mot: -8, mun: 'sur', sne: 0 }], [3, { bx: 0.6, mot: 6 }],
      [4, { nar: null, bort: null, axlar: 0.3, mun: 'allvar', by: -0.5, nick: 6 }], [5, { nar: G.NACKE, axlar: 0, vand: 36, mot: 10, bx: 0.6, by: 0, nick: 4, rod: 0.6, x: -0.28 }], [5.8, { pratar: 0.7, mun: 'sarad', bryn: 0.6 }],
      [7, { pratar: 0, mun: 'halvle', nar: null }], [8.6, {}]],
    B: [[0, { x: -0.3, vand: 36, mot: 8, bx: 0.6, mun: 'allvar', ...G.HOFTER }], [1.9, { bryn: 0.9, sne: 8, mun: 'stel' }], [3, { ...G.KORS, bryn: 0.3, mun: 'sur', mot: 0, bx: 0.3, sne: 0 }], [5, { bx: 0.7, mot: 8, bryn: 0.5 }],
      [6.4, { nar: null, bort: null, mun: 'vila', sne: 4, bryn: 0.2 }], [7.2, { mun: 'halvle', nickar: 0.5, nar: G.AXELKLAPP, x: -0.2, lut: 4 }], [8.6, {}]],
  } };

const avbrottet = { id: 'avbrottet', amne: 'missar', typ: 'val', lage: BADA, plats: 'Middagen, mitt i en historia', vem: ['Mei', 'Samir'], kids: { vem: ['Elsa', 'Saga'], plats: 'Matsalen, mitt i en historia' }, fakta: 'lyssnare',
  fraga: '{B} fyller i {A}:s meningar. Vad betyder det?',
  svar: ['Jag är med dig', 'Jag kan det här bättre', 'Jag är bara så ivrig', 'Kom till saken'],
  prata: 'Avbryter du, eller blir du avbruten?',
  tid: 9,
  spar: {
    A: [[0, { x: -0.29, vand: 40, mot: 8, bx: 0.6, pratar: 1, mun: 'leende', nar: G.PRAT(0.06), bort: G.PRAT(0), bryn: 0.4 }], [1.3, { pratar: 0, mun: 'o', bryn: 0.7, nar: G.PRAT(0) }], [2.6, { pratar: 1, mun: 'halvle', nar: G.PRAT(0.1), lut: 3 }],
      [3.6, { pratar: 0, mun: 'stel', bryn: 0, nar: G.PRAT(-0.04), bort: null, lut: 0 }], [4.6, { pratar: 0.6, nar: PEK_UPP }], [5.5, { pratar: 0, mun: 'sur', nar: null, by: -0.5, nick: 6, axlar: 0.3 }],
      [6.6, { axlar: 0, ...G.KORS, bx: -0.4, by: 0, mot: -6, lock: 0.3 }], [8.6, {}]],
    B: [[0, { x: -0.29, vand: 38, mot: 10, bx: 0.7, mun: 'halvle', nickar: 0.7 }], [1.1, { nickar: 0, bryn: 0.9, mun: 'o', nar: PEK_UPP }], [1.7, { pratar: 1, mun: 'leende', nar: G.PRAT(0.1), lut: 4 }], [2.6, { pratar: 0, nar: null, nickar: 0.8, lut: 0 }],
      [3.4, { nickar: 0, nar: PEK_UPP, bryn: 0.9, pratar: 1, lut: 6 }], [4, { nar: G.PRAT(0.12), bort: G.PRAT(0.04), mun: 'skratt' }], [5.2, { x: -0.26 }], [6.6, { nar: G.PRAT(0.06), skrattar: 0.4, pratar: 0.8 }], [8.6, {}]],
  } };

const tystnaden = { id: 'tystnaden', amne: 'missar', typ: 'val', lage: BADA, plats: 'Soffan, kvällen efter', vem: ['Ravi', 'Nora'], kids: { vem: ['Tage', 'Elsa'], plats: 'Soffan, efter bråket om fjärrkontrollen', fakta: null }, sitter: true, fakta: 'skrattihop',
  fraga: 'Ingen säger något. Båda tjuvkikar. Vem bryter tystnaden?',
  svar: ['{A}', '{B}', 'Ingen, på tre dagar', 'Magen, när någon blir hungrig'],
  prata: 'Vad gör du när du vill bli sams men inte vill säga något först?',
  tid: 9.4, bild: { bredd: 0.95, hojd: 0.98, y: 0.12 }, saker: [['soffa', { farg: '#2f6f78' }]],
  spar: {
    A: [[0, { x: -0.2, vand: 10, mot: -14, bx: -0.5, ...G.KORS, mun: 'sur' }], [1.4, { bx: 0.8, mot: 4 }], [2.2, { bx: -0.5, mot: -14 }], [4.5, { bx: 0.8, mot: 6 }], [5.2, { bryn: 0.8, mun: 'o' }],
      [5.6, { bx: -0.6, mot: -16, bryn: 0, mun: 'stel', rod: 0.5 }], [6.8, { mun: 'halvle', lock: 0.2 }], [7.6, { bx: 0.5, mot: 0, mun: 'leende', nar: null, bort: null, lock: 0 }], [9, {}]],
    B: [[0, { x: -0.2, vand: 10, mot: -14, bx: -0.5, ...G.KORS, mun: 'sur' }], [2.8, { bx: 0.8, mot: 4 }], [3.6, { bx: -0.5, mot: -14 }], [4.8, { bx: 0.8, mot: 6 }], [5.2, { bryn: 0.8, mun: 'o' }],
      [5.6, { bx: -0.6, mot: -16, bryn: 0, mun: 'stel', rod: 0.5 }], [7, { mun: 'halvle' }], [7.8, { bx: 0.5, mot: 0, mun: 'leende', skrattar: 0.4, nar: null, bort: null }], [9, {}]],
  } };

/* ------------------------------------------------------------ korten: animationerna och deras varianter */
export const MISSAR = [
  jagar,
  variant(jagar, { id: 'jagar-hjalp', lage: BADA, hjalp: true, vem: ['Lea', 'Samir'], plats: 'Utanför bion', kids: { vem: ['Saga', 'Hugo'], plats: 'Skolgården, efter matchen' },
    fraga: 'Ju mer {A} frågar, desto tystare blir {B}. Vad hade hjälpt?', svar: ['Att {A} backar ett steg', 'Att {B} säger ”ge mig en stund”', 'En glass', 'Att ta det i sms i stället'], prata: 'Vad behöver du när du har blivit tyst?' }),
  variant(jagar, { id: 'jagar-skolan', lage: KIDS, vem: ['Olle', 'Tage'], plats: 'Hemma, tio minuter efter skolan',
    fraga: '{A} frågar hur det var i skolan. {B} säger ”bra”. Vad betyder ”bra”?', svar: ['Bra', 'Fråga inte mer', 'Det hände något, men inte nu', 'Jag har redan glömt hela dagen'], prata: 'När på dagen är du lättast att prata med?' }),
  variant(jagar, { id: 'jagar-mamma', lage: VUXEN, vem: ['Ingrid', 'Ravi'], plats: 'Söndagsmiddagen hos mamma',
    fraga: '{A} frågar om jobbet. Och kärleken. Och lägenheten. Vad tänker {B}?', svar: ['Det är omtanke', 'Det är ett förhör', 'Jag borde ringa oftare', 'Byt ämne, vem som helst'], prata: 'Vilken fråga från släkten får dig att tystna?' }),
  sucken,
  variant(sucken, { id: 'sucken-hjalp', lage: BADA, hjalp: true, fakta: 'narhet', vem: ['Alma', 'Ravi'], klader: 'jobb', plats: 'Projektet, kvällen före deadline', kids: { vem: ['Elsa', 'Sam'], klader: 'vardag', plats: 'Grupparbetet, dag tre' },
    fraga: '{A} gör allt jobb och suckar. {B} märker ingenting. Vad hade hjälpt?', svar: ['Att {A} säger det rakt ut', 'Att {B} tittar upp ibland', 'En suck till, lite högre', 'Undertexter i verkliga livet'], prata: 'Hintar du, eller säger du rakt ut?' }),
  radet,
  variant(radet, { id: 'radet-hjalp', lage: VUXEN, hjalp: true, vem: ['Nora', 'Samir'], plats: 'Soffkanten, 22.30',
    fraga: '{A} ville berätta. {B} började lösa. Vad hade hjälpt?', svar: ['Frågan ”vill du ha råd eller bara bli lyssnad på?”', 'Tystnad och en kopp te', 'Fler lösningar, fortare', 'Två ord: ”vad jobbigt”'], prata: 'Hur säger du till när du bara vill bli lyssnad på?' }),
  variant(radet, { id: 'radet-mamma', lage: KIDS, vem: ['Saga', 'Ingrid'], plats: 'Köket, efter skolan',
    fraga: '{A} berättar om ett bråk. {B} vet precis vad {A} borde göra. Vad vill {A} ha?', svar: ['Någon som lyssnar', 'En kram', 'Ett bra råd', 'Mellanmål'], prata: 'Vad gör en vuxen som är bra på att lyssna?' }),
  nyheten,
  variant(nyheten, { id: 'nyheten-hjalp', lage: VUXEN, hjalp: true, vem: ['Ingrid', 'Olle'], plats: 'Köket, precis innanför dörren',
    fraga: '{A} fick jobbet. {B} tittade knappt upp. Vad hade hjälpt?', svar: ['”Berätta allt!”', 'Mobilen i fickan', 'En kram först, frågor sen', 'Tårta'], prata: 'Hur vill du bli firad: stort, litet eller inte alls?' }),
  pingpong,
  variant(pingpong, { id: 'pingpong-hjalp', lage: BADA, hjalp: true, vem: ['Nora', 'Olle'], plats: 'Släktmiddagen, om vem som bjöd sist', kids: { vem: ['Elsa', 'Hugo'], plats: 'Hemma, om vems tur det är' },
    fraga: '{A} och {B} skyller på varandra. Vad hade hjälpt?', svar: ['Att börja med ”jag” i stället för ”du”', 'Att någon erkänner en liten grej', 'En domare med visselpipa', 'Mat'], prata: 'Vad är det svåraste att erkänna mitt i ett bråk?' }),
  pausen,
  variant(pausen, { id: 'pausen-skala', typ: 'skala', lage: BADA, vem: ['Mei', 'Samir'], plats: 'Efter bråket', kids: { vem: ['Sam', 'Elsa'] }, svar: undefined,
    fraga: 'Hur lång paus behöver man efter ett bråk?', andar: ['Tio sekunder', 'Till nästa vecka'], prata: 'Vem här tinar fortast? Vem tar längst tid?' }),
  okej,
  variant(okej, { id: 'okej-hjalp', lage: VUXEN, hjalp: true, vem: ['Ravi', 'Ingrid'], klader: 'jobb', plats: 'Jobbchatten, 16.58',
    fraga: 'Chefen {B} svarar ”Ok.” på {A}:s långa förslag. Vad hade hjälpt?', svar: ['Ett utropstecken', 'En emoji, vilken som helst', 'Att ringa', 'Att {A} frågar i stället för att gissa'], prata: 'Hur låter du i text jämfört med i verkligheten?' }),
  forlatda,
  variant(forlatda, { id: 'forlatda-val', typ: 'val', lage: BADA, vem: ['Kofi', 'Alma'], plats: 'Köket, dagen efter', kids: { vem: ['Elsa', 'Saga'], plats: 'Skolgården, dagen efter' }, andar: undefined,
    fraga: 'Första förlåtet gick inte hem. Det andra gjorde det. Vad var skillnaden?', svar: ['Blicken', 'Armarna', 'Att det fick ta tid', 'Ingen, {B} ville bara bli sams'], prata: 'Vilket förlåt minns du bäst?' }),
  avbrottet,
  variant(avbrottet, { id: 'avbrottet-hjalp', lage: VUXEN, hjalp: true, vem: ['Alma', 'Kofi'], klader: 'jobb', plats: 'Mötet, punkt fyra',
    fraga: '{A} får aldrig prata klart. Vad hade hjälpt?', svar: ['”Jag var inte klar”', 'En talarpinne', 'Att {A} pratar fortare', 'Att någon säger ”låt {A} prata klart”'], prata: 'Vem får prata mest i era samtal? Vem borde få prata mer?' }),
  tystnaden,
  variant(tystnaden, { id: 'tystnaden-hjalp', lage: BADA, hjalp: true, vem: ['Ingrid', 'Olle'], plats: 'Soffan, tyst sedan en timme', kids: { vem: ['Hugo', 'Sam'] },
    fraga: 'Båda vill bli sams. Ingen vill börja. Vad hade hjälpt?', svar: ['Ett dåligt skämt', 'En hand på axeln', '”Jag var också dum”', 'Chips'], prata: 'Vilket är ditt bästa knep för att bryta isen?' }),
  // En figur som funderar: bakgrund till Gissa mig och Prata om.
  { id: 'd-jag', amne: 'missar', lage: BADA, kort: [], plats: '', vem: ['Nora'], tid: 7, bild: { bredd: 0.74, hojd: 0.9, y: 0.12 },
    spar: { A: [[0, { mun: 'halvle', bryn: 0.3 }], [1.6, { ...G.OSKYLDIG, axlar: 0.6, bryn: 1, sne: 8, mun: 'leende' }], [3.4, { nar: null, bort: null, axlar: 0, bryn: 0.3, sne: 0 }], [4.4, { nar: G.HAKA, sne: -6, by: 0.5, bx: -0.4 }], [6, { nar: null, by: 0, bx: 0, sne: 0 }]] } },
];
