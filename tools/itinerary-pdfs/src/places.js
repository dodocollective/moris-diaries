// [lat, lng, approximate?]  Coordinates from the Island Deck content where it has them; the rest worked out by hand.
// approx = 1 means the pin shows the area, not the exact door.
const P = {
  flicenflac: [-20.2792, 57.3688], lapreneuse: [-20.3418, 57.3633], thebay: [-20.3440, 57.3645, 1],
  earths: [-20.4400, 57.3730], chamarelfalls: [-20.4430, 57.3850, 1], chamarelresto: [-20.4240, 57.3830, 1], chamarelvillage: [-20.4300, 57.3960, 1],
  lemornebeach: [-20.4555, 57.3115], dinarobin: [-20.4505, 57.3135, 1], lemorne: [-20.4500, 57.3260, 1], laprairie: [-20.4760, 57.3500, 1], maconde: [-20.4882, 57.3720],
  petrin: [-20.4060, 57.4810, 1], brgfalls: [-20.4010, 57.4560, 1], brgview: [-20.4110, 57.4440, 1], grandbassin: [-20.4180, 57.4910], boischeri: [-20.4260, 57.5250, 1],
  rochester: [-20.4985, 57.5205, 1], grisgris: [-20.5240, 57.5325], pomponette: [-20.5060, 57.4593, 1], rivgalets: [-20.5130, 57.4960, 1], telfair: [-20.5180, 57.5180, 1],
  rivanguillesbridge: [-20.5000, 57.5560, 1], lavanille: [-20.4960, 57.5640, 1],
  market: [-20.1605, 57.5045], citadel: [-20.1640, 57.5106], caudan: [-20.1620, 57.4985], eureka: [-20.2282, 57.5290, 1],
  pamplemousses: [-20.1046, 57.5797], aventure: [-20.0997, 57.5738], capmal: [-19.9843, 57.6139], montchoisy: [-20.0237, 57.5523], grandbaie: [-20.0083, 57.5822],
  bazaar: [-20.0120, 57.5850, 1], eden: [-20.0030, 57.5730, 1], bainboeuf: [-19.9890, 57.6020, 1], pereybere: [-19.9927, 57.5892],
  trouauxbiches: [-20.0347, 57.5459], laplage: [-20.0385, 57.5430, 1], bluesafari: [-20.0315, 57.5475, 1],
  cerfs: [-20.2720, 57.8030], troudeaudouce: [-20.2400, 57.7870], bellemare: [-20.1948, 57.7745, 1], aquacity: [-20.2020, 57.7760, 1], grse: [-20.2811, 57.7728, 1],
  crystalrock: [-20.4205, 57.3290, 1], benitiers: [-20.4170, 57.3330], casenoyale: [-20.4103, 57.3676, 1], blackriverbay: [-20.3600, 57.3560, 1], tamarinbay: [-20.3278, 57.3757],
  saltpans: [-20.3305, 57.3810, 1], tamarinriver: [-20.3240, 57.3780, 1], tamarinbeach: [-20.3278, 57.3757],
  helibelombre: [-20.5020, 57.4020, 1], albion: [-20.2127, 57.4046, 1], sugarbeach: [-20.2880, 57.3652, 1],
  casela: [-20.2908, 57.4045], tamarinfalls: [-20.3530, 57.4590, 1], harasdumorne: [-20.4480, 57.3200, 1], vallee: [-20.4600, 57.4770, 1],
  mahebourg: [-20.4078, 57.7000], bluebay: [-20.4432, 57.7125], esny: [-20.4300, 57.7205, 1],
  ileauxphares: [-20.3940, 57.7770, 1], aigrettes: [-20.4200, 57.7310], ambre: [-20.0360, 57.6990, 1], grandgaube: [-20.0072, 57.6620]
};
const approxUsed = new Set();
// pin(n, key, label)
function pin(n, key, label) { const p = P[key]; if (!p) throw new Error('no place ' + key); if (p[2]) approxUsed.add(key); return { n, lat: p[0], lng: p[1], label, key }; }
module.exports = { P, pin, approxUsed };
