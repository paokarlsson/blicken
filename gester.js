/* Gester: färdiga handposer att sätta ihop scener av. Se scen3d.js för koordinaterna.
 * nar är handen närmast kameran och bort den andra. För en ensam figur är nar högerhanden (till vänster i bild). */
export const PA_BORDET = (x, z = 0.3, hall = 1) => ({ pa: [x, -0.225, z], d: [0.9 * hall, -0.1, 0.15], n: [0, -1, 0.05], form: 'avslappnad', bekvam: 0.3 });
export const KORS = { nar: { lage: 'bröst', ut: [0.05, -0.09, 0.1], d: [1, 0.12, 0.1], n: [0, 0, -1], form: 'avslappnad', mitt: 0.05 }, bort: { lage: 'bröst', ut: [-0.05, -0.05, 0.05], d: [-1, 0.1, 0.1], n: [0, 0, -1], form: 'avslappnad', mitt: 0.05 } };
export const PILLAR = { nar: { lage: 'mage', ut: [0.02, 0.0, 0.07], d: [1, -0.25, 0.1], n: [0, 0, -1], form: 'avslappnad', mitt: 0.05 }, bort: { lage: 'mage', ut: [-0.02, -0.015, 0.045], d: [-1, -0.2, 0.1], n: [0, 0, -1], form: 'avslappnad', mitt: 0.05 } };
export const HOFTER = { nar: { lage: 'höft', ut: [-0.04, 0.07, -0.03], d: [0.3, -0.45, 0.85], n: [1, 0.1, -0.2], form: 'avslappnad', mitt: 0.05 }, bort: { lage: 'höft', ut: [0.04, 0.07, -0.03], d: [0.15, -0.45, 0.85], n: [-1, 0.1, -0.2], form: 'avslappnad', mitt: 0.05 } };
export const FLEX = { nar: { lage: 'axel', ut: [-0.13, 0.2, 0.02], d: [0.6, 0.8, 0], n: [0.7, -0.5, 0.3], form: 'knuten', mitt: 0.04 }, bort: { lage: 'axel', ut: [0.13, 0.2, 0.02], d: [-0.6, 0.8, 0], n: [-0.7, -0.5, 0.3], form: 'knuten', mitt: 0.04 } };
export const JUBEL = { nar: { lage: 'axel', ut: [-0.1, 0.4, 0.03], d: [-0.3, 1, 0], n: [0, 0, 1], form: 'spret', mitt: 0.04 }, bort: { lage: 'axel', ut: [0.1, 0.4, 0.03], d: [0.3, 1, 0], n: [0, 0, 1], form: 'spret', mitt: 0.04 } };
export const HAKA = { lage: 'haka', ut: [0, -0.02, 0.01], d: [0.3, 1, -0.1], n: [0.2, 0, -1], form: 'avslappnad', mitt: 0.1 };
// Handen ligger mot kindens sida, med fingrarna upp mot örat, så att ansiktet syns.
export const KIND = { lage: 'kind', ut: [0.03, -0.05, -0.03], d: [-0.1, 0.9, -0.4], n: [-1, 0, -0.25], form: 'avslappnad', mitt: 0.1 };
export const PANNA = { lage: 'panna', ut: [0, -0.01, 0.015], d: [0.5, 0.85, 0.1], n: [0, 0, -1], form: 'flat' };
export const NACKE = { lage: 'öra', ut: [0.03, 0.04, -0.09], d: [0.6, 0.7, -0.1], n: [0.2, -0.2, 1], form: 'avslappnad', mitt: 0.07 };
export const FOR_MUNNEN = { lage: 'mun', ut: [0, -0.02, 0.03], d: [0.93, 0.3, 0.05], n: [0, 0, -1], form: 'flat', mitt: 0.1 };
export const VINK = (v = 0) => ({ lage: 'axel', ut: [-0.1, 0.27, 0.08], d: [v, 1, 0], n: [0, 0, 1], form: 'spret', mitt: 0.05 });
export const TUMME = { lage: 'axel', ut: [0.0, -0.04, 0.22], d: [0.1, 0.2, 1], n: [1, 0, 0], form: 'tum', mitt: 0.03 };
export const PEKA = (y = 0.06) => ({ lage: 'bröstsida', ut: [0.16, y, 0.14], d: [1, 0.08, 0.15], n: [0, -1, 0], form: 'pek', mitt: 0.05 });
export const STOPP = { lage: 'axel', ut: [0.2, -0.02, 0.12], d: [0.1, 1, 0], n: [1, 0, 0.25], form: 'flat', mitt: 0.07 };
export const MOBIL = { lage: 'bröst', ut: [0.02, -0.03, 0.17], d: [0.25, 0.85, 0.45], n: [0, 0.45, -1], form: 'hallhand', mitt: 0.06 };
export const CURL_NER = { lage: 'höft', ut: [0, 0.03, 0.13], d: [0, -0.25, 1], n: [0, 1, 0.2], form: 'knuten', mitt: 0.03 };
export const CURL_UPP = { lage: 'axel', ut: [0, -0.03, 0.15], d: [0, 1, 0.25], n: [0, 0.2, -1], form: 'knuten', mitt: 0.03 };
export const MUGG = { lage: 'bröst', ut: [0.07, -0.07, 0.12], d: [1, 0.05, 0], n: [0, 0.1, 1], form: 'C', mitt: 0.05 };
export const MUGG_DRICK = { lage: 'mun', ut: [0.0, -0.05, 0.03], d: [0.8, 0.55, 0.2], n: [0.2, -0.35, 0.9], form: 'C', mitt: 0.05 };
/** Handslag: din hand möter den andras mitt emellan er. A använder nar och B bort (bådas högerhand). */
export const HANDSLAG = (z = 0.012) => ({ pa: [0.02, -0.06, 0.24 + z], d: [1, 0.05, 0], n: [0, 0, z > 0 ? -1 : 1], form: 'hallhand', mitt: 0.08 });
export const HIGHFIVE = (y = 0.4) => ({ pa: [-0.012, y, 0.16], d: [0.05, 1, 0], n: [1, 0, 0], form: 'flat', mitt: 0.1 });
/** Kram: armarna om den andra. */
export const KRAM_OVER = { nar: { hos: 'axel', sida: -1, ut: [0, 0.03, 0.04], d: [0.9, 0.35, -0.2], n: [0, -0.6, -0.8] }, bort: { hos: 'axel', sida: 1, ut: [0.02, 0.0, -0.03], d: [0.9, -0.1, -0.3], n: [0, -1, 0] } };
export const KRAM_UNDER = { nar: { hos: 'höft', ut: [0, 0.12, 0.11], d: [0.95, 0.1, -0.2], n: [0.2, 0, -1] } };
export const AXELKLAPP = { hos: 'axel', sida: 1, ut: [0, 0.01, 0.03], d: [0.9, 0.35, -0.1], n: [0.1, -0.5, -0.8], form: 'avslappnad' };
export const OPPNA_ARMAR = { nar: { lage: 'axel', ut: [-0.02, -0.08, 0.22], d: [0.5, 0.2, 0.8], n: [0.6, 0.3, -0.6], form: 'spret', mitt: 0.06 }, bort: { lage: 'axel', ut: [0.2, -0.06, 0.1], d: [0.9, 0.3, 0.2], n: [-0.3, 0.3, -0.9], form: 'spret', mitt: 0.06 } };
export const KNOGE = { pa: [-0.012, 0.0, 0.2], d: [1, 0, 0], n: [0, -1, 0], form: 'knuten', mitt: 0.06 };
export const OSKYLDIG = { nar: { lage: 'axel', ut: [-0.06, 0.04, 0.15], d: [-0.25, 1, 0], n: [0, 0, 1], form: 'spret', mitt: 0.05 }, bort: { lage: 'axel', ut: [0.06, 0.04, 0.15], d: [0.25, 1, 0], n: [0, 0, 1], form: 'spret', mitt: 0.05 } };
/** En hand som pratar. y flyttar den upp eller ner. */
// Varje hand pratar på sin egen sida om kroppen, så att två pratande händer inte hamnar på varandra.
export const PRAT = (y = 0, x = 0.1) => ({ lage: 'bröstsida', ut: [x - 0.04, y - 0.02, 0.2], d: [0.5, 0.8, 0.3], n: [0.2, 0.3, 1], form: 'spret', fri: true });
/** Sträck på sig: båda nävarna rakt upp, nära det egna huvudet. */
// På väg upp till och ner från sträckningen går nävarna framför axlarna, så att armbågarna inte svänger ut över den som sitter bredvid.
export const STRACK_FRAM = { nar: { lage: 'axel', ut: [0, -0.03, 0.2], d: [0, 1, 0.15], n: [0, 0, 1], form: 'knuten', mitt: 0.04 }, bort: { lage: 'axel', ut: [0, -0.03, 0.2], d: [0, 1, 0.15], n: [0, 0, 1], form: 'knuten', mitt: 0.04 } };
export const STRACK = { nar: { lage: 'axel', ut: [-0.03, 0.36, 0.02], d: [-0.12, 1, 0], n: [0, 0, 1], form: 'knuten', mitt: 0.04 }, bort: { lage: 'axel', ut: [-0.05, 0.36, 0.02], d: [-0.1, 1, 0], n: [0, 0, 1], form: 'knuten', mitt: 0.04 } };
export const HAR = { lage: 'tinning', ut: [-0.005, 0.0, 0.01], d: [0.3, 1, -0.2], n: [0.8, 0, -0.5], form: 'avslappnad', mitt: 0.1 };
/** Titta på klockan: handleden upp framför bröstet, handryggen uppåt. */
export const KLOCKA = { lage: 'bröst', ut: [0.03, -0.03, 0.16], d: [1, 0.1, 0.1], n: [0, -0.5, -0.9], form: 'knuten', mitt: 0.02 };
export const MOT_TAVLAN = { lage: 'axel', ut: [-0.1, 0.2, -0.02], d: [-0.35, 0.8, -0.45], n: [0, 0.3, 1], form: 'pek', mitt: 0.05 };
