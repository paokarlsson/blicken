/* Vilka som är barn och vuxna, och reglerna för vad som får visas i vilket läge. Ren logik, utan ritning. */
export const BARNNAMN = ['Tage', 'Sam', 'Elsa', 'Hugo', 'Saga'];
export const VUXENNAMN = ['Alma', 'Samir', 'Ingrid', 'Kofi', 'Nora', 'Mei', 'Olle', 'Lea', 'Ravi'];
export const LAGEN = ['kids', 'vuxen'];

/**
 * Scenen så som den ska visas i läget: kidsläget kan byta ut personer och texter (scen.kids).
 * {A}, {B} och {C} i texterna blir personernas namn. Fel om scenen inte får visas i läget:
 * barn får aldrig vara med i vuxenläget eller i ämnet kärlek, och kidsläget visar bara scener märkta kids.
 */
export function losScen(scen, lage) {
  if (!LAGEN.includes(lage)) throw new Error('Okänt läge: ' + lage);
  if (!scen.lage.includes(lage)) throw new Error(`${scen.id}: finns inte i läget ${lage}`);
  const s = lage === 'kids' ? { ...scen, ...scen.kids } : { ...scen };
  delete s.kids;
  for (const n of s.vem) if (!BARNNAMN.includes(n) && !VUXENNAMN.includes(n)) throw new Error(`${scen.id}: okänd person ${n}`);
  const barn = s.vem.some((n) => BARNNAMN.includes(n));
  if (s.amne === 'karlek' && (lage === 'kids' || barn)) throw new Error(`${scen.id}: kärleksscener är bara för vuxna`);
  if (lage === 'vuxen' && barn) throw new Error(`${scen.id}: barn i vuxenläget`);
  const namn = (t) => (typeof t === 'string' ? t.replace(/\{([ABC])\}/g, (_, b) => s.vem['ABC'.indexOf(b)] || '') : t);
  for (const f of ['fraga', 'prata', 'plats']) s[f] = namn(s[f]);
  for (const f of ['svar', 'andar']) if (s[f]) s[f] = s[f].map(namn);
  return s;
}
