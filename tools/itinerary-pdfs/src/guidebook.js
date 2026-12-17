// The Ultimate Guidebook: eighteen day ideas dealt as the full Island Deck, plus the boats, extras and every link.
const L = require('./lib'), T = require('./parts'), { pin } = require('./places');
const { esc, URL, SUITS, g, ARROW } = L;
const { GYG: G0, HELI } = require('./routes');
const gy = c => 'https://gyg.me/' + c;
const GYG = Object.assign({}, G0, {
  north: gy('QvKESru7'), blue: gy('GcRogLSw'), amber: gy('fm1z7NfI'), kayak: gy('1WNsxFf3'), morne: gy('TXDtoYWr'),
  tfhike: gy('QqwIvsQs'), tfcanyon: gy('t270MGau'), horse: gy('xRtCYnxy'), quad2: gy('dXYT4KYL'), quadfd: gy('xcoBZ27T'),
  buggy: gy('R2MzdQfI'), vespa: gy('GmMC0tY5'), vallee: gy('3gxeY9v4'), zip300: gy('z26Gf6fA'), zip15: gy('23Ch35qD'),
  squad: gy('NRaWBxqo'), dquad: gy('8mFtyfgC'), allin: gy('tYnCyDxA')
});
const HORSE = 'https://andeor.travel/tour/horse-riding-le-morne?aff=moris-diaries-soqggf&prop=listing%3A0ea6fc37-ec1d-4401-aebe-eeb72e1c94a6';
const W = {
  casela: 'https://www.caselaparks.com/', cbeach: 'https://cbeachclub.mu/', aquacity: 'https://aquacitymauritius.com/', laplage: 'https://laplage.mu/',
  goodlife: 'https://www.thegoodlifemauritius.com/', eden: 'https://www.myguidemauritius.com/restaurants/eden-beach', twobeach: 'https://2beachclub.mu/',
  bloom: 'https://bloommauritius.com/', oboe: 'https://oboe.mu/', moonbark: 'https://moonbark.mu/'
};
const gyg = (...links) => ({ type: 'gyg', links });
const EAT3 = [['Eden Beach (Grand Baie)', W.eden], ['La Plage (Trou aux Biches)', W.laplage], ['2Beach Club (Grand Baie)', W.twobeach]];

