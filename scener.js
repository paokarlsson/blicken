/* Alla scener. Varje figur har ett eget spår: [[tid, { det som ändras }], ...]. Poserna förklaras i scen3d.js och gester.js.
 * lage: i vilka lägen scenen får visas. kort: i vilka lägen den är ett eget tolkningskort (annars samma som lage).
 * kids: det som byts ut i kidsläget, till exempel personerna. {A}, {B} och {C} i texterna blir personernas namn.
 * typ «val»: fyra svar, poäng till dem som tänkt lika. typ «skala»: 0–100, poäng till den som är närmast snittet. */
import * as G from './gester.js';
import { KARLEK } from './scener-karlek.js';
import { MISSAR, variant } from './scener-missar.js';

const LJUST = ['bord', { farg: '#efe9dd', sida: '#bdb6a8' }], SKRIV = ['bord', { farg: '#d9dde4', sida: '#8d93a1' }], MAT = ['bord', { farg: '#8a5a2b', sida: '#5c3a1a' }];
const B = G.PA_BORDET;
/** Samma spår för båda, med den andra lite efter: så ser spegling ut. */
const speglat = (spar, efter) => ({ A: spar, B: spar.map(([t, v], i) => [i ? t + efter : 0, v]) });
const LYFT = { nar: { lage: 'axel', ut: [-0.07, 0.36, 0.04], d: [0, 1, 0], n: [0, 0, 1], form: 'knuten', mitt: 0.03 }, bort: { lage: 'axel', ut: [0.07, 0.36, 0.04], d: [0, 1, 0], n: [0, 0, 1], form: 'knuten', mitt: 0.03 } };
const PEK_FRAM = { lage: 'axel', ut: [0.05, -0.02, 0.26], d: [0.2, 0, 1], n: [0, -1, 0], form: 'pek', mitt: 0.03 };
const I_BURKEN = (y) => ({ pa: [-0.18, y, 0.32], d: [0.2, -0.95, 0.1], n: [0.9, 0.2, 0.2], form: 'avslappnad', mitt: 0.06 });
const PETA = { hos: 'axel', sida: 1, ut: [0, -0.03, 0.05], d: [0.95, 0, 0], n: [0, -1, 0], form: 'pek', mitt: 0.1 };

