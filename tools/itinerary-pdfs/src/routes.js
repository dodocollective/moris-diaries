// The two 7-day routes: First-Timer's (MD7-CLS) and Honeymoon (MD7-HNY), dealt as a hand from the Island Deck.
const L = require('./lib'), T = require('./parts'), { pin } = require('./places');
const { esc, URL } = L;
const GYG = { geo: 'https://gyg.me/ItxxC8O', cat: 'https://gyg.me/9okuVIDd', speed: 'https://gyg.me/dDQFFWzu', pl: 'https://gyg.me/RgB2kbcE', sucre: 'https://gyg.me/oNN6qewC' };
const HELI = 'https://andeor.travel/tour/mhl-underwater-waterfall-shared-helicopter-flight?aff=moris-diaries-soqggf&prop=listing%3Acc4bca1e-30f7-4f9a-81a6-02146d0d0679';
const il = (t, u, sc) => `<a class="ilink" href="${u}">${esc(t)}${L.ARROW}</a>`;

/* the Island Vibes boats, shared by both routes */
function boats(swapLine) {
  const SW = [pin(1, 'blackriverbay', 'Dolphins'), pin(2, 'crystalrock', 'Crystal Rock'), pin(3, 'benitiers', 'Île aux Bénitiers')];
  return [
    { when: '6:00 – 13:30', kind: 'Full day · or 9:30 – 15:00', title: 'Signature Full Day Island Vibes, South West', body: ['Swim with dolphins, snorkel with turtles and visit the famous Crystal Rock. BBQ on Île aux Bénitiers: chicken, lobster, fish, salads and desserts, with beverages onboard.'], price: 'Rs 21,500 for 2 guests · Rs 3,500 for each extra guest · max 4', pins: SW, mapLabel: 'South west' },
    { when: '6:00 – 9:30', kind: 'Morning', title: 'Signature Morning Excursion, South West', sub: 'Dolphins, turtles, Crystal Rock', body: ['Swim with dolphins, snorkel with turtles and visit Crystal Rock. Snacks and drinks included.'], price: 'Rs 13,500 for 2 guests · Rs 2,000 for each extra guest · max 4', pins: SW.slice(0, 2), mapLabel: 'South west' },
    { when: '16:30 – 19:00', kind: 'Sunset', title: 'Signature Island Vibes Sunset Excursion', sub: 'Wine on board', body: ['A lagoon tour at sunset, with snorkelling and wine served on board.'], price: 'Rs 12,000 for 2 guests · Rs 2,000 for each extra guest · max 4', empty: 'Sunset' },
    { when: 'Full day', kind: 'East', title: 'Signature Island Vibes: Five Islands', sub: 'Rs 21,000 for 2 guests', body: ['GRSE Waterfall and snorkelling, island stops at Île aux Phares and Îlot Aigrettes, then a BBQ lunch on Île aux Cerfs. Shared places are sometimes available at Rs 5,000 per person.'], pins: [pin(1, 'grse', 'GRSE Waterfall'), pin(2, 'ileauxphares', 'Île aux Phares'), pin(3, 'aigrettes', 'Îlot Aigrettes'), pin(4, 'cerfs', 'Île aux Cerfs')], mapLabel: 'East', minKm: 8 }
  ];
}