/* ------------------------------------------------------------------ the eighteen days */
const DAYS = [
  { suit: 'roots', area: 'West inland', title: 'Chamarel, the top destinations day', card: 'Chamarel, the top destinations', line: 'Earths, rum, views · Honeymoon · Sunset', foot: 'Chamarel', deck: ['seven-colours'],
    hook: 'Colour, rum and the best view on the island.', tags: ['Honeymoon', 'Sunset', 'Full day', 'Rum tasting', '5% discount code'],
    pins: [pin(1, 'earths', 'Seven Coloured Earths and waterfall (and Rhumerie de Chamarel nearby)'), pin(2, 'chamarelresto', 'Chamarel Restaurant and free viewpoint'), pin(3, 'thebay', 'The Bay, La Preneuse, or Moon Bar’k, Tamarin (sunset)')],
    stops: [
      { when: 'Morning', tag: 'Earths', pin: 1, title: 'Seven Coloured Earths and the waterfall', body: 'Start early, before the tour buses.', boxes: [gyg(['Chamarel Geopark', GYG.geo])] },
      { when: 'Midday', tag: 'Rum', pin: 1, title: 'Rhumerie de Chamarel: the rum tour and lunch on the terrace', body: 'A rum tour, then lunch on the terrace.' },
      { when: 'Lunch or coffee', tag: 'View', pin: 2, title: 'Chamarel Restaurant, for the panoramic view over the islands and Le Morne', body: ['Lunch here is a Mauritian menu. Or come in the afternoon for coffee or tea and just the view.', 'There is a free viewpoint just after the restaurant. It is outdoors with no proper framing, but still nice.'] },
      { when: 'Afternoon', tag: 'Drive', title: 'The scenic route down, towards Black River', body: 'Take the road down towards Black River. Very scenic.' },
      { when: 'Sunset', tag: 'Drink', pin: 3, title: 'The Bay, La Preneuse, or Moon Bar’k in Tamarin', body: 'Sunset at The Bay, or at Moon Bar’k, the floating catamaran lounge in Tamarin.', boxes: [{ type: 'moonbark' }] }] },
  { suit: 'slow', area: 'West', title: 'Casela Nature Parks', line: 'Wildlife and adventure · Child friendly', foot: 'Casela', deck: ['casela-safari'],
    hook: 'A big wildlife park on the west coast, then the beach.', tags: ['Full day', 'Child friendly', 'Book ahead'],
    pins: [pin(1, 'casela', 'Casela Nature Parks'), pin(2, 'flicenflac', 'Flic en Flac beach'), pin(3, 'tamarinbeach', 'Tamarin (alternative)')], order: [1, 2],
    stops: [
      { when: 'Morning', tag: 'Nature park', pin: 1, title: 'Casela Nature Parks, Cascavelle', kick: 'Open daily, 9:00 – 17:00', body: ['Walk with lions, an African safari, the bird aviaries and animal feeding, among others. The park also mentions quad biking and zip-lining, so check what is running when you book.', 'Book online, and check minimum ages and heights for the adventure activities.'], boxes: [{ type: 'link', head: 'Book here', links: [['caselaparks.com', W.casela]], text: 'Or call +230 401 6500' }] },
      { when: 'Lunch', tag: 'Eat', title: 'Lunch at the park, or at Flic en Flac', body: 'Eat at Casela, or head to the coast.' },
      { when: 'Afternoon', tag: 'Beach', pin: 2, title: 'Flic en Flac beach for the afternoon and sunset', body: 'Flic en Flac is a short drive from Casela. Or go to Tamarin instead.' }] },
  { suit: 'slow', area: 'West', title: 'Explore the West and Flic en Flac beach', card: 'Explore the West and Flic en Flac', line: 'Beaches, Tamarin, Moon Bar’k sunset · Honeymoon · Child friendly', foot: 'Explore the West', deck: ['west-sunset-crawl'],
    hook: 'A slow west-coast day: long beach, Tamarin and a sunset drink.', tags: ['Honeymoon', 'Easy day', 'Child friendly', 'Optional kayak', '5% discount code'],
    pins: [pin(1, 'flicenflac', 'Flic en Flac beach'), pin(2, 'tamarinbeach', 'Tamarin beach, river and Moon Bar’k'), pin(3, 'thebay', 'The Bay, La Preneuse (sunset alternative)')], order: [1, 2, 1],
    stops: [
      { when: 'Morning', tag: 'Beach', pin: 1, title: 'Flic en Flac beach', body: 'A long public beach. Swim, walk and have a coffee.' },
      { when: 'Afternoon', tag: 'Tamarin', pin: 2, title: 'Tamarin beach, or a kayak on the Tamarin River', body: 'Tamarin beach, or a light paddle on the river.', boxes: [gyg(['Tamarin River kayak', GYG.kayak])] },
      { when: 'Sunset', tag: 'Drink', pin: 2, title: 'Moon Bar’k, or The Bay at La Preneuse', body: 'Sunset at Moon Bar’k, a floating catamaran lounge on the Tamarin lagoon, or drinks at The Bay.', boxes: [{ type: 'moonbark' }] },
      { when: 'Evening', tag: 'Dinner', pin: 1, title: 'Dinner back in Flic en Flac', body: 'Plenty of options, so no booking needed.' }] },
  { suit: 'wild', area: 'West', title: 'Le Morne Brabant sunrise hike', line: 'Then a slow beach afternoon · Active', foot: 'Le Morne', deck: ['sunrise-on-le-morne'],
    hook: 'Up before dawn, then a slow day.', tags: ['Active', 'Early start', 'Book ahead', '5% discount code'],
    pins: [pin(1, 'lemorne', 'Le Morne Brabant (sunrise hike)'), pin(2, 'tamarinbeach', 'Tamarin beach'), pin(3, 'thebay', 'The Bay, or Moon Bar’k, Tamarin (sunset)')],
    stops: [
      { when: 'Sunrise', tag: 'Hike', pin: 1, title: 'Le Morne Brabant, a UNESCO guided hike', kick: 'Local guides', body: 'The rest of the day is pool and rest.', boxes: [gyg(['Le Morne Brabant guided hike', GYG.morne])] },
      { when: 'Lunch', tag: 'Eat', title: 'Lunch at Wapalapam', body: 'Lunch at Wapalapam.' },
      { when: 'Afternoon', tag: 'Beach', pin: 2, title: 'An easy afternoon at Tamarin beach, then sunset at Moon Bar’k or The Bay', body: 'Tamarin beach, then sunset at Moon Bar’k (a floating catamaran lounge on the lagoon) or at The Bay.', boxes: [{ type: 'moonbark' }] }],
    order: [1, 2, 3] },
  { suit: 'water', area: 'West and South', title: 'Light kayak, plus a bigger treat', card: 'Kayak and an underwater-waterfall helicopter', line: 'Splurge option · Honeymoon', foot: 'Kayak and helicopter', deck: ['river-at-dawn', 'underwater-waterfall'],
    hook: 'A gentle morning on the river, then an optional splurge from the air.', tags: ['Honeymoon', 'Half day', 'Splurge', '5% discount code'],
    pins: [pin(1, 'tamarinriver', 'Tamarin River kayak'), pin(2, 'helibelombre', 'Bel Ombre (helicopter)')],
    stops: [
      { when: 'Morning', tag: 'Kayak', pin: 1, title: 'Kayak on the Tamarin River', body: 'A light paddle on the river. Check it out on GetYourGuide.', boxes: [gyg(['Tamarin River kayak', GYG.kayak])] },
      { when: 'Afternoon', tag: 'Splurge', pin: 2, title: 'Underwater-waterfall helicopter from Bel Ombre', kick: 'Shared flight', body: 'An optional splurge: a shared helicopter flight to the underwater waterfall illusion.', boxes: [{ type: 'partner', links: [['Underwater waterfall shared helicopter flight', HELI]] }] }] },
  { suit: 'wild', area: 'Inland', title: 'Tamarin Falls, the gorges, tea and the Sacred Lake', card: 'Tamarin Falls, gorges, tea and Grand Bassin', line: 'Hike or canyon · Adrenaline', foot: 'Tamarin Falls and gorges', deck: ['seven-cascades', 'sacred-lake'],
    hook: 'Waterfalls, viewpoints and the holy lake.', tags: ['Adrenaline', 'Full day', 'Hike or canyon', '5% discount code'],
    pins: [pin(1, 'tamarinfalls', 'Tamarin Falls'), pin(2, 'brgview', 'Black River Gorges viewpoint'), pin(3, 'boischeri', 'Bois Chéri tea'), pin(4, 'grandbassin', 'Grand Bassin (Ganga Talao)')],
    stops: [
      { when: 'Morning', tag: 'Falls', pin: 1, title: 'Tamarin Falls', kick: 'Hike or canyon', body: 'A half-day hike, or abseil and canyon down the falls.', boxes: [gyg(['Tamarin Falls half-day hike', GYG.tfhike], ['Tamarin Falls abseiling and canyoning', GYG.tfcanyon])] },
      { when: 'Midday', tag: 'View', pin: 2, title: 'Black River Gorges viewpoint', body: 'The classic gorge view.' },
      { when: 'Afternoon', tag: 'Tea', pin: 3, title: 'Bois Chéri tea', body: 'A tea estate stop in the hills.' },
      { when: 'Late afternoon', tag: 'Lake', pin: 4, title: 'Grand Bassin (Ganga Talao)', body: 'The Sacred Lake. Cover shoulders and knees.' }] },
  { suit: 'wild', area: 'South', title: 'Horse riding and the south beaches', line: 'Riding, viewpoints, Gris Gris · Honeymoon', foot: 'Horse riding and south beaches', deck: ['hooves-on-the-sand', 'south-coast-road-trip'],
    hook: 'A beach ride, then the wild south coast.', tags: ['Honeymoon', 'Full day', 'Morning ride', 'Beach hopping'],
    pins: [pin(1, 'harasdumorne', 'Horse riding, Le Morne'), pin(2, 'laprairie', 'La Prairie Beach'), pin(3, 'maconde', 'Maconde Viewpoint'), pin(4, 'telfair', 'Telfair Garden and Gris Gris')],
    stops: [
      { when: 'Morning', tag: 'Ride', pin: 1, title: 'Horse riding on the beach, Le Morne', dur: 'Rs 4,300', body: 'A morning ride on the beach.', boxes: [{ type: 'partner', links: [['Horse riding, Le Morne', HORSE], ['Horse ride on GetYourGuide', GYG.horse]] }] },
      { when: 'Late morning', tag: 'Coast', pin: 2, title: 'La Prairie Beach and the Maconde Viewpoint', body: 'A wide, wild beach, then the famous coastal road with the mountain behind.' },
      { when: 'Lunch', tag: 'Eat', title: 'C Beach Club', body: 'Lunch here.', boxes: [{ type: 'link', links: [['cbeachclub.mu', W.cbeach]] }] },
      { when: 'Afternoon', tag: 'Beach', title: 'Beach hopping: Rivière des Galets, Pomponette, St Félix', body: 'Pick any of these for a stop.' },
      { when: 'Late afternoon', tag: 'Garden', pin: 4, title: 'Telfair Garden and Gris Gris', body: 'Look, but do not swim at Gris Gris. The currents are serious.' }],
    order: [1, 2, 3, 4] },
  { suit: 'wild', area: 'South', title: 'Quads, buggies and Vespas on the wild south coast', card: 'Quads, buggies and Vespas', line: 'Wild south coast · Adrenaline', foot: 'Quads and Vespas', deck: ['wild-south-quads', 'buggy-and-beach-club', 'vespa-dolce-vita'],
    hook: 'Wheels and waterfalls. Pick one.', tags: ['Adrenaline', 'Half or full day', 'Book ahead', '5% discount code'], empty: 'Wild south', mapLabel: 'Pick one',
    stops: [
      { when: 'Quad', tag: 'Wild south', title: 'Quad bikes along the wild south coast', kick: 'Includes a stop at waterfalls', body: 'Two hours, or a full day.', boxes: [gyg(['Quad bike, 2 hours', GYG.quad2], ['Quad bike, full day', GYG.quadfd])] },
      { when: 'Or', tag: 'Buggy', title: 'Bel Ombre buggy tour', body: 'A buggy ride from Bel Ombre.', boxes: [gyg(['Bel Ombre buggy tour', GYG.buggy])] },
      { when: 'Or', tag: 'Vespa', title: 'Authentic Vespa ride in the south', kick: 'Secret spots and hidden places included', body: 'A Vespa tour that covers the wild south.', boxes: [gyg(['South Mauritius Vespa ride', GYG.vespa])] }] },
  { suit: 'wild', area: 'Your pick', title: 'Vallée adrenaline day out', card: 'Vallée adrenaline day', line: 'Zip-lines and quads · Adrenaline', foot: 'Vallée', deck: ['valley-of-zips'],
    hook: 'Zip-lines, quads and a bridge, all in one park. Build your day.', tags: ['Adrenaline', 'Full day', 'Book ahead', '5% discount code'],
    pins: [pin(1, 'vallee', 'Vallée park')], mapLabel: 'The park', island: true,
    stops: [
      { when: 'All day', tag: 'Park', pin: 1, title: 'Vallée: entry ticket plus the activities you want', kick: 'Your pick', body: 'Start with the entry ticket, then add zip-lines, a quad, or the all-in package with lunch.',
        boxes: [gyg(['Vallée entry ticket', GYG.vallee], ['Waterfall zip-line, 300 m', GYG.zip300], ['Signature zip-line, 1.5 km', GYG.zip15], ['Single quad', GYG.squad], ['Double quad', GYG.dquad], ['Quad, 7 zip-lines, Nepalese bridge and lunch', GYG.allin])] }] },
  { suit: 'slow', area: 'South', title: 'La Vanille Crocodile Park', line: 'Tortoises and crocodiles · Wildlife · Child friendly', foot: 'La Vanille', deck: ['crocs-and-falls'],
    hook: 'Giant tortoises, crocodiles and the wild south coast.', tags: ['Wildlife', 'Full day', 'Child friendly', 'Open 9:00 – 17:00'],
    pins: [pin(1, 'lavanille', 'La Vanille Nature Park'), pin(2, 'grisgris', 'Gris Gris and Rivière des Anguilles bridge'), pin(3, 'rochester', 'Rochester Falls')],
    stops: [
      { when: 'Morning', tag: 'Wildlife', pin: 1, title: 'La Vanille Nature Park, Rivière des Anguilles', kick: 'Allow 2 – 3 hours', body: ['More than 1,000 Aldabra giant tortoises roam freely, and children can approach and feed them in the designated areas. There are also Nile crocodiles, an insectarium, monkeys, flying foxes and iguanas.', 'Crocodile feeding is at around 11:30 and 14:30. Check the times on the day.'] },
      { when: 'Lunch', tag: 'Eat', pin: 1, title: 'Le Crocodile Affamé, at the park', body: 'Local dishes, including a crocodile burger.' },
      { when: 'Afternoon', tag: 'Coast', pin: 2, title: 'Gris Gris and the Rivière des Anguilles bridge', body: 'The wild south coast, a short drive from the park. Look, but do not swim at Gris Gris. The currents are serious.' },
      { when: 'Late afternoon', tag: 'Waterfall', pin: 3, title: 'Rochester Falls', body: 'One not to miss if you are in the south.' }] },
  { suit: 'wild', area: 'Hidden gems', title: 'The waterfall trail', card: 'Hidden gems: the waterfall trail', line: 'Eau Bleue, Rochester, Rioux and more · Hidden gem', foot: 'Waterfall trail',
    hook: 'The lesser-known cascades from our posts. Pick two or three.', tags: ['Hidden gem', 'Pick two or three', 'Seasonal', 'Ask us for directions'], empty: 'Seasonal', mapLabel: 'Ask us for directions',
    stops: [
      { when: 'Stop', tag: 'Cluny', title: 'Eau Bleue waterfall', kick: 'Not always full', body: 'The water level depends on the season, so check before you drive out.' },
      { when: 'Stop', tag: 'Grand Port', title: 'Rioux waterfall', body: 'A quieter cascade in Grand Port.' },
      { when: 'Stop', tag: 'South', title: 'Rochester Falls', body: 'One not to miss if you are in the south.' },
      { when: 'Stop', tag: 'Mare aux Joncs', title: 'Mare aux Joncs waterfall', body: 'One of the hidden waterfalls from our posts.' },
      { when: 'Stop', tag: 'Chamouny', title: 'Leon waterfall', kick: 'Near Vallée', body: 'In Chamouny, so it pairs with the Vallée day.' },
      { when: 'Stop', tag: 'Gorges', title: 'Black River Gorges waterfalls', body: 'Pair this with the gorges viewpoint on the Tamarin Falls day.' },
      { when: 'Guided', tag: 'Hike', title: 'Prefer a guide?', body: 'Tamarin Falls by hike or canyon, or by boat to the Grand River South East waterfall.', boxes: [gyg(['Tamarin Falls half-day hike', GYG.tfhike], ['Tamarin Falls abseiling and canyoning', GYG.tfcanyon])] }] },
  { suit: 'wild', area: 'Hidden gems', title: 'The secret south', card: 'Hidden gems: the secret south', line: 'Bridges, hidden views, secret pools · Hidden gem', foot: 'The secret south',
    hook: 'Bridges, hidden views, secret pools and a beach you can only look at.', tags: ['Hidden gem', 'Half or full day', 'Take care at the edges', 'No swimming at Pomponette'],
    pins: [pin(1, 'rivanguillesbridge', 'Rivière des Anguilles bridge and Andrea Lodges'), pin(2, 'grisgris', 'Gris Gris secret cave'), pin(3, 'pomponette', 'Pomponette Beach'), pin(4, 'rivgalets', 'Rivière des Galets')],
    stops: [
      { when: 'Morning', tag: 'Bridge', pin: 1, title: 'Rivière des Anguilles bridge', body: 'One of the hidden spots on the island, with some history attached.' },
      { when: 'Late morning', tag: 'Views', pin: 1, title: 'Andrea Lodges', body: 'Hidden views, and a real adventure trip.' },
      { when: 'Midday', tag: 'Cave', pin: 2, title: 'The secret cave at Gris Gris', body: 'Be careful. The edges are unfenced and the currents are strong.' },
      { when: 'Afternoon', tag: 'Beach', pin: 3, title: 'Pomponette Beach', body: 'A hidden beach in the south with stunning colours of the sea. Swimming is not allowed, but it is a good place to just be.' },
      { when: 'Late afternoon', tag: 'Coast', pin: 4, title: 'Rivière des Galets and Benares', body: 'Rivière des Galets has a rugged, stunning coastline. At Benares there is a secret pool and a beach.' }] },
  { suit: 'roots', area: 'East', title: 'Mahébourg market and local culture', card: 'Mahébourg and the east', line: 'Market, Blue Bay, Pointe d’Esny · Child friendly', foot: 'Mahébourg', deck: ['mahebourg-monday'],
    hook: 'Waterfront, clear water and beach hopping.', tags: ['Full day', 'Child friendly', 'Market day is Monday'],
    pins: [pin(1, 'mahebourg', 'Mahébourg waterfront and market'), pin(2, 'bluebay', 'Blue Bay'), pin(3, 'esny', 'Pointe d’Esny')],
    stops: [
      { when: 'Morning', tag: 'Market', pin: 1, title: 'Mahébourg market and the waterfront', kick: 'Market day is Monday', body: 'Explore the market and the waterfront.' },
      { when: 'Late morning', tag: 'Water', pin: 2, title: 'Blue Bay, for the clearest water on the island', body: 'Blue Bay has the clearest water on the island.' },
      { when: 'Afternoon', tag: 'Beach', pin: 3, title: 'Pointe d’Esny, for beach hopping', body: 'Stop at Pointe d’Esny for beach hopping.' }] },
  { suit: 'water', area: 'East', title: 'Aquacity and the east coast', line: 'Undersea walk, parasailing · Water sports · Child friendly', foot: 'Aquacity', deck: ['walk-on-the-seabed'],
    hook: 'Walk under the sea at Belle Mare, then a slow afternoon in the east.', tags: ['Water sports', 'Full day', 'Child friendly', 'Book ahead'],
    pins: [pin(1, 'aquacity', 'Aquacity, Belle Mare'), pin(2, 'troudeaudouce', 'Trou d’Eau Douce'), pin(3, 'cerfs', 'Île aux Cerfs')],
    stops: [
      { when: 'Morning', tag: 'Water sports', pin: 1, title: 'Aquacity, Belle Mare', kick: 'Undersea walk, parasailing, tube ride', body: ['Walk on the seabed in a helmet (no need to swim), or go parasailing, solo or double, or on the tube ride. There is also a combo package.', 'The undersea walk is not recommended for pregnant women. Check minimum ages when you book.'], boxes: [{ type: 'link', head: 'Book here', links: [['aquacitymauritius.com', W.aquacity]] }] },
      { when: 'Lunch', tag: 'Village', pin: 2, title: 'Trou d’Eau Douce', body: 'A slow-living fishing village with plenty to explore, and the departure point for Île aux Cerfs.' },
      { when: 'Afternoon', tag: 'Island', pin: 3, title: 'Île aux Cerfs, by catamaran (optional)', kick: 'Full-day trip', body: 'Swap the afternoon for the full-day catamaran to Île aux Cerfs.', boxes: [gyg(['Île aux Cerfs catamaran', GYG.cat])] }] },
  { suit: 'roots', area: 'Capital', title: 'Port Louis and culture tours', card: 'Port Louis and culture', line: 'Market, sugar, romantic dinner · Culture · Honeymoon', foot: 'Port Louis', deck: ['capital-street-food', 'sugar-rum-lilies'],
    hook: 'The capital by day, a romantic dinner by the sea.', tags: ['Culture', 'Honeymoon', 'Full day', 'Guide optional', '5% discount code'],
    pins: [pin(1, 'market', 'Central Market, Chinatown and Caudan'), pin(2, 'aventure', 'L’Aventure du Sucre'), pin(3, 'laplage', 'La Plage, Trou aux Biches (dinner)')],
    stops: [
      { when: 'Morning', tag: 'Market', pin: 1, title: 'Central Market, Chinatown and Caudan for lunch', kick: 'Try a Pillai alouda', body: ['Try a Pillai alouda, the famous one: a Mauritian favourite drink. Then Chinatown, and lunch at Caudan.', 'Want a guide? Book the Port Louis culture tour.'], boxes: [gyg(['Port Louis culture tour', GYG.pl])] },
      { when: 'Afternoon', tag: 'Sugar', pin: 2, title: 'L’Aventure du Sucre', body: 'A museum in a former sugar factory.', boxes: [gyg(['L’Aventure du Sucre', GYG.sucre])] },
      { when: 'Dinner', tag: 'Romantic', pin: 3, title: 'La Plage beach club, Trou aux Biches', body: 'A romantic dinner by the sea.', boxes: [{ type: 'link', links: [['laplage.mu', W.laplage]] }] }] },
  { suit: 'slow', area: 'North', title: 'Cap Malheureux and the northern beaches', card: 'Cap Malheureux and the northern beaches', line: 'Red church, beach hopping · Child friendly', foot: 'Cap Malheureux', deck: ['sunday-beach-hop'],
    hook: 'The red church, then along the coast. Sunday is the best day, when the locals come out.', tags: ['Half or full day', 'Child friendly', 'Best on a Sunday'],
    pins: [pin(1, 'capmal', 'Cap Malheureux red church'), pin(2, 'bainboeuf', 'Bain Boeuf'), pin(3, 'pereybere', 'Pereybere'), pin(4, 'montchoisy', 'Mont Choisy'), pin(5, 'laplage', 'La Plage, Trou aux Biches')], order: [1, 2, 3, 4, 5],
    stops: [
      { when: 'Morning', tag: 'Church', pin: 1, title: 'The red church at Cap Malheureux', body: 'Start with the red church, then drive along the coast.' },
      { when: 'Brunch', tag: 'Eat', title: 'Brunch at The Good Life', body: 'A relaxed brunch.', boxes: [{ type: 'link', links: [['thegoodlifemauritius.com', W.goodlife]] }] },
      { when: 'Afternoon', tag: 'Beaches', pin: 2, title: 'Bain Boeuf, Pereybere, Mont Choisy, Trou aux Biches', kick: 'Pick two', body: 'Sunday is when locals come out and the beaches are at their best.' },
      { when: 'Lunch or dinner', tag: 'Eat', title: 'Pick one of these, or slot them in during your stay in the north', body: 'All of them are great.', boxes: [{ type: 'eat', links: EAT3.concat([['Bloom', W.bloom], ['Oboe Garden', W.oboe]]) }] }] },
  { suit: 'slow', area: 'North', title: 'Grand Baie', line: 'Bazaar and a beach club afternoon · Child friendly', foot: 'Grand Baie', deck: ['sunday-beach-hop'],
    hook: 'The bazaar, the beach and a long beach club afternoon.', tags: ['Easy day', 'Child friendly', 'Pool and sunset'],
    pins: [pin(1, 'bazaar', 'Grand Baie bazaar and public beach'), pin(2, 'eden', 'Eden Beach and 2Beach Club'), pin(3, 'laplage', 'La Plage, Trou aux Biches')], order: [1, 2], minKm: 5,
    stops: [
      { when: 'Morning', tag: 'Bazaar', pin: 1, title: 'The Grand Baie bazaar and the public beach', body: 'Browse the bazaar, then the public beach.' },
      { when: 'Afternoon', tag: 'Beach club', pin: 2, title: 'A long beach club afternoon', kick: 'Pick one', body: '2Beach Club, Eden Beach or La Plage.', boxes: [{ type: 'eat', links: EAT3 }] },
      { when: 'Late afternoon', tag: 'Relax', title: 'Back to the hotel for pool time and sunset', body: 'Head back for a relaxing pool session and sunset.' }] },
  { suit: 'water', area: 'North', title: 'Submarine, and chilling at Trou aux Biches', card: 'Submarine and Trou aux Biches', line: 'Under the lagoon, then beach · Honeymoon · Child friendly', foot: 'Submarine and Trou aux Biches', deck: ['twenty-thousand-leagues'],
    hook: 'Go under the lagoon in the morning, then do very little.', tags: ['Honeymoon', 'Half day', 'Child friendly', 'Book ahead'],
    pins: [pin(1, 'bluesafari', 'Blue Safari Submarine, Trou aux Biches'), pin(2, 'laplage', 'La Plage, Trou aux Biches'), pin(3, 'eden', 'Eden Beach and 2Beach Club, Grand Baie')], minKm: 5,
    stops: [
      { when: 'Morning', tag: 'Submarine', pin: 1, title: 'Blue Safari Submarine, from Trou aux Biches', body: 'See the reef from below. Check the minimum age when you book.', boxes: [{ type: 'boat', head: 'Book with the Moris Diaries team', text: 'We book the Blue Safari Submarine for you. Message us your date and how many of you are going.' }] },
      { when: 'Lunch', tag: 'Beach club', pin: 2, title: 'La Plage, Trou aux Biches', body: 'A long lunch by the sea.', boxes: [{ type: 'link', links: [['laplage.mu', W.laplage]] }] },
      { when: 'Afternoon', tag: 'Beach', pin: 2, title: 'Trou aux Biches public beach', body: 'Turquoise lagoon views at one of the north coast’s most postcard-perfect beaches. Swim, paddle and rest.' },
      { when: 'Sunset', tag: 'Grand Baie', pin: 3, title: 'Sunset at Eden Beach or 2Beach Club', kick: 'Optional', body: 'Drive on to Grand Baie for a sunset drink.', boxes: [{ type: 'eat', links: [EAT3[0], EAT3[2]] }] }] }
];