const NYA = [
  /* ------------------------------------------------------------ jobbet */
  { id: 'motet', amne: 'jobbet', typ: 'val', lage: ['kids', 'vuxen'], kort: ['vuxen'], plats: 'Måndagsmötet, 08.15', vem: ['Ravi', 'Samir'], klader: 'jobb', sitter: true, fakta: 'nick',
    fraga: '{B} nickar sig igenom hela mötet. Vad betyder nickarna?',
    svar: ['Jag håller med', 'Jag är vaken, jag lovar', 'Fortsätt du, så slipper jag säga något', 'Jag tänker på lunchen'],
    prata: 'När nickar du utan att mena det?',
    tid: 8, saker: [SKRIV, ['tavla', { x: -0.27, b: 0.3, y: 0.42 }], ['mugg', { x: 0.42 }]],
    spar: {
      A: [[0, { x: -0.34, vand: 22, mot: 6, bx: 0.5, pratar: 1, mun: 'halvle', nar: G.MOT_TAVLAN, bort: G.PRAT(0) }], [2, { bort: G.PRAT(0.08) }], [4, { bort: G.PRAT(-0.03), bryn: 0.5 }], [6, { bort: G.PRAT(0.06), bryn: 0 }]],
      B: [[0, { x: -0.3, vand: 30, mot: 10, bx: 0.6, mun: 'vila', nar: B(-0.2, 0.31), bort: B(-0.32, 0.22) }], [1.2, { nickar: 1, mun: 'halvle' }], [3.6, { nickar: 0.6, by: -0.7, bx: 0.1 }], [4.6, { nickar: 0.3, lock: 0.55, by: -0.3 }], [5.6, { nickar: 1, lock: 0, by: 0, bx: 0.6, bryn: 0.7 }], [7, { bryn: 0.2 }]],
    } },
  { id: 'kaffet', amne: 'jobbet', typ: 'val', lage: ['kids', 'vuxen'], kort: ['vuxen'], plats: 'Kaffemaskinen, 10.02', vem: ['Alma', 'Kofi'], klader: 'jobb', haller: { A: { nar: 'mugg' }, B: { nar: 'mugg' } }, fakta: 'spegling',
    fraga: '{A} och {B} gör exakt likadant vid kaffemaskinen. Vad betyder det?',
    svar: ['De trivs ihop', 'En av dem vill ha något', 'De har jobbat ihop för länge', 'Det där är inte deras första frukost ihop'],
    prata: 'Vem härmar du utan att tänka på det? Vem härmar dig?',
    tid: 8.2, bild: { bredd: 0.95, hojd: 0.95, y: 0.1 },
    spar: speglat([[0, { x: -0.24, vand: 38, mot: 8, bx: 0.6, mun: 'halvle', nar: G.MUGG }], [1.6, { nar: G.MUGG_DRICK, by: -0.3, nick: -4 }], [2.8, { nar: G.MUGG, by: 0, nick: 0, sne: 8 }], [4, { skrattar: 0.8, mun: 'skratt' }], [5.4, { skrattar: 0, mun: 'leende', sne: -6 }], [6.4, { nar: G.MUGG_DRICK, sne: 0 }], [7.3, { nar: G.MUGG }]], 0.35) },
  { id: 'videomotet', amne: 'jobbet', typ: 'val', lage: ['vuxen'], plats: 'Videomöte, kameran på', vem: ['Nora'], klader: 'jobb', sitter: true, fakta: 'video',
    fraga: '{A} sitter i videomöte. Vem tittar hon mest på?',
    svar: ['Sig själv', 'Den som pratar', 'Klockan i hörnet', 'Ett helt annat fönster'],
    prata: 'Vad gör du i ett videomöte som du aldrig skulle göra i ett vanligt möte?',
    tid: 8, bild: { bredd: 0.8, hojd: 0.9, y: 0.08 }, saker: [SKRIV, ['skarm', { x: 0 }], ['mugg', { x: -0.34 }]],
    spar: { A: [[0, { by: -0.4, mun: 'vila', nar: B(-0.2, 0.3), bort: B(0.2, 0.3, -1) }], [1.2, { sne: 7, bryn: 0.5, nar: G.HAR }], [2.2, { mun: 'leende', sne: -5 }], [3, { mun: 'vila', sne: 0, bryn: 0, nar: B(-0.2, 0.3) }], [4, { mun: 'gasp', lock: 0.95, nar: G.FOR_MUNNEN, nick: -6 }], [5, { mun: 'vila', lock: 0, nick: 0, nar: B(-0.2, 0.3) }], [5.8, { nickar: 0.9, bryn: 0.7, mun: 'halvle' }], [7.2, { nickar: 0, bryn: 0, mun: 'vila' }]] } },
  { id: 'klockan', amne: 'jobbet', typ: 'val', lage: ['vuxen'], plats: 'Avstämning i korridoren', vem: ['Mei', 'Olle'], klader: 'jobb', haller: { B: { nar: 'klocka' } },
    fraga: '{B} tittar på klockan medan {A} pratar. Vad säger han?',
    svar: ['Jag har ett annat möte', 'Kom till saken', 'Jag lyssnar, jag är bara stressad', 'Lunch om fyra minuter'],
    prata: 'Vilken liten gest får dig att tappa tråden när du pratar?',
    tid: 8.5,
    spar: {
      A: [[0, { x: -0.25, vand: 38, mot: 8, bx: 0.6, pratar: 1, mun: 'halvle', nar: G.PRAT(0) }], [1.5, { nar: G.PRAT(0.07) }], [3, { nar: G.PRAT(-0.02), bryn: 0.4 }], [4.2, { pratar: 0.5, by: -0.3, bryn: -0.3 }], [5.2, { pratar: 1, by: 0, nar: G.PRAT(0.06) }], [6.6, { pratar: 0.2, bryn: -0.5, mun: 'allvar', nar: null }]],
      B: [[0, { x: -0.25, vand: 35, mot: 8, bx: 0.6, mun: 'vila', nickar: 0.5 }], [2, { nickar: 0, nar: G.KLOCKA, by: -0.8, nick: 12, mot: 0 }], [3.2, { nar: null, by: 0, nick: 0, mot: 8, nickar: 0.8, mun: 'halvle' }], [5.4, { nickar: 0, nar: G.KLOCKA, by: -0.8, nick: 12, mot: 0, bryn: 0.5 }], [6.8, { nar: null, by: 0, nick: 0, mot: 8, mun: 'stel' }]],
    } },
  { id: 'aw', amne: 'jobbet', typ: 'val', lage: ['vuxen'], plats: 'After work, tredje rundan', vem: ['Alma', 'Ravi'], klader: 'kvall', sitter: true, fakta: 'flort',
    fraga: '{A} skrattar och rör vid {B}s arm. Kollega eller mer?',
    svar: ['Hon är bara trevlig', 'Hon flörtar', 'Hon vill åt hans budget', 'Det är tredje glaset som pratar'],
    prata: 'Var går gränsen mellan trevlig och flörtig på jobbet?',
    tid: 9, saker: [['bord'], ['glas', { x: -0.42 }], ['glas', { x: 0.42 }]],
    spar: {
      A: [[0, { x: -0.26, vand: 38, mot: 10, bx: 0.7, mun: 'leende', nar: B(-0.22, 0.31), bort: B(-0.26, 0.2) }], [1.4, { skrattar: 1, mun: 'storskratt', lut: 4 }], [2.6, { nar: { pa: [0.05, -0.185, 0.33], d: [0.95, -0.1, 0.1], n: [0, -1, 0.05], bekvam: 0.3 }, lut: 7 }], [3.8, { skrattar: 0.2, mun: 'leende', sne: 8, lock: 0.2 }], [5.6, { nar: B(-0.12, 0.31), lut: 4, skrattar: 0 }], [7, { by: -0.4, mun: 'halvle' }]],
      B: [[0, { x: -0.26, vand: 38, mot: 10, bx: 0.7, mun: 'halvle', pratar: 0.8, nar: B(0, 0.3), bort: B(-0.24, 0.22) }], [1.4, { pratar: 0, mun: 'leende' }], [2.8, { bryn: 0.8, by: -0.6, rod: 0.85 }], [4, { by: 0, mun: 'stel' }], [5.6, { mun: 'leende', bryn: 0.2 }], [7, { bort: G.NACKE }]],
    } },

  /* ------------------------------------------------------------ gymmet */
  { id: 'spegeln', amne: 'gymmet', typ: 'val', lage: ['vuxen'], plats: 'Gymmet, framför spegeln', vem: ['Kofi'], klader: 'gym', fakta: 'stralkastare',
    fraga: '{A} flexar framför spegeln. För vem?',
    svar: ['För sig själv', 'För den vid löpbandet', 'För mobilen', 'För alla som sa att han inte skulle orka'],
    prata: 'Vad gör du bara när du tror att ingen ser?',
    tid: 8, bild: { bredd: 0.86, hojd: 0.98, y: 0.12 }, saker: [['spegel', { b: 0.46 }], ['rack']],
    spar: { A: [[0, { nar: G.FLEX.nar, bort: G.HOFTER.bort, mun: 'allvar', bryn: -0.3, ihop: 0.5 }], [1.5, { bx: -0.9, mot: -8 }], [2.3, { bx: 0.9, mot: 8 }], [3.1, { bx: 0, mot: 0, ...G.FLEX, mun: 'stel', bryn: 0.5, ihop: 0 }], [4.6, { mun: 'leende', nick: -5 }], [5.4, { bort: null, mun: 'o', bryn: 1, bx: 0.8, nick: 0 }], [6.2, { nar: G.NACKE, mun: 'stel', rod: 0.85, bx: 0.4 }], [7.4, {}]] } },
  { id: 'horlurarna', amne: 'gymmet', typ: 'val', lage: ['vuxen'], plats: 'Gymmet, vid hantlarna', vem: ['Mei', 'Ravi'], klader: 'gym', haller: { A: { nar: 'hantel' } }, huvud: { A: 1 },
    fraga: '{A} har hörlurar på. {B} har tips. Vad säger hörlurarna?',
    svar: ['Stör mig inte', 'Jag hör dig, tyvärr', 'Prata du, jag har brus på', 'Min tränare heter redan Spellista'],
    prata: 'Hur visar du ”inte nu” utan att säga det?',
    tid: 8, bild: { bredd: 1.2 }, saker: [['rack']],
    spar: {
      A: [[0, { x: -0.35, vand: 12, nar: G.CURL_NER, mun: 'allvar' }], [1, { nar: G.CURL_UPP }], [2, { nar: G.CURL_NER }], [3, { nar: G.CURL_UPP, bx: 0.7, bryn: -0.4, ihop: 0.5 }], [4, { nar: G.CURL_NER, bx: -0.6, sne: -5 }], [5, { nar: G.CURL_UPP, bx: 0, by: 0.9, nick: -5 }], [6, { nar: G.CURL_NER, by: 0, nick: 0, sne: 0, ihop: 0 }], [7, { nar: G.CURL_UPP }]],
      B: [[0, { x: -0.37, vand: 45, mot: 10, bx: 0.7, pratar: 1, nar: G.PEKA(0), mun: 'halvle' }], [2, { nar: G.CURL_UPP }], [3, { nar: G.CURL_NER }], [4, { nar: G.PEKA(0.1), bryn: 0.6 }], [6, { nar: G.TUMME, mun: 'leende', pratar: 0.4 }], [7.4, {}]],
    } },
  { id: 'gymblicken', amne: 'gymmet', typ: 'val', lage: ['vuxen'], plats: 'Gymmet, mellan två set', vem: ['Lea', 'Kofi'], klader: 'gym', haller: { A: { nar: 'hantel' } }, fakta: 'blick',
    fraga: '{B} tittar åt {A}s håll. Vad tittar han på?',
    svar: ['Henne', 'Hennes teknik', 'Hantlarna hon aldrig lägger tillbaka', 'Sig själv i spegeln bakom'],
    prata: 'Hur länge får man titta innan det blir att stirra?',
    tid: 8, bild: { bredd: 1.26, hojd: 0.98, y: 0.1 }, saker: [['rack']],
    spar: {
      A: [[0, { x: -0.37, vand: 8, nar: G.CURL_NER, mun: 'allvar' }], [1, { nar: G.CURL_UPP }], [2, { nar: G.CURL_NER }], [3, { nar: G.CURL_UPP }], [4, { nar: G.CURL_NER, bx: 0.9, mot: 14 }], [4.8, { bryn: 0.8 }], [5.6, { bx: 0, mot: 0, mun: 'halvle', nar: G.CURL_UPP, bryn: 0 }], [6.6, { nar: G.CURL_NER }], [7.3, { nar: G.CURL_UPP, mun: 'allvar' }]],
      B: [[0, { x: -0.4, vand: 5, ...G.HOFTER, mun: 'vila', by: -0.3 }], [1.2, { bx: 0.9, mot: 12, by: 0 }], [2.6, { bx: 0, mot: 0, by: 0.4 }], [3.2, { bx: 0.9, mot: 12, by: -0.1 }], [4.3, { bryn: 1, rod: 0.8 }], [4.9, { bx: -0.5, mot: -8, by: 0.5, mun: 'stel', nar: G.NACKE }], [6.4, { bx: 0.6, mot: 6, mun: 'halvle', bryn: 0.2 }], [7.4, {}]],
    } },
  { id: 'highfive', amne: 'gymmet', typ: 'skala', lage: ['kids', 'vuxen'], plats: 'Gymmet, efter passet', vem: ['Alma', 'Samir'], klader: 'gym', fakta: 'rodnad',
    kids: { vem: ['Elsa', 'Hugo'], amne: 'idrotten', plats: 'Efter matchen', andar: ['Glömd på en sekund', 'Byt skola'] },
    fraga: 'Hur pinsam är en missad high five?', andar: ['Glömd på en sekund', 'Byt gym'],
    prata: 'Berätta om en hälsning som gick snett.',
    tid: 8,
    spar: {
      A: [[0, { x: -0.25, vand: 35, mot: 8, bx: 0.6, mun: 'leende' }], [1.2, { nar: G.HIGHFIVE(0.3) }], [2, { bryn: 0.8, mun: 'o' }], [2.8, { nar: G.KNOGE }], [3.6, { mun: 'stel' }], [4.4, { nar: G.NACKE, skrattar: 0.8, mun: 'skratt', rod: 0.85, bryn: 0.3 }], [6.4, { skrattar: 0, mun: 'leende', nar: null }]],
      B: [[0, { x: -0.25, vand: 35, mot: 8, bx: 0.6, mun: 'leende' }], [1.2, { nar: G.KNOGE }], [2, { bryn: 0.8, mun: 'o' }], [2.8, { nar: G.HIGHFIVE(0.3) }], [3.6, { mun: 'stel' }], [4.4, { nar: G.TUMME, skrattar: 0.8, mun: 'skratt', rod: 0.85, bryn: 0.3 }], [6.4, { skrattar: 0, mun: 'leende', nar: null }]],
    } },
  { id: 'vralet', amne: 'gymmet', typ: 'val', lage: ['vuxen'], plats: 'Gymmet, sista repetitionen', vem: ['Samir'], klader: 'gym', haller: { A: { nar: 'hantel', bort: 'hantel' } },
    fraga: '{A} vrålar när han lyfter. Vad vill han säga?',
    svar: ['Det här är tungt', 'Titta på mig', 'Jag är ledig på fredag', 'Ingenting, han har glömt att vi finns'],
    prata: 'Vilket ljud gör du som säger mer än du tror?',
    tid: 8, bild: { bredd: 0.86, hojd: 1.05, y: 0.14 }, saker: [['rack']],
    spar: { A: [[0, { nar: G.CURL_NER, bort: G.CURL_NER, mun: 'allvar', ihop: 0.6 }], [1.2, { ...LYFT, mun: 'gasp', ihop: 1, bryn: -0.6, rod: 0.9, lock: 0.5 }], [3, {}], [3.8, { nar: G.CURL_NER, bort: G.CURL_NER, mun: 'o', ihop: 0, bryn: 0, lock: 0 }], [4.8, { bx: -0.9, mot: -10, mun: 'halvle' }], [5.8, { bx: 0.9, mot: 10 }], [6.8, { bx: 0, mot: 0, nickar: 0.7, mun: 'leende', rod: 0.5 }], [7.6, { nickar: 0 }]] } },

  /* ------------------------------------------------------------ kompisar */
  { id: 'skrattet', amne: 'kompisar', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Soffan, sent', vem: ['Mei', 'Kofi'], kids: { vem: ['Elsa', 'Sam'], plats: 'Fritidsgården' }, sitter: true, fakta: 'skratt',
    fraga: '{A} och {B} kan inte sluta skratta. Vad var det som var så roligt?',
    svar: ['Ingenting särskilt', 'Ett riktigt bra skämt', 'Något som hände för länge sedan', 'Den andras skratt'],
    prata: 'Vem får dig att skratta utan att säga något?',
    tid: 8, saker: [['soffa', { farg: '#2f6b5e' }]],
    spar: {
      A: [[0, { x: -0.2, vand: 30, mot: 10, bx: 0.6, mun: 'halvle' }], [1, { skrattar: 0.5, mun: 'skratt' }], [2.2, { skrattar: 1, mun: 'storskratt', lut: 5, lock: 0.7, nar: { ...G.FOR_MUNNEN, medHuvud: true } }], [4, { lut: -3, nick: -8 }], [5.2, { skrattar: 0.4, mun: 'skratt', lock: 0.1, nick: 0, lut: 2, nar: null }], [6.4, { skrattar: 1, mun: 'storskratt', lock: 0.7, lut: 6 }], [7.4, { skrattar: 0.3, mun: 'leende', lock: 0 }]],
      B: [[0, { x: -0.2, vand: 30, mot: 10, bx: 0.6, mun: 'vila', bryn: 0.4 }], [1.6, { skrattar: 0.5, mun: 'skratt' }], [2.8, { skrattar: 1, mun: 'storskratt', lut: 5, lock: 0.7 }], [4, { nick: 10, nar: { ...G.PANNA, medHuvud: true } }], [5.2, { skrattar: 0.5, nick: 0, lock: 0.1, nar: null, mun: 'skratt' }], [6.4, { skrattar: 1, mun: 'storskratt', lock: 0.7, lut: 6 }], [7.4, { skrattar: 0.3, mun: 'leende', lock: 0 }]],
    } },
  { id: 'utanfor', amne: 'kompisar', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Festen, vid bokhyllan', vem: ['Lea', 'Samir', 'Mei'], kids: { vem: ['Elsa', 'Hugo', 'Saga'], plats: 'Skolgården, lunchrasten', prata: 'Hur kan man med kroppen visa att någon är välkommen in?' }, fakta: 'utanfor',
    fraga: '{A} och {B} viskar och skrattar. {C} står bredvid. Vad känner {C}?',
    svar: ['Jag vill vara med', 'Pratar de om mig?', 'Jag bryr mig inte', 'Jag går härifrån'],
    prata: 'När stod du senast bredvid ett samtal? Vad fick dig in i det, eller ut ur det?',
    tid: 8, bild: { bredd: 1.6, hojd: 1.0, y: 0.08 },
    spar: {
      A: [[0, { x: -0.44, vand: 55, mot: 8, bx: 0.6, pratar: 0.8, mun: 'halvle', lut: 5, nar: { ...G.FOR_MUNNEN, ut: [0.05, -0.03, 0.03] } }], [2, { skrattar: 0.8, mun: 'skratt', pratar: 0 }], [4, { skrattar: 0, pratar: 0.8, mun: 'halvle' }], [6.2, { pratar: 0, skrattar: 0.6, mun: 'skratt' }], [7.4, { skrattar: 0 }]],
      B: [[0, { x: 0.02, vand: 55, mot: 8, bx: 0.6, mun: 'leende', lut: 5 }], [2, { skrattar: 1, mun: 'storskratt' }], [4, { skrattar: 0.2, mun: 'leende', bryn: 0.6 }], [6.2, { skrattar: 1, mun: 'storskratt' }], [7.4, { skrattar: 0.2, mun: 'leende' }]],
      C: [[0, { x: -0.58, vand: 18, mot: 12, bx: 0.8, mun: 'halvle', ...G.PILLAR }], [2, { mun: 'allvar', by: -0.2 }], [3, { bx: 0, by: -0.8, nick: 12, mot: 0, axlar: 0.4 }], [4.6, { bx: 0.8, by: 0, nick: 2, mot: 10, bryn: 0.6, ihop: 0.8 }], [6.2, { bx: -0.6, mot: -10, by: -0.3, mun: 'sur' }], [7.4, {}]],
    } },
  { id: 'detarbra', amne: 'kompisar', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Parkbänken', vem: ['Alma', 'Lea'], kids: { vem: ['Saga', 'Elsa'], plats: 'Utanför klassrummet' }, fakta: 'ansikte',
    fraga: '{A} säger att allt är bra. Vad säger kroppen?',
    svar: ['Fråga en gång till', 'Låt mig vara en stund', 'Jag är bara trött', 'Jag behöver en kram'],
    prata: 'Hur vill du att någon gör när du säger ”det är bra” fast det inte är det?',
    tid: 8.2,
    spar: {
      A: [[0, { x: -0.23, vand: 12, by: -0.6, nick: 10, mun: 'stel', ...G.PILLAR, axlar: 0.35 }], [1.6, { bx: 0.5, by: 0, nick: 2, mun: 'leende', pratar: 0.6 }], [2.8, { pratar: 0, bx: 0, by: -0.7, nick: 12, mun: 'allvar' }], [5, { mun: 'sur', bryn: 0.5, ihop: 0.8 }], [6, { bx: 0.7, mot: 10, by: 0, nick: 3, lock: 0.3 }], [7.4, {}]],
      B: [[0, { x: -0.23, vand: 40, mot: 12, bx: 0.7, mun: 'vila' }], [1.6, { sne: 8, bryn: 0.5, ihop: 0.7 }], [3, { lut: 5, fram: 0.02 }], [4.2, { nar: G.AXELKLAPP, lut: 6 }], [6, { mun: 'halvle', sne: 10 }], [7.4, {}]],
    } },
  { id: 'gaspen', amne: 'kompisar', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Filmkvällen, 23.40', vem: ['Kofi', 'Samir'], kids: { vem: ['Hugo', 'Tage'], plats: 'Filmkvällen, 20.40' }, sitter: true, fakta: 'gasp',
    fraga: '{A} gäspar stort. Vad betyder gäspningen?',
    svar: ['Jag är trött', 'Filmen är tråkig', 'Jag är så trygg här att jag slappnar av', 'Kan någon annan säga att det är dags att gå hem?'],
    prata: 'Gäspade någon vid bordet nyss? Vem smittar dig lättast?',
    tid: 8, saker: [['soffa']], bild: { bredd: 1.2 },
    spar: {
      A: [[0, { x: -0.36, vand: 8, mun: 'vila' }], [0.8, { ...G.STRACK_FRAM }], [1.5, { mun: 'gasp', lock: 1, nick: -10, ...G.STRACK }], [2, {}], [2.6, { ...G.STRACK_FRAM }], [3.3, { mun: 'vila', lock: 0.3, nick: 0, nar: null, bort: null }], [3.8, { lock: 0 }], [5.5, { bx: 0.8, mot: 12, mun: 'halvle' }], [7, {}]],
      B: [[0, { x: -0.34, vand: 8, mun: 'vila' }], [1.4, { bx: 0.8, mot: 10 }], [2.8, { bx: 0, mot: 0, bryn: 0.3 }], [3.6, { mun: 'gasp', lock: 1, nick: -8, nar: G.FOR_MUNNEN }], [5.2, { mun: 'vila', lock: 0.2, nick: 0, nar: null }], [6, { lock: 0, bx: 0.7, mot: 10, mun: 'leende' }], [7, {}]],
    } },
  { id: 'krocken', amne: 'kompisar', typ: 'skala', lage: ['kids', 'vuxen'], plats: 'Hallen, precis innanför dörren', vem: ['Ravi', 'Lea'], kids: { vem: ['Sam', 'Elsa'], andar: ['Ingen märkte något', 'Jag flyttar till en annan stad'] }, fakta: 'kram',
    fraga: 'Hand eller kram? Hur pinsamt blev det?', andar: ['Ingen märkte något', 'Vi ses aldrig mer'],
    prata: 'Hur vet man om någon vill kramas, ta i hand eller bara säga hej?',
    tid: 8,
    spar: {
      A: [[0, { x: -0.3, vand: 40, mot: 8, bx: 0.6, mun: 'leende' }], [1, { nar: G.HANDSLAG(0.012) }], [2, { bryn: 0.9, mun: 'o' }], [2.8, { ...G.OPPNA_ARMAR, x: -0.26 }], [3.8, { mun: 'stel', rod: 0.8 }], [4.6, { x: -0.22, nar: G.HANDSLAG(0.012), bort: G.AXELKLAPP, skrattar: 0.7, mun: 'skratt', bryn: 0.3 }], [6.6, { skrattar: 0.2, mun: 'leende' }]],
      B: [[0, { x: -0.3, vand: 40, mot: 8, bx: 0.6, mun: 'leende' }], [1, { ...G.OPPNA_ARMAR, x: -0.26 }], [2, { bryn: 0.9, mun: 'o' }], [2.8, { nar: null, bort: G.HANDSLAG(-0.012), x: -0.3 }], [3.8, { mun: 'stel', rod: 0.8 }], [4.6, { x: -0.22, nar: G.AXELKLAPP, skrattar: 0.7, mun: 'skratt', bryn: 0.3 }], [6.6, { skrattar: 0.2, mun: 'leende' }]],
    } },

  /* ------------------------------------------------------------ släkten */
  { id: 'julklappen', amne: 'slakten', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Julafton, strax efter Kalle', vem: ['Olle', 'Mei'], kids: { vem: ['Olle', 'Tage'] }, sitter: true, fakta: 'le',
    fraga: '{B} har öppnat julklappen från {A}. Gillar {B} den?',
    svar: ['Ja, på riktigt', 'Nej, men {B} är snäll', '{B} vet inte vad det är', '{B} räknar ut vem den kan ges vidare till'],
    prata: 'Hur ser du ut när du får något du inte vill ha? Visa!',
    tid: 8, saker: [MAT, ['paket', { x: 0.2, z: 0.3 }], ['gran', { x: -0.02 }]],
    spar: {
      A: [[0, { x: -0.3, vand: 40, mot: 10, bx: 0.7, mun: 'leende', bryn: 0.5, nar: B(-0.22, 0.3), bort: B(-0.3, 0.2), lut: 4 }], [3, { nickar: 0.5 }], [4.5, { nickar: 0, mun: 'halvle' }], [6, { mun: 'leende', pratar: 0.5 }], [7.4, { pratar: 0 }]],
      B: [[0, { x: -0.28, vand: 22, by: -0.8, nick: 12, mun: 'vila', nar: B(-0.07, 0.34), bort: B(-0.34, 0.27) }], [1.2, { bryn: 1, mun: 'o' }], [2.2, { mun: 'stel', by: 0, nick: 0, bx: 0.7, mot: 12 }], [3.2, { nickar: 1 }], [4.6, { nickar: 0.2, by: -0.7, bx: 0.1, mot: 0, mun: 'allvar', bryn: 0.3, ihop: 0.6 }], [5.6, { nickar: 0, mun: 'stel', bx: 0.7, mot: 12, by: 0, nar: G.TUMME, ihop: 0 }], [7.2, { nar: B(-0.07, 0.34) }]],
    } },
  { id: 'kramen', amne: 'slakten', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Släktkalaset, i hallen', vem: ['Ingrid', 'Kofi'], fakta: 'beroringskarta',
    kids: { vem: ['Ingrid', 'Tage'], svar: ['Helst inte', 'Okej, men kort', 'Kan vi ta en high five?', 'Jag gillar dig, men inte kramar'], prata: 'Man får alltid säga nej till en kram. Hur kan man säga det snällt, med eller utan ord?' },
    fraga: 'Moster {A} vill kramas. Vad säger {B}s kropp?',
    svar: ['Helst inte', 'Okej, men kort', 'Kan vi inte ta i hand?', 'Hon luktar som hela min barndom'],
    prata: 'Vilka i släkten kramar du, och vilka tar du i hand? Vem bestämde det?',
    tid: 8, bild: { bredd: 1.1, hojd: 1.0, y: 0.08 },
    spar: {
      A: [[0, { x: -0.34, vand: 42, mot: 8, bx: 0.6, mun: 'leende', bryn: 0.6 }], [1, { ...G.OPPNA_ARMAR, x: -0.26, lut: 5, mun: 'storskratt' }], [3, { mun: 'o', bryn: 1, lut: 2 }], [3.8, { nar: G.HIGHFIVE(0.2), bort: null, mun: 'leende', x: -0.27 }], [5.6, { nar: null, nickar: 0.6 }], [7, { nickar: 0 }]],
      B: [[0, { x: -0.3, vand: 35, mot: 8, bx: 0.6, mun: 'halvle' }], [1.2, { axlar: 0.8, lut: -5, mun: 'stel', bryn: 0.8, x: -0.34 }], [2.2, { nar: { lage: 'axel', ut: [0.2, -0.13, 0.12], d: [0.15, 1, 0], n: [1, 0, 0.2], form: 'flat', mitt: 0.05 }, lut: -2 }], [3.8, { nar: G.HIGHFIVE(0.2), axlar: 0.1, lut: 0, mun: 'leende', bryn: 0.2, x: -0.3 }], [5.6, { nar: null, rod: 0.6 }], [7, {}]],
    } },
  { id: 'fragan', amne: 'slakten', typ: 'val', lage: ['vuxen'], plats: 'Släktmiddagen, mellan sillen och snapsen', vem: ['Ingrid', 'Lea'], klader: 'kvall', sitter: true, fakta: 'ansikte',
    fraga: 'Moster {A} frågar om {B} har träffat någon. Vad svarar {B}s kropp?',
    svar: ['Fråga inte', 'Ja, men ingen du får träffa', 'Mer vin, tack', 'Jag har träffat flera'],
    prata: 'Vilken fråga från släkten får dig att le med bara munnen?',
    tid: 8.2, saker: [MAT, ['mat', { x: -0.44 }], ['mat', { x: 0.44 }], ['glas', { x: 0.12, z: 0.33 }], ['ljus', { x: -0.06, z: 0.2 }]],
    spar: {
      A: [[0, { x: -0.27, vand: 42, mot: 12, bx: 0.7, pratar: 1, mun: 'leende', lut: 5, bryn: 0.6, nar: B(-0.2, 0.3), bort: B(-0.3, 0.2) }], [2, { pratar: 0, bryn: 1, sne: 8, fram: 0.03, lut: 8 }], [5, { pratar: 0.8, bryn: 0.5 }], [7, { pratar: 0 }]],
      B: [[0, { x: -0.27, vand: 28, mot: 8, bx: 0.6, mun: 'halvle', nar: B(-0.3, 0.31), bort: B(-0.3, 0.2) }], [2, { mun: 'stel', bryn: 0.7 }], [3, { bx: -0.7, mot: -6, by: 0.3 }], [4, { nar: B(-0.1, 0.34), by: -0.6, bx: 0.2 }], [5.2, { bx: 0.6, by: 0, mot: 8, nickar: 0.6 }], [6.6, { nickar: 0, mun: 'leende', lock: 0.3 }], [7.6, {}]],
    } },
  { id: 'skamtet', amne: 'slakten', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Släktmiddagen, före efterrätten', vem: ['Olle', 'Samir'], kids: { vem: ['Olle', 'Elsa'] }, sitter: true, fakta: 'skratt2',
    fraga: 'Farbror {A} drar sitt skämt. Vad tycker {B}?',
    svar: ['Roligt, faktiskt', 'Jag har hört det tolv gånger', 'Jag skrattar för husfridens skull', 'Jag fattade inte'],
    prata: 'Vem i din släkt skrattar mest åt sina egna skämt?',
    tid: 8, saker: [MAT, ['mat', { x: -0.44 }], ['mat', { x: 0.44 }]],
    spar: {
      A: [[0, { x: -0.27, vand: 35, mot: 10, bx: 0.6, pratar: 1, mun: 'leende', nar: G.PRAT(0.02), bort: B(-0.3, 0.2) }], [1.5, { nar: G.PRAT(0.1), bryn: 0.8 }], [2.6, { pratar: 0, skrattar: 1, mun: 'storskratt', lock: 0.7, nick: -8, nar: B(-0.15, 0.3) }], [5, { skrattar: 0.6, nick: 0, lock: 0.2, bx: 0.7 }], [6.2, { skrattar: 0.2, mun: 'leende', lock: 0, bryn: 0.5 }], [7.4, { skrattar: 0 }]],
      B: [[0, { x: -0.27, vand: 30, mot: 8, bx: 0.6, mun: 'halvle', nar: B(-0.2, 0.31), bort: B(-0.3, 0.2) }], [2.6, { mun: 'stel', bryn: 0.4 }], [3.6, { bx: -0.6, by: -0.2 }], [4.4, { bx: 0.6, by: 0, skrattar: 0.35, mun: 'skratt', nickar: 0.4 }], [5.6, { skrattar: 0, nickar: 0, mun: 'stel' }], [6.6, { by: -0.6, mun: 'halvle' }], [7.4, {}]],
    } },
  { id: 'fornara', amne: 'slakten', typ: 'skala', lage: ['kids', 'vuxen'], plats: 'Minglet på femtioårsfesten', vem: ['Ravi', 'Samir'], fakta: 'avstand',
    fraga: '{A} kliver närmare för varje mening. Hur jobbigt är det för {B}?', andar: ['Helt lugnt', 'Hjälp'],
    prata: 'Vem får stå närmast dig? Hur märker andra var din gräns går?',
    tid: 8.4, bild: { bredd: 1.45, hojd: 1.0, y: 0.1 },
    spar: {
      A: [[0, { x: -0.38, vand: 40, mot: 8, bx: 0.6, pratar: 1, mun: 'leende', nar: G.PRAT(0) }], [1.8, { x: -0.2, lut: 3 }], [3.6, { x: -0.02 }], [5.4, { x: 0.12, fram: 0.03 }], [7.2, {}]],
      B: [[0, { x: -0.3, vand: 35, mot: 8, bx: 0.6, mun: 'halvle' }], [1.8, { lut: -3, mun: 'stel' }], [3, { x: -0.38, lut: -5, bryn: 0.6 }], [4.6, { x: -0.44, lut: -7, axlar: 0.5, ...G.KORS }], [6.2, { x: -0.47, bx: -0.5, by: 0.2 }], [7.2, {}]],
    } },

  /* ------------------------------------------------------------ familjen */
  { id: 'mobilen', amne: 'familjen', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Middagen, en vanlig tisdag', vem: ['Samir', 'Alma'], sitter: true, haller: { A: { nar: 'mobil' } }, fakta: 'mobil',
    kids: { vem: ['Alma', 'Tage'], prata: 'Vilka mobilregler skulle du vilja ha vid matbordet, för både barn och vuxna?' },
    fraga: '{B} berättar något. {A} tittar i mobilen. Vad säger mobilen?',
    svar: ['Vänta lite', 'Det här är viktigare', 'Jag lyssnar med ett halvt öra', 'Jobbet släpper aldrig taget'],
    prata: 'När blev du senast bortvald för en skärm? När valde du själv skärmen?',
    tid: 8, saker: [MAT, ['mat', { x: -0.44, z: 0.34 }], ['mat', { x: 0.42 }]],
    spar: {
      A: [[0, { x: -0.27, vand: 12, nar: G.MOBIL, bort: B(-0.3, 0.22), nick: 14, by: -0.8, mun: 'vila' }], [2, { mun: 'halvle' }], [3.6, { nick: 4, by: 0, bx: 0.7, mot: 10, nickar: 0.6, mun: 'vila' }], [4.4, { nick: 14, by: -0.8, bx: 0, mot: 0, nickar: 0 }], [6.4, { mun: 'leende' }], [7.4, {}]],
      B: [[0, { x: -0.27, vand: 38, mot: 10, bx: 0.7, pratar: 1, mun: 'leende', nar: G.PRAT(0.03), bort: B(-0.3, 0.2) }], [1.6, { nar: G.PRAT(0.1), bryn: 0.6 }], [2.8, { pratar: 0.3, mun: 'halvle', nar: B(-0.2, 0.3) }], [3.6, { pratar: 0.8, bryn: 0.5 }], [4.6, { pratar: 0, mun: 'allvar', bryn: 0 }], [5.4, { axlar: 0.5 }], [6, { axlar: 0, by: -0.7, bx: 0.1, mot: 0, nick: 8, mun: 'sur' }], [7.4, {}]],
    } },
  { id: 'himlandet', amne: 'familjen', typ: 'val', lage: ['kids', 'vuxen'], plats: 'Köket, om diskmaskinen', vem: ['Samir', 'Lea'], fakta: 'forakt',
    kids: { vem: ['Ravi', 'Elsa'], plats: 'Hemma, om läxorna', fakta: null, fraga: '{A} tjatar. {B} himlar med ögonen. Vad betyder himlandet?', svar: ['Jag har hört det hundra gånger', 'Du fattar ingenting', 'Okej då, snart', 'Du har rätt, och det är det värsta'], prata: 'Vad händer i dig när någon himlar med ögonen åt dig?' },
    fraga: '{A} förklarar hur diskmaskinen ska packas. {B} himlar med ögonen. Vad betyder det?',
    svar: ['Jag har hört det hundra gånger', 'Du har fel, men jag orkar inte', 'Jag älskar dig, men sluta prata', 'Det här berättar jag för mina vänner'],
    prata: 'Vilken min hos en partner (eller ett ex) kunde starta ett gräl alldeles själv?',
    tid: 8,
    spar: {
      A: [[0, { x: -0.28, vand: 40, mot: 8, bx: 0.6, pratar: 1, mun: 'allvar', nar: G.PEKA(0.04), bort: G.HOFTER.bort, ihop: 0.5 }], [1.5, { nar: G.PEKA(0.12) }], [3, { nar: G.PEKA(0.02) }], [4.5, { nar: G.PRAT(0.05), bryn: 0.5, ihop: 0 }], [6, { nar: G.PEKA(0.1), ihop: 0.5, bryn: 0 }], [7.4, {}]],
      B: [[0, { x: -0.27, vand: 20, mot: 4, bx: 0.5, mun: 'allvar', ...G.KORS }], [1.5, { by: 0.95, bx: -0.3, sne: -8, nick: -6 }], [2.6, { bx: -0.9, by: 0.5 }], [3.4, { by: 0, bx: 0.5, sne: 0, nick: 0, mun: 'sur', lock: 0.3 }], [4.6, { axlar: 0.6 }], [5.2, { axlar: 0, by: 0.95, bx: 0, nick: -8 }], [6.4, { by: 0, nick: 0, bx: -0.6, mot: -10 }], [7.4, {}]],
    } },
  { id: 'kakburken', amne: 'familjen', typ: 'val', lage: ['kids'], plats: 'Köket, 16.40', vem: ['Alma', 'Tage'],
    fraga: 'Mamma {A} säger ingenting. Vad säger blicken?',
    svar: ['Jag såg det där', 'Sista varningen', 'Lägg tillbaka den', 'Jag försöker att inte skratta'],
    prata: 'Vilken blick hemma hos dig behöver inga ord?',
    tid: 8, bild: { bredd: 1.05, hojd: 1.0, y: 0.04 }, saker: [LJUST, ['burk', { x: 0.18, z: 0.32 }]],
    spar: {
      A: [[0, { x: -0.3, vand: 30, mot: 10, bx: 0.7, by: -0.2, ...G.HOFTER, mun: 'allvar' }], [1.6, { bryn: 1, sne: 6 }], [5.4, { mun: 'halvle', bryn: 0.6 }], [6.6, { mun: 'allvar', bryn: 0.2 }]],
      B: [[0, { x: -0.3, vand: 10, by: -0.8, bx: 0.3, nick: 10, mun: 'halvle', nar: I_BURKEN(-0.06), bort: B(-0.38, 0.26) }], [1.2, { bx: 0.8, by: 0.3, nick: 0, mot: 10, bryn: 1, mun: 'o' }], [2.6, { mun: 'stel' }], [3.6, { nar: B(-0.32, 0.31), rod: 0.8 }], [5, { ...G.OSKYLDIG, mun: 'leende' }], [6.6, { nar: B(-0.32, 0.31), bort: B(-0.38, 0.26), mun: 'halvle' }]],
    } },
  { id: 'soffan', amne: 'familjen', typ: 'val', lage: ['vuxen'], plats: 'Soffan, avsnitt tre', vem: ['Kofi', 'Mei'], klader: 'kvall', sitter: true,
    fraga: '{A} gäspar och sträcker på sig. Vad är gäspningen egentligen?',
    svar: ['En gäspning', 'Världens äldsta trick', 'En fråga', 'Ett svar'],
    prata: 'Vilket är ditt mest genomskinliga trick för att komma närmare någon?',
    tid: 8, bild: { bredd: 0.95, hojd: 0.98, y: 0.12 }, saker: [['soffa', { farg: '#7a2f45' }]],
    spar: {
      A: [[0, { x: -0.17, vand: 6, mun: 'vila', by: -0.1, ...G.PILLAR }], [1, { mun: 'gasp', lock: 1, nick: -8, ...G.JUBEL }], [2.6, { mun: 'vila', lock: 0.2, nick: 0, nar: G.PILLAR.nar, bort: { hos: 'axel', sida: -1, ut: [0.02, 0.05, -0.02], d: [0.7, -0.3, 0.6], n: [0, -0.8, -0.5], form: 'avslappnad' } }], [3.6, { lock: 0, bx: 0.5, mun: 'halvle' }], [5, { bx: 0, by: 0.2, mun: 'vila' }], [7.4, {}]],
      B: [[0, { x: -0.17, vand: 6, mun: 'vila', by: -0.1, ...G.PILLAR }], [1.4, { bx: 0.7, bryn: 0.7 }], [3, { bx: 0.9, mot: 10, bryn: 1, mun: 'halvle' }], [4.2, { bx: 0, mot: 0, bryn: 0.2, mun: 'leende', lut: 5, sne: 10, lock: 0.3 }], [7.4, {}]],
    } },
  { id: 'forsoningen', amne: 'familjen', typ: 'val', lage: ['vuxen'], plats: 'Frukosten, morgonen efter grälet', vem: ['Lea', 'Ravi'], sitter: true, haller: { A: { nar: 'mugg' } }, fakta: 'vanda',
    fraga: 'Det är tyst vid frukosten. {A} räcker fram en kopp kaffe. Vad säger koppen?',
    svar: ['Förlåt', 'Jag har fortfarande rätt', 'Vapenvila', 'Vi pratar inte om det, okej?'],
    prata: 'Vad gör du i stället för att säga förlåt?',
    tid: 8.4, saker: [LJUST, ['mugg', { x: -0.44 }], ['mat', { x: 0.44, farg: '#f3d9a4' }]],
    spar: {
      A: [[0, { x: -0.27, vand: 8, mot: -12, bx: -0.5, mun: 'sur', nar: G.MUGG, bort: B(-0.3, 0.2) }], [1.6, { bx: 0.6, mot: 4 }], [2.4, { bx: -0.4, mot: -8 }], [3.4, { bx: 0.5, mot: 8, nar: { pa: [-0.03, -0.15, 0.33], d: [1, 0.05, 0], n: [0, 0.1, 1], form: 'C', mitt: 0.05 }, lut: 4 }], [5, { mun: 'allvar', bryn: 0.5 }], [6.2, { mun: 'halvle' }], [7.6, {}]],
      B: [[0, { x: -0.27, vand: 8, mot: -12, bx: -0.5, mun: 'sur', ...G.KORS }], [3.8, { bx: 0.5, mot: 6, by: -0.5, bryn: 0.5 }], [5, { by: 0, bx: 0.7, mun: 'allvar' }], [5.8, { nar: { pa: [0.0, -0.16, 0.3], d: [0.9, 0.1, 0.3], n: [0, 0.1, -1], form: 'C', mitt: 0.07 }, bort: B(-0.3, 0.2) }], [6.6, { mun: 'halvle', rod: 0.6 }], [7.6, {}]],
    } },
  { id: 'syskonen', amne: 'familjen', typ: 'val', lage: ['kids'], plats: 'Soffan, en söndag', vem: ['Elsa', 'Hugo'], sitter: true,
    fraga: 'Syskonbråk i soffan. Vem började?',
    svar: ['{A}', '{B}', 'Båda två', 'Spelar ingen roll, båda förlorar skärmtid'],
    prata: 'Vad gör ett syskon eller en kompis med kroppen som retar dig mest?',
    tid: 8, saker: [['soffa', { farg: '#2f6b5e' }]],
    spar: {
      A: [[0, { x: -0.2, vand: 5, mun: 'allvar', ...G.KORS, bx: -0.3 }], [1.4, { bx: 0.8, ihop: 0.8, bryn: -0.4, mun: 'sur' }], [2.2, { bx: -0.5, mot: -12, vand: -8 }], [3.6, { bx: 0.9, mot: 10, vand: 10, nar: G.STOPP, pratar: 1 }], [5, { pratar: 0, nar: G.KORS.nar, vand: -5, mot: -10, bx: -0.5, by: 0.8 }], [7.4, {}]],
      B: [[0, { x: -0.2, vand: 25, mot: 10, bx: 0.7, mun: 'leende' }], [0.8, { nar: PETA }], [1.4, { nar: null }], [2, { nar: PETA }], [2.6, { nar: null, skrattar: 0.6, mun: 'skratt' }], [3.8, { skrattar: 0, ...G.OSKYLDIG, bryn: 1, mun: 'o' }], [5.4, { nar: null, bort: null, mun: 'halvle', bx: -0.2, by: 0.5 }], [7.4, {}]],
    } },

  /* ------------------------------------------------------------ skolan (kids) */
  { id: 'redovisningen', amne: 'skolan', typ: 'skala', lage: ['kids'], plats: 'Klassrummet, din tur', vem: ['Hugo'], fakta: 'stralkastare',
    fraga: '{A} ska redovisa inför klassen. Hur nervös är {A}?', andar: ['Lugn som en filbunke', 'Vill sjunka genom golvet'],
    prata: 'Vad gör din kropp när du är nervös? Vad brukar hjälpa?',
    tid: 8, bild: { bredd: 0.75, hojd: 0.8, y: -0.06 }, saker: [['tavla', { x: 0, b: 0.5, y: 0.3 }]],
    spar: { A: [[0, { ...G.PILLAR, by: -0.7, nick: 10, mun: 'allvar', rod: 0.4 }], [1.4, { by: 0, nick: 0, mun: 'stel', rod: 0.7, bryn: 0.6, ihop: 0.6 }], [2.4, { bx: -0.8 }], [3, { bx: 0.8 }], [3.8, { bx: 0, by: -0.6, nick: 8, rod: 0.95, nar: G.NACKE }], [5.2, { axlar: 0.7 }], [6, { axlar: 0, nar: G.PILLAR.nar, by: 0, nick: 0, mun: 'halvle', bryn: 0.3, ihop: 0, rod: 0.6 }], [7.4, {}]] } },
  { id: 'lararen', amne: 'skolan', typ: 'val', lage: ['kids'], plats: 'Mattelektionen', vem: ['Elsa', 'Saga'], sitter: true,
    fraga: 'Läraren letar efter någon som kan svara. Vad gör {A} och {B}?',
    svar: ['Gör sig osynliga', 'Kan svaret men vågar inte', 'Hoppas att någon annan räcker upp handen', 'Tänker på helt andra saker'],
    prata: 'Varför är det läskigt att räcka upp handen, fast man kan?',
    tid: 8, bild: { bredd: 1.0, hojd: 0.95, y: 0.04 }, saker: [LJUST, ['tavla', { x: 0, b: 0.7, y: 0.42 }]],
    spar: {
      A: [[0, { x: -0.27, vand: 5, nar: B(-0.2, 0.31), bort: B(-0.32, 0.24), mun: 'vila' }], [1, { by: -0.9, nick: 14, bryn: 0.4 }], [2.4, { nar: B(-0.14, 0.33) }], [3, { nar: B(-0.2, 0.31) }], [3.6, { nar: B(-0.14, 0.33) }], [4.6, { bx: 0.9, by: -0.3, nick: 6, mot: 8 }], [5.4, { bx: 0, by: -0.9, nick: 14, mot: 0, mun: 'stel' }], [7.4, {}]],
      B: [[0, { x: -0.27, vand: 5, nar: B(-0.2, 0.31), bort: B(-0.32, 0.24), mun: 'vila' }], [1.2, { bx: -0.9, mot: -14, by: 0.3 }], [3, { nar: G.HAR }], [4.6, { bx: 0.9, mot: 8, by: 0 }], [5.4, { bx: -0.9, mot: -14, by: 0.4, mun: 'stel', nar: B(-0.2, 0.31) }], [7.4, {}]],
    } },
  { id: 'nyiklassen', amne: 'skolan', typ: 'val', lage: ['kids'], plats: 'Korridoren, första dagen', vem: ['Saga', 'Hugo'], fakta: 'nick',
    fraga: '{A} är ny i klassen. {B} vinkar. Vad säger vinkningen?',
    svar: ['Kom och var med oss', 'Hej bara', 'Jag var också ny en gång', 'Jag vill veta vem du är'],
    prata: 'Vad gjorde någon en gång som fick dig att känna dig välkommen?',
    tid: 8, bild: { bredd: 1.15, hojd: 0.95, y: -0.02 }, saker: [['skap']],
    spar: {
      A: [[0, { x: -0.4, vand: 5, ...G.PILLAR, by: -0.6, nick: 8, mun: 'allvar', axlar: 0.4 }], [1.5, { bx: -0.6, by: 0 }], [2.6, { bx: 0.8, mot: 10, nick: 0 }], [3.6, { bryn: 0.8 }], [4.6, { mun: 'halvle', axlar: 0, nar: { ...G.VINK(0), ut: [-0.04, 0.1, 0.1] } }], [6.4, { mun: 'leende', nar: G.PILLAR.nar }], [7.4, {}]],
      B: [[0, { x: -0.24, vand: 20, mot: 6, bx: 0.3, mun: 'vila' }], [2, { bx: 0.8, mot: 12, bryn: 0.6 }], [2.8, { mun: 'leende', nar: G.VINK(0.25) }], [3.2, { nar: G.VINK(-0.25) }], [3.6, { nar: G.VINK(0.25) }], [4, { nar: G.VINK(-0.25) }], [4.4, { nar: G.VINK(0.1), nickar: 0.6 }], [5.6, { nar: null, nickar: 0 }], [7.4, {}]],
    } },

  /* ------------------------------------------------------------ idrotten (kids) */
  { id: 'missen', amne: 'idrotten', typ: 'val', lage: ['kids'], plats: 'Straffen, sista minuten', vem: ['Tage', 'Elsa'], klader: 'gym', fakta: 'beroring',
    fraga: '{A} missade straffen. {B} lägger handen på axeln. Vad säger handen?',
    svar: ['Strunt i det', 'Vi tar nästa', 'Jag har också missat', 'Du är fortfarande med i laget'],
    prata: 'Vad vill du helst att en lagkompis gör när det har gått dåligt?',
    tid: 8, bild: { bredd: 1.05, hojd: 0.98, y: 0 }, saker: [['mal']],
    spar: {
      A: [[0, { x: -0.26, vand: 10, nick: 16, by: -0.8, mun: 'sur', nar: G.PANNA, lock: 0.7 }], [2, { nar: null, lock: 0.2 }], [3.6, { axlar: 0.3 }], [4.6, { bx: 0.7, mot: 10, nick: 4, by: 0.2, mun: 'allvar', axlar: 0 }], [5.8, { mun: 'halvle' }], [7.4, {}]],
      B: [[0, { x: -0.36, vand: 40, mot: 8, bx: 0.6, mun: 'allvar', bryn: 0.4, ihop: 0.6 }], [1.4, { x: -0.26 }], [2.6, { nar: G.AXELKLAPP, sne: 8, lut: 3 }], [4.6, { mun: 'halvle', ihop: 0 }], [5.8, { pratar: 0.6, mun: 'leende' }], [7.4, { pratar: 0 }]],
    } },
  { id: 'lagvalet', amne: 'idrotten', typ: 'val', lage: ['kids'], plats: 'Idrottssalen, lagen ska väljas', vem: ['Sam', 'Hugo', 'Saga'], klader: 'gym', fakta: 'utanfor',
    fraga: '{A} och {B} väljer lag. {C} står kvar. Vad känner {C}?',
    svar: ['Välj mig, snälla', 'Jag bryr mig inte (jo)', 'Det är alltid så här', 'Jag är bättre än de tror'],
    prata: 'Finns det bättre sätt att dela in lag? Hitta på ett.',
    tid: 8, bild: { bredd: 1.84, hojd: 1.0, y: 0 },
    spar: {
      A: [[0, { x: -0.64, vand: 10, mun: 'vila', bx: 0.3, ...G.KORS }], [1.5, { nar: PEK_FRAM, bort: null, mun: 'leende', pratar: 0.6 }], [2.6, { ...G.KORS, pratar: 0 }], [5.2, { bx: 0.9, mot: 10 }], [7.4, {}]],
      B: [[0, { x: 0.06, vand: -5, mun: 'vila', ...G.HOFTER, bx: -0.2 }], [3.4, { nar: PEK_FRAM, pratar: 0.6, mun: 'leende' }], [4.4, { nar: G.HOFTER.nar, pratar: 0 }], [5.4, { bx: -0.8, mot: -10 }], [6, { nar: G.VINK(0.2), mun: 'leende' }], [6.4, { nar: G.VINK(-0.2) }], [6.8, { nar: G.VINK(0.2) }], [7.4, {}]],
      C: [[0, { x: -0.56, vand: 8, ...G.PILLAR, by: -0.3, mun: 'halvle', bx: 0.5 }], [1.5, { by: 0.1, bryn: 0.9, bx: 0.7, mun: 'leende' }], [2.6, { bryn: 0.2, mun: 'allvar', by: -0.5 }], [3.4, { by: 0.1, bryn: 0.9, bx: 0.7 }], [4.4, { by: -0.9, nick: 14, bx: 0, mun: 'sur', axlar: 0.5, bryn: 0.5, ihop: 0.8 }], [6.2, { by: 0, nick: 2, bx: 0.7, bryn: 0.9, ihop: 0 }], [6.8, { mun: 'leende', axlar: 0 }], [7.4, {}]],
    } },
  { id: 'segern', amne: 'idrotten', typ: 'skala', lage: ['kids'], plats: '2–1 i sista minuten', vem: ['Hugo', 'Tage'], klader: 'gym',
    fraga: '{A} gjorde mål. Hur mycket får man fira?', andar: ['En liten nick', 'Glida på knäna runt hela planen'],
    prata: 'Hur ser en bra vinnare ut? Och en bra förlorare?',
    tid: 8, bild: { bredd: 1.1, hojd: 1.22, y: 0.0 }, saker: [['mal']],
    spar: {
      A: [[0, { x: -0.3, vand: 5, ...G.JUBEL, mun: 'storskratt', lock: 0.6 }], [0.5, { y: 0.07 }], [1, { y: 0 }], [1.5, { y: 0.07 }], [2, { y: 0, lock: 0 }], [2.8, { bx: 0.8, mot: 10, mun: 'leende' }], [3.8, { nar: null, bort: null, mun: 'halvle', bryn: 0.5 }], [5, { x: -0.24, vand: 35, nar: G.HANDSLAG(0.012) }], [7.2, {}]],
      B: [[0, { x: -0.32, vand: 5, nick: 14, by: -0.8, mun: 'sur', ...G.HOFTER }], [2.4, { bx: 0.6, by: -0.2, nick: 6 }], [3.8, { bx: -0.6, by: -0.4 }], [5, { x: -0.26, vand: 35, bx: 0.7, by: 0, nick: 0, nar: null, bort: G.HANDSLAG(-0.012), mun: 'allvar' }], [6.2, { mun: 'halvle', nickar: 0.5 }], [7.2, { nickar: 0 }]],
    } },
  { id: 'tranaren', amne: 'idrotten', typ: 'val', lage: ['kids'], plats: 'Träningen, en tisdag', vem: ['Samir', 'Saga'], klader: 'gym', fakta: 'kors',
    fraga: 'Tränaren {A} står med armarna i kors. Vad tänker {A}?',
    svar: ['Bra jobbat', 'Det där får vi träna mer på', 'Jag fryser', 'Vad blir det till middag?'],
    prata: 'Vem ser sur ut fast den inte är det? Hur vet man skillnaden?',
    tid: 8, bild: { bredd: 1.1, hojd: 1.08, y: 0.04 },
    spar: {
      A: [[0, { x: -0.3, vand: 10, ...G.KORS, mun: 'allvar', ihop: 0.8, bryn: -0.4, bx: 0.5 }], [2, { bx: -0.5 }], [3.4, { bx: 0.6, mot: 8, by: -0.3 }], [4.6, { ihop: 0, bryn: 0.6, mun: 'leende', nar: G.TUMME, nickar: 0.7 }], [6.4, { nickar: 0 }], [7.4, {}]],
      B: [[0, { x: -0.3, vand: 25, mot: 10, bx: 0.7, by: 0.4, ...G.PILLAR, mun: 'allvar', bryn: 0.6, ihop: 0.7, axlar: 0.4 }], [2, { by: -0.6, bx: 0.2 }], [3.4, { by: 0.4, bx: 0.7 }], [4.8, { mun: 'leende', ihop: 0, axlar: 0, bryn: 0.8 }], [5.6, { nar: G.TUMME }], [7.4, {}]],
    } },

  /* ------------------------------------------------------------ bilder till faktakorten */
  { id: 'd-logn', amne: 'kompisar', lage: ['kids', 'vuxen'], kort: [], plats: '', vem: ['Samir'], tid: 7.6, bild: { bredd: 0.8, hojd: 0.95 },
    spar: { A: [[0, { nar: G.NACKE, bx: 0.9, by: 0.2, mot: 10, mun: 'stel', pratar: 0.6, rod: 0.5 }], [2, { bx: -0.8, mot: -8 }], [3.4, { bx: 0, by: 0, mot: 0, pratar: 0.8, nar: G.PRAT(0, 0.02) }], [5, { bx: 0.9, by: -0.3, nar: G.NACKE }], [6.8, {}]] } },
  { id: 'd-kraft', amne: 'jobbet', lage: ['kids', 'vuxen'], kort: [], plats: '', vem: ['Alma'], klader: 'jobb', tid: 6, bild: { bredd: 0.8, hojd: 0.95 },
    spar: { A: [[0, { ...G.HOFTER, nick: -5, mun: 'leende' }], [2, { bryn: 0.5, bx: 0.6 }], [3.5, { bx: -0.6 }], [5, { bx: 0, bryn: 0 }]] } },
  { id: 'd-blick', amne: 'kompisar', lage: ['kids', 'vuxen'], kort: [], plats: '', vem: ['Mei'], tid: 6.6, bild: { bredd: 0.74, hojd: 0.86, y: 0.14 },
    spar: { A: [[0, { mun: 'halvle', by: 0.1 }], [3.3, { lock: 0.1 }], [3.9, { by: -0.8, bx: -0.3, nick: 8, mun: 'leende', rod: 0.6 }], [5.4, { by: 0.1, bx: 0, nick: 0, mun: 'halvle' }]] } },
  { id: 'd-kram', amne: 'slakten', lage: ['kids'], kort: [], plats: '', vem: ['Ingrid', 'Tage'], tid: 8, bild: { bredd: 0.95, hojd: 1.0, y: 0.04 },
    spar: {
      A: [[0, { x: -0.3, vand: 45, mot: 8, bx: 0.6, mun: 'leende', ...G.OPPNA_ARMAR }], [1.4, { x: -0.17, vand: 62, ...G.KRAM_OVER, lock: 0.7 }], [6, { lock: 0.7 }], [7, { x: -0.3, vand: 45, ...G.OPPNA_ARMAR, lock: 0 }]],
      B: [[0, { x: -0.3, vand: 45, mot: 8, bx: 0.6, mun: 'leende', ...G.OPPNA_ARMAR }], [1.4, { x: -0.17, vand: 60, ...G.KRAM_UNDER, bort: null, lock: 0.7 }], [6, { lock: 0.7 }], [7, { x: -0.3, vand: 45, ...G.OPPNA_ARMAR, lock: 0 }]],
    } },
  { id: 'd-publik', amne: 'kompisar', lage: ['kids', 'vuxen'], kort: [], plats: '', vem: ['Lea'], tid: 7, bild: { bredd: 0.74, hojd: 0.9, y: 0.12 },
    spar: { A: [[0, { nar: G.HAKA, bort: { ...G.KORS.bort }, mun: 'halvle', sne: 6, bryn: 0.4 }], [2.4, { bryn: 1, sne: -4 }], [4, { mun: 'leende', nickar: 0.5 }], [5.6, { nickar: 0, bryn: 0.4, sne: 6 }]] } },
];

/* Kort i ämnet Missförstånd som lånar en animation som redan finns. */
const LANADE = [
  variant(NYA.find((s) => s.id === 'mobilen'), { id: 'mobilen-hjalp', amne: 'missar', hjalp: true, fakta: 'phubbing', vem: ['Kofi', 'Lea'], plats: 'Middagen, en vanlig torsdag', kids: { vem: ['Samir', 'Saga'], fakta: null },
    fraga: '{B} berättar. {A} scrollar. Vad hade hjälpt?', svar: ['Mobilen i ett annat rum', '”Lyssnar du?”', 'Att {B} skickar det som sms i stället', 'Fem minuter mobil, sen bara mat'], prata: 'Vilken mobilregel skulle ni kunna enas om här och nu?' }),
];

export const SCENER = [...KARLEK, ...NYA, ...MISSAR, ...LANADE];
export const scenMed = (id) => { const s = SCENER.find((x) => x.id === id); if (!s) throw new Error('Okänd scen: ' + id); return s; };