const FT = {
  file: 'moris-diaries-first-timers-route', code: 'MD7-CLS', short: 'FT', name: 'The First-Timer’s Route', top: 'First-Timer’s Route',
  titleHTML: 'The First-Timer’s<br>Route',
  idea: ['Lagoons, markets and sunsets', 'Everything a first week on the island should hold'],
  intro: 'Lagoons, markets and sunsets: everything a first week on the island should hold. Seven days covering the west, the centre and south, the capital, the north and the east, with room to swap in a full day on the water.',
  mapIntro: 'Every day of the route on the real coastline: west, inland, the wild south, the capital, the north and the east.',
  jokerHook: 'Our own boats. Swap any one in as a day on the water.',
  days: [
    { suit: 'slow', title: 'Flic en Flac Beach', sub: 'La Preneuse at sunset', kind: 'Arrival day', eyebrow: 'Day 1 · West', label: 'West', footL: 'FT Day 1 · Arrival',
      hook: 'The gentlest possible reintroduction after a long flight.', tags: ['Arrival day', 'Child friendly', 'Sunset'], deck: ['west-sunset-crawl'],
      pins: [pin(1, 'flicenflac', 'Flic en Flac Beach'), pin(2, 'lapreneuse', 'La Preneuse Beach')],
      stops: [
        { when: '15:00', tag: 'Beach', title: 'Flic en Flac Beach', dur: '2 hrs', pin: 1, body: 'Land, drop your bags, and come straight here. Miles of calm shallow lagoon and casuarina shade: the gentlest possible reintroduction to being awake after a long flight.' },
        { when: '17:30', tag: 'Sunset', title: 'La Preneuse Beach', dur: 'Sunset', pin: 2, body: 'Ten minutes south and far quieter. The Martello tower sits at the end of the sand and the sun goes down behind Le Morne. Do nothing else today.' }] },
    { suit: 'roots', title: 'Seven Coloured Earth GeoPark', sub: 'Waterfall, Chamarel lunch, Le Morne, Maconde', kind: 'Full day', eyebrow: 'Day 2 · West inland', label: 'West and south', footL: 'FT Day 2 · Chamarel',
      hook: 'Colour, a view and the postcard beach.', tags: ['Full day', 'Child friendly', 'Sunset', '5% discount code'], deck: ['seven-colours'],
      pins: [pin(1, 'earths', 'Seven Coloured Earth GeoPark and waterfall'), pin(2, 'chamarelresto', 'Le Chamarel Restaurant'), pin(3, 'lemornebeach', 'Le Morne Public Beach'), pin(4, 'maconde', 'Maconde Viewpoint')],
      stops: [
        { when: '09:30', tag: 'Earths', title: 'Seven Coloured Earth GeoPark', dur: '1 hr', pin: 1, body: `Go mid-morning rather than at opening: the colour separation in the dunes is far stronger once the light comes up, and the first coach wave has moved on. ${il('Tickets', GYG.geo)}`, code: true },
        { when: '11:00', tag: 'Falls', title: 'Chamarel Waterfall', dur: '30 min', pin: 1, body: 'Same ticket as the earths. A single 272ft drop into a gorge, viewed from a platform. Five minutes’ walk from the car park.' },
        { when: '12:30', tag: 'Lunch', title: 'Lunch at Le Chamarel Restaurant', dur: '1.5 hrs', pin: 2, body: 'The view is the reason: the whole south-west coast laid out below you with the sea beyond. Book ahead at weekends.' },
        { when: '15:00', tag: 'Beach', title: 'Le Morne Public Beach', dur: '2 hrs', pin: 3, body: 'The mountain behind, the lagoon in front. This is the postcard, and unlike most postcards it is a genuinely good swimming beach.' },
        { when: '17:45', tag: 'Sunset', title: 'Maconde Viewpoint', dur: '45 min', pin: 4, body: 'A hairpin bend cut into a headland. Park, walk up the steps, and watch the light go. One of the most photographed spots on the island for good reason.' }] },
    { suit: 'wild', title: 'Black River Gorges National Park', sub: 'Waterfalls, Grand Bassin, Bois Chéri tea', kind: 'Full day', eyebrow: 'Day 3 · Inland', label: 'Inland', footL: 'FT Day 3 · The Gorges',
      hook: 'Native forest, a sacred lake and a tea terrace.', tags: ['Full day', 'Active', 'Culture', 'Optional hike'], deck: ['sacred-lake'],
      pins: [pin(1, 'petrin', 'Black River Gorges National Park (Petrin)'), pin(2, 'brgfalls', 'Black River Gorges waterfalls'), pin(3, 'grandbassin', 'Grand Bassin (Ganga Talao)'), pin(4, 'boischeri', 'Bois Chéri Tea Factory')],
      stops: [
        { when: '08:30', tag: 'Hike', title: 'Black River Gorges National Park', dur: '3 hrs', pin: 1, body: 'More than 50km of trails through the last real fragment of native Mauritian forest. Start at Petrin. Even the short loops feel a world away from the coast.' },
        { when: '12:00', tag: 'Falls', title: 'Black River Gorges Waterfalls', dur: '1 hr', pin: 2, body: 'The falls inside the park, worth the detour off the main viewpoint circuit while you are already up here.' },
        { when: '14:00', tag: 'Lake', title: 'Grand Bassin (Ganga Talao)', dur: '1 hr', pin: 3, body: 'A sacred crater lake ringed by towering statues, and the most important Hindu site outside India. Dress respectfully: shoulders and knees covered.' },
        { when: '16:00', tag: 'Tea', title: 'Bois Chéri Tea Factory', dur: '1.5 hrs', pin: 4, body: 'Working since 1892 and still the island’s largest tea producer. The tasting terrace looks out over the plantation to the sea.' }] },
    { suit: 'wild', title: 'Rochester Falls', fullTitle: 'Rochester Falls and the wild south', sub: 'Gris Gris, secret cave, Pomponette', kind: 'Full day', eyebrow: 'Day 4 · South', label: 'South', footL: 'FT Day 4 · The wild south',
      hook: 'Cliffs in the morning, a hidden beach as the reward.', tags: ['Full day', 'Hidden gem', 'Take care at the edges'],
      pins: [pin(1, 'rochester', 'Rochester Falls'), pin(2, 'grisgris', 'Gris Gris, La Roche Qui Pleure and the secret cave'), pin(3, 'pomponette', 'Pomponette Beach')],
      stops: [
        { when: '09:00', tag: 'Falls', title: 'Rochester Falls', dur: '1 hr', pin: 1, body: 'A wide basalt shelf the water pours over in columns. The track in is rough. Go slow, and skip it entirely after heavy rain.' },
        { when: '11:00', tag: 'Cliffs', title: 'Gris Gris', dur: '1 hr', pin: 2, body: 'No lagoon, no reef, no calm. The open Indian Ocean hitting cliffs directly. Do not swim here. Just stand and watch it.' },
        { when: '12:15', tag: 'Rock', title: 'La Roche Qui Pleure', dur: '30 min', pin: 2, body: 'The Weeping Rock, a five-minute walk along the clifftop from Gris Gris. From the right angle the rock face resembles a crying man.' },
        { when: '13:00', tag: 'Cave', title: 'The Secret Cave at Gris Gris', dur: '30 min', pin: 2, body: 'Most people never find this. Take real care on the descent and never go near it when the swell is up.' },
        { when: '15:30', tag: 'Beach', title: 'Pomponette Beach', dur: '2 hrs', pin: 3, body: 'The reward after a morning of cliffs. A hidden southern beach with extraordinary water colour and almost nobody on it.' }] },
    { suit: 'roots', title: 'Port Louis Central Market', sub: 'Chinatown, Citadelle, Caudan, Eureka House', kind: 'Full day', eyebrow: 'Day 5 · Capital', label: 'Capital', footL: 'FT Day 5 · Port Louis',
      hook: 'Go early and hungry.', tags: ['Full day', 'Culture', 'Guided walk optional', '5% discount code'], deck: ['capital-street-food'], minKm: 5, shift: [-0.17, 0.04],
      pins: [pin(1, 'market', 'Central Market and Chinatown'), pin(2, 'citadel', 'Citadelle (Fort Adelaide)'), pin(3, 'caudan', 'Le Caudan Waterfront'), pin(4, 'eureka', 'Eureka House')],
      stops: [
        { when: '09:00', tag: 'Market', title: 'Port Louis Central Market', dur: '1.5 hrs', pin: 1, body: `Go early and hungry. Fruit, spice, textiles and street food: order dholl puri from whichever stall has the longest local queue. ${il('Optional guided tour', GYG.pl)}`, code: true },
        { when: '11:00', tag: 'Walk', title: 'Chinatown', dur: '1 hr', pin: 1, body: 'Walk it rather than drive it. Faded shopfronts, street art, and some of the best cheap food in the capital.' },
        { when: '13:00', tag: 'Fort', title: 'Citadelle (Fort Adelaide)', dur: '45 min', pin: 2, body: 'A 19th-century fortress on the hill above the city. Drive up for the best single view over Port Louis and the harbour.' },
        { when: '15:00', tag: 'Waterfront', title: 'Le Caudan Waterfront', dur: '2 hrs', pin: 3, body: 'Restored dockside: shops, cafés and the famous coloured umbrellas overhead. A comfortable landing after a hot morning in the market.' },
        { when: '17:30', tag: 'House', title: 'Eureka House', dur: '1.5 hrs', pin: 4, body: 'An 1830s Creole mansion of dark wood and shuttered verandas, set in gardens above a river. Quiet, and beautifully unrestored.' }] },
    { suit: 'roots', title: 'Pamplemousses Botanical Garden', sub: 'Red Church, Mont Choisy, Grand Baie', kind: 'Full day', eyebrow: 'Day 6 · North', label: 'North', footL: 'FT Day 6 · The north',
      hook: 'Gardens, a famous church and a Grand Baie sunset.', tags: ['Full day', 'Child friendly', 'Sunset', 'Culture', '5% discount code'], deck: ['sugar-rum-lilies'],
      pins: [pin(1, 'pamplemousses', 'Pamplemousses Botanical Garden'), pin(2, 'capmal', 'Cap Malheureux, the Red Church'), pin(3, 'montchoisy', 'Mont Choisy Beach'), pin(4, 'grandbaie', 'Grand Baie Public Beach and Luigi’s')],
      stops: [
        { when: '09:00', tag: 'Garden', title: 'Pamplemousses Botanical Garden', dur: '2 hrs', pin: 1, body: `One of the oldest botanical gardens in the southern hemisphere. The giant water lilies alone justify the visit. Hire a guide at the gate: it transforms the place. ${il('Nearby: L’Aventure du Sucre', GYG.sucre)}`, code: true },
        { when: '11:30', tag: 'Church', title: 'Cap Malheureux: the Red Church', dur: '45 min', pin: 2, body: 'Notre-Dame Auxiliatrice, red roof against blue water, with Coin de Mire out to sea behind it. The most photographed church in Mauritius.' },
        { when: '13:00', tag: 'Beach', title: 'Mont Choisy Beach', dur: '2.5 hrs', pin: 3, body: 'A long curve of sand with proper shade and food vans at the roadside. The most relaxed of the northern beaches.' },
        { when: '17:00', tag: 'Sunset', title: 'Grand Baie Public Beach', dur: 'Sunset', pin: 4, body: 'The pirogues moored offshore at sunset are the shot. Busier than the south, and that is the point tonight.' },
        { when: '19:30', tag: 'Dinner', title: 'Dinner at Luigi’s', dur: '2 hrs', pin: 4, body: 'Grand Baie institution. Pizza and pasta done properly, and a welcome break from seven days of Creole cooking.' }] },
    { suit: 'water', title: 'Île aux Cerfs', sub: 'Trou d’Eau Douce, Belle Mare, Grand River South East', kind: 'Full day', eyebrow: 'Day 7 · East', label: 'East', footL: 'FT Day 7 · The east',
      hook: 'The famous one, and it earns it. Go on the first boat out.', tags: ['Full day', 'Child friendly', 'Water sports', 'Book ahead', '5% discount code'], deck: ['five-islands-waterfall'],
      pins: [pin(1, 'troudeaudouce', 'Trou d’Eau Douce (boats leave from here)'), pin(2, 'cerfs', 'Île aux Cerfs'), pin(3, 'bellemare', 'Belle Mare'), pin(4, 'grse', 'Grand River South East')],
      stops: [
        { when: '09:00', tag: 'Island', title: 'Île aux Cerfs', dur: 'Half day', pin: 2, body: 'The famous one, and it earns it. Go on the first boat out: by eleven it is a different place entirely.', boxes: [{ type: 'gyg', links: [['Île aux Cerfs catamaran', GYG.cat], ['5 islands speedboat', GYG.speed]] }] },
        { when: '14:00', tag: 'Village', title: 'Trou d’Eau Douce', dur: '1.5 hrs', pin: 1, body: 'The fishing village the boats leave from. Slow, low-key, and a good place to sit with a drink and watch nothing happen.' },
        { when: '16:00', tag: 'Beach', title: 'Belle Mare', dur: '2 hrs', pin: 3, body: 'The east coast’s long white beach. Windier than the west and all the better for it. Bring something to sit on.' },
        { when: '18:00', tag: 'River', title: 'Grand River South East', dur: '1 hr', pin: 4, body: 'A river mouth and waterfall on the way back south, with monkeys on the rocks. A good last stop before the airport road.' }] }
  ],
  sigIntro: 'Swap any of these into the First-Timer’s Route as one signature day. The east five-islands trip is a private version of Day 7. Private for your group, maximum 4 guests. Message the Moris Diaries team to reserve, and pay on the day.',
  checkIntro: 'Chamarel and the Île aux Cerfs boat are worth booking ahead. Everything else you can turn up to.',
  items: [
    { day: 'Day 2', suit: 'roots', title: 'Chamarel Geopark tickets', text: 'The earths and the waterfall share one ticket. Code <span class="stamp">MAURITIUSEDITS5</span> in the GetYourGuide app for 5% off (first booking only).', links: [['Chamarel Geopark', GYG.geo], ['Get the app for the discount', URL.app, 1]] },
    { day: 'Day 7', suit: 'water', title: 'Boat to Île aux Cerfs', text: 'Shared boats online, or a private east trip with us at Rs 21,000 for 2 guests. Code <span class="stamp">MAURITIUSEDITS5</span> in the GetYourGuide app for 5% off (first booking only).', links: [['Île aux Cerfs catamaran', GYG.cat], ['5 islands speedboat', GYG.speed], ['Get the app for the discount', URL.app, 1]] },
    { day: 'Day 5 · Optional', suit: 'roots', title: 'Port Louis culture tour', text: 'A guided day in the capital, if you would rather not go it alone.', links: [['Port Louis culture tour', GYG.pl]] },
    { day: 'Day 6 · Optional', suit: 'roots', title: 'L’Aventure du Sucre', text: 'A museum in a former sugar factory, near Pamplemousses. Code <span class="stamp">MAURITIUSEDITS5</span> in the GetYourGuide app for 5% off (first booking only).', links: [['L’Aventure du Sucre', GYG.sucre]] }
  ],
  walk: ['<b>Le Chamarel Restaurant</b>: Day 2, book ahead at weekends', '<b>Luigi’s</b>: Day 6', 'Black River Gorges, Grand Bassin and the Bois Chéri tea terrace', 'Rochester Falls, Gris Gris, Pomponette and the north and east beaches', 'Port Louis Central Market, Chinatown, Citadelle, Le Caudan and Eureka House', 'Pamplemousses Botanical Garden (hire a guide at the gate)']
};