/* ------------------------------------------------------------------ extra CSS */
const GCSS = `
.gb-cov .h1{font-size:46pt;margin-top:6mm}
.gb-cov .kick{margin-top:6mm;color:#E3C27E;font:800 8.4pt/1 'Urbanist';letter-spacing:.34em;text-transform:uppercase}
.gb-cov .tag2{margin-top:3mm;font:italic 400 12.5pt/1.3 'Fraunces',serif;color:rgba(247,240,222,.88)}
.saves{margin:7mm auto 0;display:grid;grid-template-columns:1fr 1fr;gap:6mm;width:160mm}
.save{padding:4.4mm 4mm;border-radius:3mm;background:rgba(0,0,0,.18);box-shadow:inset 0 0 0 .25mm rgba(227,194,126,.4);display:flex;flex-direction:column;align-items:center;gap:2.4mm}
.save .cap{color:#E3C27E;font-size:7.4pt}
.save small{font-size:8pt;color:rgba(247,240,222,.78)}
.save a{display:flex;flex-direction:column;align-items:center;gap:2.4mm}
/* how-to sheet */
.how{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:6mm}
.how .item ul{list-style:none;margin-top:2mm}
.how .item li{position:relative;padding:1.1mm 0 1.1mm 4mm;font-size:8.8pt;line-height:1.4;color:#334D55;border-bottom:.25mm solid #DCE4E5}
.how .item li:last-child{border-bottom:0}
.how .item li::before{content:'';position:absolute;left:0;top:2.7mm;width:1.6mm;height:1.6mm;border-radius:50%;background:var(--sc)}
.how .item li a{color:var(--sc);font-weight:800;border-bottom:.25mm solid currentColor}
.how .item .gi{display:inline-grid;place-items:center;width:7mm;height:7mm;border-radius:50%;background:var(--sc);color:#fff}
.how .item .gi .gl{width:4mm;height:4mm}
.how .item .ih2{display:flex;align-items:center;gap:2.4mm}
.how .item .ih2 h4{margin:0}
.sh-in{--k:1}
.pins-note{margin-top:6mm;display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.pins-note .box{margin:0}
.skey{margin-top:6mm}
.skey .row{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:2.6mm}
.skey .s{display:grid;grid-template-columns:8mm 1fr;gap:2mm;align-items:center;padding:2.6mm 2.8mm;border-radius:2.4mm;background:#fff;box-shadow:inset 0 0 0 .3mm color-mix(in srgb,var(--sc) 40%,transparent)}
.skey .s .mini{width:8mm;height:11.2mm;border-radius:1mm;display:grid;place-items:center;color:var(--sc);box-shadow:inset 0 0 0 .3mm var(--sc),inset 0 0 0 .7mm #FFFDF7,inset 0 0 0 .85mm color-mix(in srgb,var(--sc) 40%,transparent)}
.skey .s b{display:block;font:400 11pt/1.1 'Oliver';color:var(--sc)}
.skey .s span.m{font-size:7.4pt;line-height:1.3;color:#334D55}
.skey .s.jk{--sc:#8A6A22}
/* pick a day */
.pick .hand{grid-template-columns:repeat(4,44mm);row-gap:7mm;margin-top:7mm}
.pick .howto{margin-top:8mm}
.pick .cta{margin-top:8mm}
.pick .hcell .dl{font-size:11pt}
.pick .note{grid-column:span 1;align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:2mm;padding:4mm;border-radius:3mm;border:.35mm solid rgba(227,194,126,.45);color:rgba(247,240,222,.86);font-size:8.4pt;line-height:1.45}
.pick .note .cap{color:#E3C27E}
.pick .note.w2{grid-column:span 2}
.pick .note .sk2{display:flex;align-items:center;gap:1.8mm;font-size:7.8pt}
.pick .note .sk2 .gl{width:3.6mm;height:3.6mm;color:var(--c)}
.pick .note .sk2 b{font-weight:800;color:#F7F0DE}
.pick .aside{margin-top:7mm;padding:4.4mm 5mm;border-radius:3mm;background:#F7F0DE;color:#10262E;display:grid;grid-template-columns:auto 1fr;gap:4mm;align-items:center}
.pick .aside .cap{color:#C9551F}
.pick .aside p{font-size:9pt;line-height:1.5;color:#334D55}
/* links sheet */
.lgroups{margin-top:6mm;display:flex;flex-direction:column;gap:4.4mm}
.lg{border-radius:3mm;background:#fff;padding:4mm 4.4mm;box-shadow:inset 0 0 0 .3mm color-mix(in srgb,var(--sc) 40%,transparent)}
.lg .lh{display:flex;align-items:center;gap:2.4mm}
.lg .lh .mini{width:7mm;height:9.8mm;border-radius:.9mm;display:grid;place-items:center;color:var(--sc);box-shadow:inset 0 0 0 .3mm var(--sc),inset 0 0 0 .65mm #FFFDF7,inset 0 0 0 .8mm color-mix(in srgb,var(--sc) 40%,transparent)}
.lg .lh h4{font:400 14pt/1 'Oliver';color:#10262E}
.lg .lh .cap{margin-left:auto;color:var(--sc)}
.lg ul{list-style:none;margin-top:2mm;display:grid;grid-template-columns:1fr;column-gap:6mm}
.lg li{display:grid;grid-template-columns:4.4mm 1fr auto;gap:2.4mm;align-items:center;padding:2mm 0;border-bottom:.25mm solid #DCE4E5;font-size:8.8pt;line-height:1.3}
.lg li::before{content:'';width:3.6mm;height:3.6mm;border:.4mm solid #10262E;border-radius:.7mm}
.lg li a{color:#10262E;font-weight:700}
.lg li .d{font:800 6.2pt/1 'Urbanist';letter-spacing:.12em;text-transform:uppercase;color:var(--sc);white-space:nowrap}
.lg li .ar{color:var(--sc)}
.codebar{margin-top:3mm;display:flex;align-items:center;gap:2mm;flex-wrap:wrap;font-size:8.6pt;color:#334D55}
`;

/* ------------------------------------------------------------------ pages */
const pad2 = n => String(n).padStart(2, '0');
const sheetTop = r => `<div class="sh-top"><span class="brand">Moris Diaries</span><span class="cap">${esc(r)}</span></div>`;
const sheetFoot = (l, p) => `<div class="sh-foot"><span>${esc(l)}</span><span>One planner · Endless escapes · ${pad2(p)}</span></div>`;

function cover(p) {
  const pick = [1, 4, 5, 9, 13, 15, 16, 18].map(n => { const d = DAYS[n - 1]; return { suit: d.suit, rank: String(n), title: d.card || d.title, hook: d.area, meta: 'Day idea ' + n, pins: d.pins || [], empty: d.empty }; });
  pick.splice(4, 0, { suit: 'joker', rank: '★', title: 'Island Vibes boats', hook: 'Our own private boats', meta: 'Signature', pins: [pin(1, 'blackriverbay', ''), pin(2, 'crystalrock', ''), pin(3, 'cerfs', '')] });
  const html = T.coverPage({ cards: pick, eyebrow: 'The whole Island Deck, dealt', topRight: 'Free guidebook · 18 day ideas', titleHTML: 'Mauritius,<br>day by day', page: p, step: 6.2, cw: 54,
    kicker: 'The ultimate guidebook',
    subHTML: `<span class="cap">Pick a day · Book the best · Curated by locals</span>`,
    ideaHTML: `<div class="saves"><div class="save"><span class="cap">Save 5%</span><a href="${URL.app}"><span class="stamp big f">MAURITIUSEDITS5</span><small>In the GetYourGuide app · first booking only</small></a></div><div class="save"><span class="cap">Save 15% on a car</span><a href="${URL.hertz}"><span class="stamp big f">MORISD</span><small>With Hertz Mauritius</small></a></div></div>`,
    foot: 'Curated in Mauritius · December 2026' });
  return html.replace('class="safe cov"', 'class="safe cov gb-cov"');
}