const HNY = {
  file: 'moris-diaries-honeymoon-route', code: 'MD7-HNY', short: 'HR', name: 'The Honeymoon Route', top: 'Honeymoon Route',
  titleHTML: 'The Honeymoon<br>Route',
  idea: ['Slow mornings and private coves', 'Room to swap in a full day on the water'],
  intro: 'Slow mornings and private coves, with room to swap in a full day on the water. Seven days on the west and south coasts, with sunsets every evening and one splurge: a helicopter over the south coast.',
  mapIntro: 'Seven days on the west and south coasts, on the real coastline. Every evening ends facing the sun.',
  jokerHook: 'Our own boats. The sunset one, with wine on board, is a lovely one for two.',
  days: [
    { suit: 'slow', title: 'Le Morne Public Beach', sub: 'Sunset at Dinarobin', kind: 'Arrival day', eyebrow: 'Day 1 · West', label: 'Le Morne', footL: 'HR Day 1 · Le Morne', minKm: 3.5,
      hook: 'Nothing else is planned today, by design.', tags: ['Arrival day', 'Honeymoon', 'Sunset'],
      pins: [pin(1, 'lemornebeach', 'Le Morne Public Beach'), pin(2, 'dinarobin', 'Dinarobin, Le Morne (sunset)')],
      stops: [
        { when: '16:00', tag: 'Beach', title: 'Le Morne Public Beach', dur: '2 hrs', pin: 1, body: 'Drive straight here from the airport. The mountain rises behind the sand and the lagoon is glass. Get in the water within an hour of arriving: it resets everything.' },
        { when: '18:00', tag: 'Sunset', title: 'Sunset at Dinarobin, Le Morne', dur: 'Sunset', pin: 2, body: 'Whether or not you are staying here, this stretch of coast at sunset is the introduction the island deserves. Nothing else is planned today, by design.' }] },
    { suit: 'slow', title: 'La Prairie Beach', sub: 'Le Morne, the long view, Maconde Viewpoint', kind: 'Easy day', eyebrow: 'Day 2 · South West', label: 'La Prairie', footL: 'HR Day 2 · La Prairie', minKm: 4, deck: ['south-coast-road-trip'],
      hook: 'This is the day you will remember for what you did not do.', tags: ['Easy day', 'Honeymoon', 'Sunset'],
      pins: [pin(1, 'laprairie', 'La Prairie Beach'), pin(2, 'maconde', 'Maconde Viewpoint')],
      stops: [
        { when: '10:00', tag: 'Beach', title: 'La Prairie Beach', dur: '3 hrs', pin: 1, body: 'Shallow, warm and almost always empty, with Le Morne Brabant reflected in the water at the right hour. This is the quiet alternative to the main beach.' },
        { when: '15:00', tag: 'Walk', title: 'Le Morne, the long view', dur: '2 hrs', body: 'Walk the coast road with the mountain on your shoulder. No agenda.' },
        { when: '17:45', tag: 'Sunset', title: 'Maconde Viewpoint', dur: '1 hr', pin: 2, body: 'Twenty minutes south. A road carved around a headland with the ocean below and the sun dropping straight into it. Take a drink and stay a while.' }] },
    { suit: 'water', title: 'Crystal Rock and Île aux Bénitiers', sub: 'Case Noyale, La Preneuse at sunset', kind: 'Half day', eyebrow: 'Day 3 · West', label: 'West', footL: 'HR Day 3 · Crystal Rock', deck: ['dolphin-crystal-rock'],
      hook: 'Book a private boat rather than a shared one. The difference is the whole day.', tags: ['Half day', 'Honeymoon', 'Water sports', 'Book ahead'],
      pins: [pin(1, 'crystalrock', 'Crystal Rock and Île aux Bénitiers (boat)'), pin(2, 'casenoyale', 'Case Noyale'), pin(3, 'lapreneuse', 'La Preneuse Beach')],
      stops: [
        { when: '09:00', tag: 'Boat', title: 'Crystal Rock and Île aux Bénitiers', dur: 'Half day', pin: 1, body: 'A rock standing alone in turquoise water, then a beach landing on an island with grilled lunch. Book a private boat rather than a shared one: the difference is the whole day.', boxes: [{ type: 'boat', head: 'Our private boats', text: 'Signature Full Day Island Vibes: Rs 21,500 for 2 guests, or the morning excursion at Rs 13,500. Details on the signature days page. Message the Moris Diaries team to reserve, and pay on the day.' }] },
        { when: '15:00', tag: 'Fishing', title: 'Case Noyale', dur: '45 min', pin: 2, body: 'The fishermen’s embarkation point on the way back north. Unpolished, working, and beautiful in a way the resorts are not.' },
        { when: '17:30', tag: 'Sunset', title: 'La Preneuse Beach', dur: 'Sunset', pin: 3, body: 'The most tranquil sunset on the west coast. Martello tower at one end, almost nobody at the other.' }] },
    { suit: 'roots', title: 'Chamarel Viewpoint', sub: 'Waterfall, lunch, the village', kind: 'Full day', eyebrow: 'Day 4 · West inland', label: 'Chamarel', footL: 'HR Day 4 · Chamarel', minKm: 3.5, deck: ['seven-colours'],
      hook: 'There is nothing after lunch, by design.', tags: ['Full day', 'Honeymoon', '5% discount code'],
      pins: [pin(1, 'chamarelresto', 'Chamarel Viewpoint and Le Chamarel Restaurant'), pin(2, 'chamarelfalls', 'Chamarel Waterfall'), pin(3, 'chamarelvillage', 'Chamarel village and the Green Cottage')],
      stops: [
        { when: '10:00', tag: 'View', title: 'Chamarel Viewpoint', dur: '45 min', pin: 1, body: 'Climb up through the hairpins after breakfast, not before. The viewpoint opens onto the whole peninsula behind you.' },
        { when: '11:15', tag: 'Falls', title: 'Chamarel Waterfall', dur: '45 min', pin: 2, body: 'A single long drop into a green gorge. Ten minutes from the car and worth every one of them.', boxes: [{ type: 'gyg', links: [['Chamarel Geopark tickets', GYG.geo]] }] },
        { when: '12:45', tag: 'Lunch', title: 'Lunch at Le Chamarel Restaurant', dur: '2 hrs', pin: 1, body: 'The terrace looks over cane fields to the sea. Ask for a table at the far end, and take your time: there is nothing after this.' },
        { when: '15:30', tag: 'Village', title: 'Chamarel village and the Green Cottage', dur: '1.5 hrs', pin: 3, body: 'Wander the village rather than driving through it. Rum, coffee, and one of the prettiest corners of the island.' }] },
    { suit: 'water', title: 'Dolphins and reef snorkelling, Black River', sub: 'Salt pans, Tamarin Beach', cardTitle: 'Dolphins and reef snorkelling', cardSub: 'Black River · Salt pans, Tamarin Beach', kind: 'Early start', eyebrow: 'Day 5 · West', label: 'West', footL: 'HR Day 5 · Dolphins', minKm: 4,
      hook: 'The one early start.', tags: ['Early start', 'Honeymoon', 'Water sports', 'Sunset', 'Book ahead'],
      pins: [pin(1, 'blackriverbay', 'Black River bay (dolphins and snorkelling)'), pin(2, 'saltpans', 'Tamarin Salt Pans'), pin(3, 'tamarinbeach', 'Tamarin Beach')],
      stops: [
        { when: '06:30', tag: 'Dolphins', title: 'Dolphins and reef snorkelling, Black River', dur: '3 hrs', pin: 1, body: 'The one early start. Spinner pods come into the bay before the wind gets up. Go at first light and you will have the water almost to yourselves.', boxes: [{ type: 'boat', head: 'Our private boat', text: 'Signature Morning Excursion, 6:00 – 9:30: Rs 13,500 for 2 guests, Rs 2,000 for each extra, max 4. Message the Moris Diaries team to reserve, and pay on the day.' }] },
        { when: '11:30', tag: 'Salt pans', title: 'Tamarin Salt Pans', dur: '45 min', pin: 2, body: 'Disused now, but the geometry of the pans against the mountains is extraordinary. Five minutes from the road and almost always empty.' },
        { when: '17:00', tag: 'Sunset', title: 'Tamarin Beach', dur: 'Sunset', pin: 3, body: 'Surfers, a river mouth, and a sunset the whole village turns out for. Casual, local, unfussy: a good counterweight to the resorts. Or for a sunset dinner, Moon Bar’k, a floating catamaran lounge on the Tamarin lagoon.', boxes: [{ type: 'moonbark' }] }] },
    { suit: 'wild', title: 'Helicopter over the south coast', sub: 'Pomponette, Rivière des Galets, Gris Gris', kind: 'Splurge', eyebrow: 'Day 6 · South', label: 'South', footL: 'HR Day 6 · The south coast', deck: ['underwater-waterfall'],
      hook: 'The splurge, and the one nobody regrets. Then the wild side.', tags: ['Full day', 'Honeymoon', 'Hidden gem', 'Splurge', 'Book a week ahead'],
      pins: [pin(1, 'helibelombre', 'Bel Ombre heliport'), pin(2, 'pomponette', 'Pomponette Beach'), pin(3, 'rivgalets', 'Rivière des Galets'), pin(4, 'grisgris', 'Gris Gris')],
      stops: [
        { when: '10:00', tag: 'Splurge', title: 'Helicopter over the south coast', dur: '1 hr', pin: 1, body: 'The splurge, and the one nobody regrets. Fifteen minutes over the underwater waterfall illusion at Le Morne and the reef line. Book at least a week ahead.', boxes: [{ type: 'partner', links: [['Underwater waterfall shared helicopter flight', HELI]] }] },
        { when: '13:00', tag: 'Beach', title: 'Pomponette Beach', dur: '2.5 hrs', pin: 2, body: 'A hidden southern beach with almost nobody on it and water that does not look real. Bring lunch and stay.' },
        { when: '16:00', tag: 'Coast', title: 'Rivière des Galets', dur: '45 min', pin: 3, body: 'A coastline of smooth black stones the sea rolls and clatters through. Nothing to do here but listen to it.' },
        { when: '17:30', tag: 'Sunset', title: 'Gris Gris', dur: '1 hr', pin: 4, body: 'End on the wild side. Open ocean against cliffs, no reef to soften it, and the light late in the day is extraordinary. Do not swim.' }] },
    { suit: 'slow', title: 'Albion Lighthouse', fullTitle: 'Albion Lighthouse and a last swim', sub: 'Sugar Beach and La Pirogue, Flic en Flac at sunset', kind: 'Easy day', eyebrow: 'Day 7 · West', label: 'West', footL: 'HR Day 7 · The west',
      hook: 'A last long swim, and a fitting place to finish.', tags: ['Easy day', 'Honeymoon', 'Sunset'],
      pins: [pin(1, 'albion', 'Albion Lighthouse'), pin(2, 'sugarbeach', 'Sugar Beach and La Pirogue, Wolmar'), pin(3, 'flicenflac', 'Flic en Flac (sunset)')],
      stops: [
        { when: '11:00', tag: 'Lighthouse', title: 'Albion Lighthouse', dur: '1 hr', pin: 1, body: 'A working lighthouse on a low cliff north of Flic en Flac. Quiet, cinematic, and rarely busy.' },
        { when: '14:00', tag: 'Beach', title: 'Sugar Beach and La Pirogue, Wolmar', dur: '3 hrs', pin: 2, body: 'You can walk the sand between the two hotels. A last long swim on the calmest stretch of the west coast.' },
        { when: '17:30', tag: 'Sunset', title: 'Flic en Flac at sunset', dur: 'Sunset', pin: 3, body: 'The final one. Wide, west-facing, and the whole beach turns to watch it. A fitting place to finish.' }] }
  ],
  sigIntro: 'Swap any of these into the Honeymoon Route as one signature day. The sunset excursion, with wine on board, is a lovely one for two. Private for your group, maximum 4 guests. Message the Moris Diaries team to reserve, and pay on the day.',
  checkIntro: 'The boats, the geopark and the helicopter are worth booking ahead. Everything else you can turn up to.',
  items: [
    { day: 'Day 3 and Day 5', suit: 'water', title: 'Private boat: Crystal Rock and the dolphins', text: 'Full day Rs 21,500 for 2, morning Rs 13,500 for 2, sunset Rs 12,000 for 2. Message the Moris Diaries team to reserve, and pay on the day.', head: 'Reserve', wa: 1, links: [['Or browse shared boats in the GetYourGuide app', URL.app, 1]] },
    { day: 'Day 4', suit: 'roots', title: 'Chamarel Geopark tickets', text: 'The waterfall and the earths. Code <span class="stamp">MAURITIUSEDITS5</span> in the GetYourGuide app for 5% off (first booking only).', links: [['Chamarel Geopark', GYG.geo], ['Get the app for the discount', URL.app, 1]] },
    { day: 'Day 5 · Optional sunset', suit: 'water', title: 'Moon Bar’k, Tamarin', text: 'Reserve a table. Open Wed–Sat 17:00–23:00 and Sun 17:00–22:00.', head: 'Reserve', links: [['moonbark.mu', 'https://moonbark.mu/'], ['WhatsApp +230 5519 6831', 'https://wa.me/23055196831', 1]] },
    { day: 'Day 6', suit: 'wild', title: 'Underwater-waterfall helicopter', text: 'Shared flight from Bel Ombre. Book at least a week ahead.', links: [['Underwater waterfall shared helicopter flight', HELI]] }
  ],
  walk: ['Le Morne Public Beach, La Prairie, Maconde Viewpoint, Pomponette, Rivière des Galets, Gris Gris', '<b>Le Chamarel Restaurant</b>: Day 4, worth booking ahead at weekends', 'Case Noyale, La Preneuse, Tamarin Salt Pans and Tamarin Beach', 'Albion Lighthouse, Sugar Beach and La Pirogue, Flic en Flac']
};