function howTo(p) {
  const it = (suit, glyph, title, lis) => `<div class="item" style="--sc:${SUITS[suit].c}"><div class="ih2"><span class="gi">${g(glyph)}</span><h4>${title}</h4></div><ul>${lis.map(l => `<li>${l}</li>`).join('')}</ul></div>`;
  const u = (t, h) => `<a href="${h}">${esc(t)}</a>`;
  return `<section class="pg felt nofr"><div class="sheet"></div><div class="sh-in">
${sheetTop('How it works')}
<div style="margin-top:6mm"><div class="eyebrow">Before you book</div><div class="h2">How to use this guide</div><div class="lead">Eighteen day ideas, a set of private boat trips and a page of every booking link in one place. Mix and match. Each day is a menu, so take what suits you and drop the rest.</div></div>
<div class="how">
${it('water', 'water', 'GetYourGuide', [`Download the app: ${u('gyg.me/mauritiusedits-app', URL.app)}`, `Use code ${T.codeStamp()} for an additional 5% off`, 'The code is valid for first-time bookings only', 'Every link in this guide opens in the app'])}
${it('roots', 'roots', 'Hire a car', [`Hertz Mauritius: ${u('hertz.mu', URL.hertz)}`, 'Use code <span class="stamp">MORISD</span> for 15% off', 'Left-hand drive on the island. Mountain roads are narrow and unlit after dark'])}
${it('wild', 'wild', 'Private guided tours', ['From Rs 5,500 per day', 'Airport transfers and day transfers available', `Contact the Moris Diaries team: ${u('WhatsApp +44 7507 822532', URL.wa)}`])}
${it('slow', 'joker', 'Private boat trips', ['Our own Island Vibes boats, on pages 6 and 7', 'Reserve with us and pay on the day', 'Shared options on GetYourGuide too'])}
</div>
<div class="pins-note"><div class="box info" style="--sc:#C9551F"><h5>Tags and map pins</h5><div class="txt2">Tags like Honeymoon, Adrenaline and Child friendly show who a day suits. Always check minimum ages and heights with the operator.</div></div>
<div class="box info" style="--sc:#C9551F"><h5>On the map</h5><div class="txt2">Most days have a small map with numbered pins. Pins show the area of each stop, so check the exact location before you set off.</div></div></div>
<div class="skey"><div class="eyebrow" style="font-size:13pt">Reading the cards</div><div class="lead" style="font-size:10.4pt;margin-top:1mm">Every day idea is a card from the Island Deck. The corner shows the day number and its suit.</div>
<div class="row">${['water', 'wild', 'roots', 'slow'].map(s => `<div class="s" style="--sc:${SUITS[s].c}"><span class="mini">${g(s)}</span><span><b>${SUITS[s].n}</b><span class="m">${SUITS[s].means}</span></span></div>`).join('')}</div></div>
${sheetFoot('How it works', p)}
</div></section>`;
}

function pickPage(p, part, nums, extra) {
  const cell = n => {
    if (n === 'B') return `<div class="hcell"><span class="dl">Boats<small>South West and East</small></span>${L.cardHTML({ suit: 'joker', rank: '★', title: 'Private boat trips', hook: 'South West and East · Island Vibes', meta: 'Pages 6 and 7', pins: [pin(1, 'blackriverbay', ''), pin(2, 'crystalrock', ''), pin(3, 'cerfs', '')] }, 44)}</div>`;
    if (n === '+') return `<div class="hcell"><span class="dl">Extras<small>Page 26</small></span>${L.cardHTML({ suit: 'water', rank: '+', title: 'More on the water', hook: 'Amber Island kayak, submarine, catamaran', meta: 'Extras', pins: [pin(1, 'ambre', ''), pin(2, 'bluesafari', ''), pin(3, 'cerfs', '')] }, 44)}</div>`;
    if (typeof n === 'string') return n;
    const d = DAYS[n - 1];
    return `<div class="hcell"><span class="dl">Day ${n}<small>${esc(d.area)} · p${pad2(n + 7)}</small></span>${L.cardHTML({ suit: d.suit, rank: String(n), title: d.card || d.title, hook: d.line, meta: d.area, pins: d.pins || [], empty: d.empty }, 44)}</div>`;
  };
  return `<section class="pg felt"><div class="safe pick">
${T.feltTop('', 'Pick a day')}
<div class="fh"><div class="eyebrow">Overview · the deck, ${part} of 3</div><div class="h2">Pick a day</div>${part === 1 ? '<p>Grouped by area, so you can match a day to wherever you are staying. Look for the tags: Honeymoon, Adrenaline, Child friendly, Hidden gem and more.</p>' : ''}</div>
<div class="hand">${nums.map(cell).join('')}</div>
${extra || ''}
${T.feltFoot('Overview · page ' + part + ' of 3', p)}
</div></section>`;
}