function build(R, hints) {
  const pages = []; let pg = 0; const P = () => ++pg;
  const cards = R.days.map((d, i) => ({ suit: d.suit, rank: String(i + 1), title: d.cardTitle || d.title, hook: d.cardSub || d.sub, meta: 'Day ' + (i + 1), pins: d.pins }));
  pages.push(T.coverPage({ cards, eyebrow: 'A hand dealt from the Island Deck', topRight: 'Free trip concierge', titleHTML: R.titleHTML, page: P(),
    subHTML: `<span class="cap">Free itinerary · 7 days</span><span class="stamp big f">Code ${R.code}</span>`,
    ideaHTML: `<div class="idea"><span class="cap">The idea</span><b>${esc(R.idea[0])}</b><span>${esc(R.idea[1])}</span></div>`,
    foot: 'Curated in Mauritius · December 2026' }));
  const jokerPins = [pin(1, 'blackriverbay', ''), pin(2, 'crystalrock', ''), pin(3, 'cerfs', '')];
  pages.push(T.handPage({ days: R.days, intro: R.intro, topRight: R.top, jokerHook: R.jokerHook, jokerPins, page: P() }));
  pages.push(T.islandPage({ days: R.days, intro: R.mapIntro, topRight: R.top, page: P() }));
  R.days.forEach((d, i) => pages.push(T.dayPage(Object.assign({ idx: i + 1, title: d.fullTitle || d.title }, d, { title: d.fullTitle || d.title }), { page: P(), hints })));
  pages.push(T.boatsPage({ eyebrow: 'Island Vibes · our own boats', title: 'Signature days: swap one in', intro: esc(R.sigIntro), boats: boats(), topRight: 'Signature days', foot: 'Signature days', page: P(), reserve: 'Private for your group, maximum 4 guests. Reserve with us and pay on the day.' }));
  pages.push(T.checklistPage({ items: R.items, walk: R.walk, intro: R.checkIntro, topRight: R.top + ' · Book ahead', page: P() }));
  pages.push(T.closingPage({ topRight: R.top, page: P() }));
  return L.doc(R.name + ' · Moris Diaries', T.PCSS, pages);
}

module.exports = { FT, HNY, build, boats, GYG, HELI };