function build(hints) {
  const pages = []; let pg = 0; const P = () => ++pg;
  pages.push(cover(P()));
  pages.push(howTo(P()));
  const key = `<div class="note"><span class="cap">The suits</span>${['water', 'wild', 'roots', 'slow'].map(s => `<span class="sk2" style="--c:${SUITS[s].c}">${g(s)}<span><b>${SUITS[s].n}</b> · ${SUITS[s].means}</span></span>`).join('')}</div>`;
  const howto = `<div class="howto">${[['The corner', 'The day number and its suit. Water, Wild, Roots or Slow sets the mood of the day.'], ['The art', 'The day’s stops pinned on the real coastline. Pins show the area, so check the exact spot.'], ['The page', 'Each card has its own page with the full timeline, booking links and the matching card in the Island Deck.']].map((h, i) => `<div><span class="hn">${i + 1}</span><b>${h[0]}</b><span>${h[1]}</span></div>`).join('')}</div>`;
  pages.push(pickPage(P(), 1, ['B', 1, 2, 3, 4, 5, 6, key], howto));
  const cta = `<div class="cta"><div><div class="cap">Two codes worth having</div><p>Save 5% on your first GetYourGuide booking with code <span class="stamp">MAURITIUSEDITS5</span> in the app (<a class="u" href="${URL.app}">gyg.me/mauritiusedits-app</a>), and 15% on a car with <a class="u" href="${URL.hertz}">Hertz Mauritius</a>, code <span class="stamp">MORISD</span>.</p></div></div>`;
  const key2 = key.replace('class="note"', 'class="note w2"');
  const tags = `<div class="howto">${[['Tags', 'Honeymoon, Adrenaline, Child friendly, Hidden gem and more show who a day suits.'], ['Ages and heights', 'Always check minimum ages and heights with the operator.'], ['Map pins', 'Pins show the area of each stop, so check the exact location before you set off.']].map((h, i) => `<div><span class="hn">${i + 1}</span><b>${h[0]}</b><span>${h[1]}</span></div>`).join('')}</div>`;
  pages.push(pickPage(P(), 2, [7, 8, 9, 10, 11, 12, key2], tags + cta));
  const drive = `<div class="note"><span class="cap">Driving here</span><span>Roads are good, but drive times run longer than the map suggests once you leave the motorway. Pairing two ideas from the same area is easier than crossing the island in a day.</span></div>`;
  const guide = `<div class="cta"><div><div class="cap">Private guided tours</div><p>From Rs 5,500 per day, with airport transfers and day transfers available. Or have us build any of these days around your dates: <a class="u" href="${URL.mail}">hello@thedodocollective.com</a>.</p></div>${T.waBtn()}</div>`;
  pages.push(pickPage(P(), 3, [13, 14, 15, 16, 17, 18, '+', drive], guide));

  // boats
  const SW = [pin(1, 'blackriverbay', 'Dolphins'), pin(2, 'crystalrock', 'Crystal Rock'), pin(3, 'benitiers', 'Île aux Bénitiers')];
  pages.push(T.boatsPage({ eyebrow: 'Island Vibes · our own boats', title: 'Signature boat trips, South West', intro: 'Private for your group, maximum 4 guests. Message the Moris Diaries team to reserve, and pay on the day.', topRight: 'Private boats · South West', foot: 'Private boats · page 1 of 2', page: P(),
    reserve: 'Private for your group, maximum 4 guests. Reserve with us and pay on the day.',
    boats: [
      { when: '6:00 – 13:30', kind: 'Full day · or 9:30 – 15:00', title: 'Signature Full Day Island Vibes', body: ['Swim with dolphins and snorkel with turtles, then visit the famous Crystal Rock.', 'BBQ on Île aux Bénitiers: chicken, lobster, fish, salads and desserts, with drinks onboard.'], price: 'Rs 21,500 for 2 guests · Rs 3,500 for each extra guest · max 4', pins: SW, mapLabel: 'South west', mapH: 38 },
      { when: '6:00 – 9:30', kind: 'Morning', title: 'Signature Morning Excursion', sub: 'Rs 13,500 for 2', body: ['Swim with dolphins, snorkel with turtles and visit Crystal Rock. Snacks and drinks included.'], price: 'Rs 13,500 for 2 guests · Rs 2,000 for each extra guest · max 4', pins: SW.slice(0, 2), mapLabel: 'South west', mapH: 34 },
      { when: '16:30 – 19:00', kind: 'Sunset', title: 'Signature Island Vibes Sunset Excursion', sub: 'Wine on board', body: ['A lagoon tour at sunset, with snorkelling and wine served on board. A good one for couples.'], price: 'Rs 12,000 for 2 guests · Rs 2,000 for each extra guest · max 4', empty: 'Sunset' }] }));
  pages.push(T.boatsPage({ eyebrow: 'Island Vibes · east, plus shared options', title: 'The east, and shared boats', topRight: 'Private boats · East and shared', foot: 'Private boats · page 2 of 2', page: P(),
    boats: [
      { when: 'Full day', kind: 'East', title: 'Signature Island Vibes: Five Islands', sub: 'Rs 21,000 for 2 guests', body: ['GRSE Waterfall and snorkelling, island stops and a swim at Île aux Phares and Îlot Aigrettes, then a BBQ lunch on Île aux Cerfs. Message the Moris Diaries team to reserve, and pay on the day.', 'Shared places are available depending on availability, at Rs 5,000 per person.'], price: 'Rs 21,000 for 2 guests · shared Rs 5,000 per person', wa: 1,
        pins: [pin(1, 'grse', 'GRSE Waterfall'), pin(2, 'ileauxphares', 'Île aux Phares'), pin(3, 'aigrettes', 'Îlot Aigrettes'), pin(4, 'cerfs', 'Île aux Cerfs')], mapLabel: 'East', minKm: 8, mapH: 64, deck: ['five-islands-waterfall'] },
      { light: 1, suit: 'water', jk: 'SHARED', when: 'Shared', kind: 'Book online · pick one', title: 'Prefer a shared boat on GetYourGuide?', body: ['Speedboat to five islands, three northern islands, or a catamaran to Île aux Cerfs.'], gyg: [['5 islands speedboat', GYG.speed], ['3 northern islands', GYG.north], ['Île aux Cerfs catamaran', GYG.cat]], empty: 'Shared boats', mapLabel: 'Shared boats' },
      { light: 1, suit: 'water', jk: 'OCEAN', when: 'Half day', kind: 'Ocean floor · pick one', title: 'Walk on the seabed or go under in a submarine', body: ['Blue Safari Submarine is a good one for everyone in the family. Message the Moris Diaries team and we will book it for you.'], wa: 1, pins: [pin(1, 'bluesafari', 'Blue Safari Submarine')], mapLabel: 'Ocean floor', minKm: 8, mapH: 52, deck: ['twenty-thousand-leagues', 'walk-on-the-seabed'] }] }));

  // day ideas
  DAYS.forEach((d, i) => {
    const n = i + 1;
    pages.push(T.dayPage(Object.assign({}, d, { idx: n, eyebrow: `Day idea ${pad2(n)} · ${d.area}`, label: d.area, footL: `Day idea ${pad2(n)} · ${d.foot}`, pins: d.pins || [], mapLabel: d.mapLabel || d.area }), { page: P(), hints }));
  });

  // extras
  pages.push(T.boatsPage({ eyebrow: 'Extras · more on the water', title: 'More ways to get on the water', intro: 'Add one of these to any day in the right area.', topRight: 'Extras', foot: 'Extras', page: P(),
    boats: [
      { light: 1, suit: 'water', jk: 'KAYAK', when: 'Half day', kind: 'Kayak · shared tour', title: 'Amber Island Kayak Expedition', body: ['A kayak expedition to Amber Island.'], gyg: [['Amber Island kayak expedition', GYG.amber]], pins: [pin(1, 'ambre', 'Amber Island')], mapLabel: 'North east', minKm: 8, deck: ['amber-mangroves'] },
      { light: 1, suit: 'water', jk: 'SUB', when: 'Half day', kind: 'Submarine', title: 'Blue Safari Submarine', body: ['See the reef from below. Message the Moris Diaries team and we will book it for you.'], wa: 1, pins: [pin(1, 'bluesafari', 'Blue Safari Submarine, Trou aux Biches')], mapLabel: 'North', minKm: 8, deck: ['twenty-thousand-leagues'] },
      { light: 1, suit: 'water', jk: 'CAT', when: 'Full day', kind: 'Catamaran', title: 'Île aux Cerfs catamaran', body: ['A catamaran day to Île aux Cerfs.'], gyg: [['Île aux Cerfs catamaran', GYG.cat]], pins: [pin(1, 'troudeaudouce', 'Trou d’Eau Douce'), pin(2, 'cerfs', 'Île aux Cerfs')], mapLabel: 'East', minKm: 8 }] }));

  // every link
  const grp = (suit, title, cap, rows) => `<div class="lg" style="--sc:${suit === 'joker' ? '#8A6A22' : SUITS[suit].c}"><div class="lh"><span class="mini">${g(suit)}</span><h4>${esc(title)}</h4><span class="cap">${esc(cap)}</span></div><ul>${rows.map(r => `<li><a href="${esc(r[1])}">${esc(r[0])}</a><span class="d">${r[2] ? esc(r[2]) : ''}${r[1] ? ARROW : ''}</span></li>`).join('')}</ul></div>`;
  const linkSheet = (part, title, groups, intro) => `<section class="pg felt nofr"><div class="sheet"></div><div class="sh-in">
${sheetTop('Every link · page ' + part + ' of 2')}
<div style="margin-top:6mm"><div class="eyebrow">Quick reference · the checklist</div><div class="h2">${esc(title)}</div>${intro ? `<div class="lead">${intro}</div>` : ''}</div>
<div class="lgroups">${groups.join('')}</div>
${sheetFoot('Links · page ' + part + ' of 2', pg)}
</div></section>`;
  P(); pages.push(linkSheet(1, 'Every link in one place', [
    grp('water', 'Boats and water', 'GetYourGuide', [['5 islands speedboat', GYG.speed, 'Shared · p07'], ['3 northern islands', GYG.north, 'Shared · p07'], ['Île aux Cerfs catamaran', GYG.cat, 'Day 14 · p21'], ['Amber Island kayak expedition', GYG.amber, 'Extras · p26'], ['Kayak on the Tamarin River', GYG.kayak, 'Days 3, 5']]),
    grp('wild', 'Adrenaline', 'GetYourGuide', [['Vallée entry ticket', GYG.vallee, 'Day 9 · p16'], ['Vallée waterfall zip-line, 300 m', GYG.zip300, 'Day 9'], ['Vallée signature zip-line, 1.5 km', GYG.zip15, 'Day 9'], ['Vallée single quad', GYG.squad, 'Day 9'], ['Vallée double quad', GYG.dquad, 'Day 9'], ['Vallée quad, 7 zip-lines, Nepalese bridge and lunch', GYG.allin, 'Day 9'], ['Quad bike, 2 hours', GYG.quad2, 'Day 8 · p15'], ['Quad bike, full day', GYG.quadfd, 'Day 8'], ['Bel Ombre buggy tour', GYG.buggy, 'Day 8'], ['South Mauritius Vespa ride', GYG.vespa, 'Day 8']])
  ], `Open these in the GetYourGuide app and add code ${T.codeStamp()} for an extra 5% off your first booking. Tick them off as you book.`));
  P(); pages.push(linkSheet(2, 'Hikes, culture and websites', [
    grp('roots', 'Hikes, horses and culture', 'GetYourGuide', [['Tamarin Falls half-day hike', GYG.tfhike, 'Days 6, 11'], ['Tamarin Falls abseiling and canyoning', GYG.tfcanyon, 'Days 6, 11'], ['Le Morne Brabant hike', GYG.morne, 'Day 4 · p11'], ['Horse ride', GYG.horse, 'Day 7 · p14'], ['Chamarel Geopark', GYG.geo, 'Day 1 · p08'], ['L’Aventure du Sucre', GYG.sucre, 'Day 15 · p22'], ['Port Louis culture tour', GYG.pl, 'Day 15 · p22']]),
    grp('joker', 'Our own operators', 'Partners', [['Underwater waterfall shared helicopter flight', HELI, 'Day 5 · p12'], ['Horse riding, Le Morne (Rs 4,300)', HORSE, 'Day 7 · p14'], ['Island Vibes private boats: message the Moris Diaries team', URL.wa, 'p06 – 07'], ['Blue Safari Submarine: message the Moris Diaries team', URL.wa, 'Day 18 · p25']]),
    grp('slow', 'Websites and restaurants', 'Book direct', [['Casela Nature Parks', W.casela, 'Day 2 · p09'], ['Aquacity, Belle Mare', W.aquacity, 'Day 14 · p21'], ['Moon Bar’k, Tamarin', W.moonbark, 'Days 1, 3, 4'], ['La Plage', W.laplage, 'Days 15 – 18'], ['2Beach Club', W.twobeach, 'Days 16 – 18'], ['The Good Life', W.goodlife, 'Day 16 · p23'], ['C Beach Club', W.cbeach, 'Day 7 · p14']])
  ]));
  pages.push(T.closingPage({ topRight: 'The ultimate guidebook', page: P() }));
  return L.doc('Mauritius, day by day · The Ultimate Guidebook · Moris Diaries', T.PCSS + GCSS, pages);
}

module.exports = { build, DAYS };
