// THE ISLAND DECK — suits 1 and 2. Editorial: senior travel desk, Moris Diaries, December 2026.
// a: activities.id (booking link comes from the activities table). p: key in places.js.
const ALL = [1,2,3,4,5,6,7,8,9,10,11,12];
module.exports = [

/* ───────────────────────── WATER 🌊 ───────────────────────── */
{ s:"gunners-quoin-run", suit:"water", r:1, e:"⛵", title:"The Gunner's Quoin Run",
  hook:"A full day sailing to the northern islets, with BBQ smoke drifting over Îlot Gabriel.",
  intro:"This is the boat day every first-timer should have. You sail out past the wedge of Coin de Mire to snorkel water that turns from teal to ink. Lunch is on a sandbar islet so small you can walk round it before the rum punch arrives.",
  kind:"full", coast:"north", base:"north", dur:"7½ h", start:"08:45", int:2, bud:2, best:["first-timers","couples","friends","families"],
  tags:["catamaran","snorkelling","bbq","islands"], months:[4,5,9,10,11,12], ahead:true,
  season:"Calmest April to May and September to December. Winter trade winds can make the crossing to Gabriel bumpy.",
  secret:"Sit on the starboard bow going out: you get Coin de Mire's cliff face in full, and the spray stays on the other side.",
  rain:"Swap with the Star Hope submarine card. It runs in light rain and the reef doesn't care about the weather.",
  pairs:["twenty-thousand-leagues","sunday-beach-hop"],
  stops:[
   {t:"08:45", h:"Check in at Sunset Boulevard", b:"Meet the crew at the Grand Baie jetty for the safety briefing. Shoes off from here on.", p:"sunsetblvd", a:"b17de98b-1115-4836-acfb-38973a99f31a"},
   {t:"10:30", h:"Snorkel under Coin de Mire", b:"A swim stop beneath the 'Gunner's Quoin', the wedge-shaped islet that guards the north.", p:"coindemire"},
   {t:"12:30", h:"BBQ lunch off Îlot Gabriel", b:"Free time on a sandbar islet ringed by its own lagoon, with the grill going on board.", p:"ilotgabriel"},
   {t:"16:15", h:"Back to Grand Baie", b:"A slow cruise home with music and drinks. Want it private? Vitamin Sea and One Drop run their own boats.", p:"sunsetblvd", a:"10291c2c-0fde-4b09-9d5f-6bf615468974"}
  ]},

{ s:"glass-bottom-blue-bay", suit:"water", r:2, e:"🐠", title:"The Blue Bay Aquarium",
  hook:"A half morning on the clearest water in the country. No snorkelling skills needed.",
  intro:"Blue Bay is a protected marine park, and the glass-bottom boat lets non-swimmers see the brain coral too. Add the little hop out to Île aux Camisard and you're back for lunch in Mahébourg.",
  kind:"half", coast:"east", base:"south-east", dur:"3–4 h", start:"09:00", int:1, bud:1, best:["families","non-swimmers","first-timers"],
  tags:["marine park","snorkelling","easy"], months:ALL, ahead:false,
  season:"Good all year. The south-east trade winds (June to August) chop the surface, so go early.",
  secret:"Bring reef-safe sunscreen. Rangers do check, and the coral here is the reason the water is that colour.",
  rain:"Cook-along with Kwizine Mama in Mahébourg instead (Roots 7).",
  pairs:["mahebourg-monday","ebony-island"],
  stops:[
   {t:"09:00", h:"Glass-bottom boat and snorkel", b:"Over the coral garden, then into the water with mask and fins.", p:"bluebay", a:"b113f8c5-944e-4edd-a3c6-b4c088488180"},
   {t:"11:00", h:"Optional: Île aux Camisard", b:"A small boat out to a deserted islet for a second snorkel and a drink.", p:"camisard", a:"c6e34d50-2922-4a26-83c6-58291338c9be"},
   {t:"13:00", h:"Lunch on Pointe d'Esny", b:"Walk the sand from Blue Bay to Pointe d'Esny, the prettiest beach walk in the south-east.", p:"pointedesny"}
  ]},

{ s:"turtle-morning", suit:"water", r:3, e:"🐢", title:"Turtle O'Clock",
  hook:"Snorkel with green turtles off the north coast before the beach clubs open.",
  intro:"Turtles graze the seagrass off the north-west coast in the mornings. This tour finds them, then drifts you over the reef. You're back on a sunbed in Pereybère by lunchtime.",
  kind:"half", coast:"north", base:"north", dur:"3 h", start:"08:30", int:2, bud:2, best:["couples","families","friends"],
  tags:["turtles","snorkelling","wildlife"], months:ALL, ahead:true,
  season:"Turtles are around all year. Mornings are calmer and clearer.",
  secret:"Never touch or chase. Float still and they come up to breathe right next to you.",
  rain:"Odysseo Oceanarium in Port Louis has its own turtles, and it's indoors.",
  pairs:["sunday-beach-hop","gunners-quoin-run"],
  stops:[
   {t:"08:30", h:"Sea Turtle & Coral Reef tour", b:"Small boat out of Grand Baie to the turtle grounds and the reef.", p:"grandbaie", a:"7d9424ab-7793-459d-92f2-b781521ff1a7"},
   {t:"12:00", h:"Pereybère public beach", b:"The north's best swimming beach: small, sheltered and lined with food vans.", p:"pereybere"},
   {t:"16:00", h:"Cap Malheureux at golden hour", b:"The red-roofed church faces Coin de Mire, which is the postcard.", p:"capmal"}
  ]},

{ s:"amber-mangroves", suit:"water", r:4, e:"🛶", title:"Paddle to Amber Island",
  hook:"Kayak through mangrove channels to an uninhabited island, with lunch at the end.",
  intro:"Île d'Ambre is a wild, wooded island off the north-east coast, named after the ambergris that once washed up there. You paddle through mangroves where the water goes glassy and the only sound is your blade.",
  kind:"half", coast:"north", base:"north", dur:"5 h", start:"09:00", int:3, bud:2, best:["couples","friends","active"],
  tags:["kayak","mangroves","hidden gem"], months:ALL, ahead:true,
  season:"Year round. If paddling isn't your thing, the same tour runs by small boat.",
  secret:"Dry bag for your phone: the mangrove light at 10am is the best photo you'll take this trip.",
  rain:"Château de Labourdonnais and its rum tasting are 15 minutes inland.",
  pairs:["sugar-rum-lilies","microlight-north"],
  stops:[
   {t:"09:00", h:"Amber Island by kayak or small boat", b:"Guided paddle through the mangroves to the island, with lunch included.", p:"ileambre", a:"cbc64a5d-f9d2-4696-b2fb-c78631bd56ac"},
   {t:"14:30", h:"Grand Gaube", b:"A sleepy fishing village with an end-of-the-road feel. Grab an ice cream by the boats.", p:"grandgaube"}
  ]},

{ s:"walk-on-the-seabed", suit:"water", r:5, e:"🪂", title:"Up, Down, Belle Mare",
  hook:"Walk on the seabed in the morning, then fly 50 metres above it.",
  intro:"Belle Mare's long lagoon makes it the east coast's water playground. The undersea walk puts a helmet on you and lets you stroll among the fish. Parasailing shows you the reef from above. Then the afternoon is yours on one of the longest beaches on the island.",
  kind:"half", coast:"east", base:"east", dur:"4 h", start:"09:30", int:2, bud:2, best:["families","friends","couples"],
  tags:["undersea walk","parasailing","watersports"], months:[9,10,11,12,1,2,3,4,5], ahead:true,
  season:"Best September to May. Winter winds make the east choppy, which can cancel parasailing.",
  secret:"Glasses wearers: the undersea-walk helmet fits over them, so wear yours.",
  rain:"Flacq market (Wednesdays and Sundays) is ten minutes inland.",
  pairs:["slow-east","flacq-and-the-temples"],
  stops:[
   {t:"09:30", h:"Undersea walk and parasailing", b:"Both in one booking, from the Belle Mare beach.", p:"bellemare", a:"ef75c022-955e-4fb0-8d7f-d6fda5ee8872"},
   {t:"12:30", h:"Beach afternoon at Belle Mare", b:"Public beach with casuarina shade and food vans at the car park end.", p:"bellemare"},
   {t:"Optional", h:"A horse ride on the sand", b:"Belle Mare's beach ride is a gentle hour at the water's edge.", p:"bellemare", a:"35577dbb-ff05-4bfb-b186-9bd7a1686623"}
  ]},

{ s:"kite-school", suit:"water", r:6, e:"🪁", title:"Kite School at the Mountain",
  hook:"Your first kitesurf lesson, in one of the world's great kite lagoons, under Le Morne.",
  intro:"Le Morne's lagoon is wide, waist-deep and swept by steady trade winds. Pros come from around the world to ride the reef break called One Eye. You'll stay on the flat, friendly side with an instructor, and you'll probably stand up.",
  kind:"half", coast:"south-west", base:"south-west", dur:"3 h + beach", start:"10:00", int:4, bud:2, best:["active","friends","solo"],
  tags:["kitesurf","lesson","adrenaline"], months:[5,6,7,8,9,10,11], ahead:true,
  season:"Windiest May to November. Summer has lighter wind days, which suits a first lesson.",
  secret:"Book two shorter sessions on consecutive days rather than one long one. Day two is when it clicks.",
  rain:"Kite lessons still run in drizzle. In a proper storm, go up to Chamarel instead.",
  pairs:["freedom-mountain","sunrise-on-le-morne"],
  stops:[
   {t:"10:00", h:"Semi-private kitesurf lesson", b:"Gear, safety and water start with KiteLagoon Vibes.", p:"kitelagoon", a:"7a8c7272-3cbf-4d21-bd0a-4cf13e6b1e34"},
   {t:"Or", h:"Lessons, rental and downwinders", b:"Paradise KiteSurfing runs supervision and the famous downwinder for riders who already know how. Message us to book.", p:"kitelagoon", a:"0a7ec8b5-ffe5-46b4-b0fe-f99e10a3b808"},
   {t:"14:00", h:"Le Morne public beach", b:"Watch the pros from the sand and rest your arms.", p:"lemornebeach"}
  ]},

{ s:"river-at-dawn", suit:"water", r:7, e:"🌅", title:"The River at Dawn",
  hook:"Kayak up the Tamarin river as mist lifts off the water, then breakfast by the bay.",
  intro:"Before the surfers wake up, the Tamarin river is glass. Herons stand in the shallows and the mountains turn pink. It's a gentle paddle, and you're back for a long breakfast before most people have had coffee.",
  kind:"sunrise", coast:"west", base:"west", dur:"2½ h", start:"06:00", int:2, bud:1, best:["couples","solo","families"],
  tags:["kayak","sunrise","slow"], months:ALL, ahead:true,
  season:"Year round. Winter sunrises (around 06:45) are friendlier than summer ones (around 05:30).",
  secret:"Swap sunrise for the sunset paddle if you're not a morning person. Same river, with orange light instead.",
  rain:"Light rain on the river is magical. In heavy rain, stay in bed.",
  pairs:["dolphin-crystal-rock","west-sunset-crawl"],
  stops:[
   {t:"06:00", h:"Sunrise kayak on the Tamarin river", b:"Guided by Yanature, who know the birds by name. Message us to book.", p:"tamarinriver", a:"bc9042ad-707a-4db8-b426-d0bc4aa1050a"},
   {t:"Or", h:"Guided kayak tour, any time of day", b:"The same river, bookable online.", p:"tamarinriver", a:"575e802b-d92c-4586-a476-d16503b1f38b"},
   {t:"08:30", h:"Breakfast in Tamarin, then the salt pans", b:"The salt pans glow at the edge of the village. Walk them after breakfast.", p:"saltpans"}
  ]},

{ s:"twenty-thousand-leagues", suit:"water", r:8, e:"🚢", title:"Twenty Thousand Leagues, Lite",
  hook:"A real submarine down to 35 metres to circle a sunken ship. You stay perfectly dry.",
  intro:"Blue Safari's submarine takes you past coral, rays and the wreck of the Star Hope. It's air-conditioned and pressurised, and the windows are bigger than you'd expect. Kids lose their minds. So do adults.",
  kind:"half", coast:"north", base:"north", dur:"2 h + beach", start:"09:00", int:1, bud:3, best:["families","non-swimmers","first-timers"],
  tags:["submarine","wreck","family"], months:ALL, ahead:true,
  season:"Year round. It's the boat card that survives bad weather best.",
  secret:"Ask for the front seats: the pilot's dome window is the widest view.",
  rain:"This is the rain card for water lovers.",
  pairs:["gunners-quoin-run","turtle-morning"],
  stops:[
   {t:"09:00", h:"Submarine dive to the Star Hope", b:"Two hours in the morning from Trou aux Biches. Message us and we reserve it with Blue Safari.", p:"trouauxbiches", a:"923dc134-bf0b-4aed-afa2-6d76b415c6af"},
   {t:"12:00", h:"Mont Choisy beach", b:"A long casuarina-shaded beach for a picnic and a swim.", p:"montchoisy"}
  ]},

{ s:"five-islands-waterfall", suit:"water", r:9, e:"🏝️", title:"Five Islands and a Waterfall",
  hook:"Snorkel a natural aquarium, sail to a river waterfall, end on Île aux Cerfs.",
  intro:"The south-east lagoon packs more into one day than anywhere else. There's Trou Moutou's fish-filled pool and the ruins on Île de la Passe. The Grand River South East waterfall drops straight into the sea. Then the famous sand of Île aux Cerfs.",
  kind:"full", coast:"east", base:"east", dur:"7 h", start:"09:15", int:2, bud:2, best:["first-timers","families","friends"],
  tags:["catamaran","waterfall","islands","snorkelling"], months:[9,10,11,12,1,2,3,4,5], ahead:true,
  season:"Smoothest September to May. In winter, take it on a calm-forecast day.",
  secret:"Skip the busy front of Île aux Cerfs. Walk 10 minutes left along the beach and it's empty.",
  rain:"Swap for the Mahébourg museums and lunch (Roots 6).",
  pairs:["mahebourg-monday","slow-east"],
  stops:[
   {t:"09:15", h:"Pointe des Régates jetty, Mahébourg", b:"Board the Blue Safari sharing catamaran. Message us to reserve.", p:"regates", a:"4deff3e9-8bc3-4d51-baaa-5edcc749fa02"},
   {t:"10:30", h:"Trou Moutou", b:"A natural aquarium in the lagoon, snorkelled with the crew.", p:"troumoutou"},
   {t:"13:30", h:"GRSE waterfall", b:"The river plunges over basalt straight into the sea, and you sail right up to it.", p:"grse"},
   {t:"14:00", h:"Île aux Cerfs free time", b:"Sand, swim and a cocktail until 15:00. Rather go private? Salty Vibes runs its own boat.", p:"cerfs", a:"43f37005-c958-4c64-9623-f1d88010ae54"}
  ]},

{ s:"sega-on-the-sand", suit:"water", r:10, e:"🥁", title:"Séga on the Sand",
  hook:"Dolphins at breakfast, a beach BBQ at lunch, then live séga drums in the afternoon.",
  intro:"This is the boat day with a soundtrack. Karlos Excursions find the dolphins off the west coast and beach you on an island for grilled fish. Then the ravanne drums come out and the crew teaches you the hip-rolling dance enslaved Mauritians once danced in secret.",
  kind:"full", coast:"west", base:"west", dur:"7 h", start:"08:00", int:2, bud:1, best:["friends","families","party"],
  tags:["dolphins","bbq","live music","sega"], months:ALL, ahead:true,
  season:"Year round. Dolphin sightings are best in the early morning.",
  secret:"Séga isn't a show: they will pull you up to dance. Let them.",
  rain:"Light showers pass in minutes on the west coast. If it's a storm, take the Odysseo rain card.",
  pairs:["west-sunset-crawl","river-at-dawn"],
  stops:[
   {t:"08:00", h:"Dolphins off the west coast", b:"Morning search for spinner and bottlenose dolphins.", p:"tamarinbay", a:"cb430225-dc2a-4b7b-9e8e-15150fee3a81"},
   {t:"12:30", h:"Island BBQ", b:"Lunch on the sand of Île aux Bénitiers.", p:"benitiers"},
   {t:"14:00", h:"Live séga", b:"Drums, dancing and rum punch until the boat heads home.", p:"benitiers"}
  ]},

{ s:"dolphin-crystal-rock", suit:"water", r:11, e:"🐬", title:"The Crystal Rock Classic",
  hook:"Spinner dolphins, a lagoon swim and that rock everyone photographs, in one sail.",
  intro:"The west coast's signature day: catamaran out of Black River at 9:15, spinner dolphins in Tamarin Bay, a swim at L'Harmonie, lunch at anchor, then Île aux Bénitiers or Crystal Rock depending on the sea. Kids from one year old welcome.",
  kind:"full", coast:"west", base:"west", dur:"6¼ h", start:"09:15", int:2, bud:2, best:["first-timers","families","couples"],
  tags:["catamaran","dolphins","crystal rock"], months:ALL, ahead:true,
  season:"Runs every day, all year. In rough seas the captain may change course.",
  secret:"Dolphins come close only if boats keep their distance. Pick an operator who doesn't race other boats to them, which is why we book Blue Safari.",
  rain:"Casela is 15 minutes away and works in drizzle.",
  pairs:["sega-on-the-sand","casela-safari"],
  stops:[
   {t:"09:15", h:"Le Morne Anglers Club jetty", b:"Board the Blue Safari sharing catamaran. Message us to reserve.", p:"lemorneanglers", a:"c80e40fd-0757-47f3-b23a-771d53b436fc"},
   {t:"09:30", h:"Spinner dolphins, Tamarin Bay", b:"Not guaranteed, but usually there.", p:"tamarinbay"},
   {t:"10:30", h:"Swim at L'Harmonie", b:"Crystal water off La Preneuse.", p:"lapreneuse"},
   {t:"13:30", h:"Île aux Bénitiers or Crystal Rock", b:"The sea decides. Prefer to book online? GetYourGuide runs the same route.", p:"crystalrock", a:"f1e46096-b560-4c6d-acc6-24e5b3b20e98"}
  ]},

{ s:"billionaire-day", suit:"water", r:12, e:"🥂", title:"Billionaire for a Day",
  hook:"Your own catamaran, your own crew, your own island.",
  intro:"For a proposal, an anniversary or a 'we finally did it' trip, charter the whole boat. The C'est La Vie catamaran or the Maga Kani motor yacht sails to Île aux Bénitiers with a chef on board. The day runs at exactly the pace you set.",
  kind:"full", coast:"west", base:"west", dur:"7 h", start:"09:00", int:1, bud:4, best:["couples","celebrations","groups"],
  tags:["private","luxury","yacht","romantic"], months:ALL, ahead:true,
  season:"Year round. Charter prices are per boat, so it's better value split across a group.",
  secret:"Ask the crew to anchor off Crystal Rock at 16:00, when the day boats have gone home.",
  rain:"Private charters can usually move dates. Ask us to hold two.",
  pairs:["anniversary-table","magazine-cover"],
  stops:[
   {t:"09:00", h:"C'est La Vie private catamaran", b:"Full day to Île aux Bénitiers with the Yacht Mauritius crew.", p:"blackriverjetty", a:"13d62560-532f-4c33-8597-1a63a3a6d059"},
   {t:"Or", h:"Maga Kani motor yacht", b:"Faster, glossier, and further on the same day.", p:"blackriverjetty", a:"4cfb5b2d-ed48-4cba-b4e9-8815dec0faef"},
   {t:"13:00", h:"Lunch at anchor off Bénitiers", b:"Lobster if you asked for it.", p:"benitiers"}
  ]},

{ s:"giants-of-the-deep", suit:"water", r:13, e:"🐋", title:"Giants of the Deep",
  hook:"Humpback whales sing off the west coast every winter. Go and listen.",
  intro:"Humpbacks travel up from Antarctica each winter to calve in Mauritian water. Sperm whale families live off the west coast all year. Head offshore with a marine crew, cut the engine and wait for the blow.",
  kind:"half", coast:"west", base:"west", dur:"4–5 h", start:"07:00", int:2, bud:3, best:["wildlife","couples","families"],
  tags:["whales","wildlife","bucket list"], months:[7,8,9,10], ahead:true,
  season:"Humpback season is July to October. Outside it, the combined dolphins-and-whales trip still finds sperm whales on good days.",
  secret:"Some boats carry a hydrophone. Ask to hear the humpback song.",
  rain:"Whales don't mind rain, but crews cancel in strong wind. Keep a back-up day.",
  pairs:["sega-on-the-sand","marlin-morning"],
  stops:[
   {t:"07:00", h:"Whale watching expedition", b:"With Vitamin Sea from the west coast.", p:"blackriverjetty", a:"48ac1def-8cae-493c-99a2-b5dd3a6a423c"},
   {t:"Or", h:"Dolphins and whales, all year", b:"Pelagic Paradise's combined trip off the west coast.", p:"blackriverjetty", a:"fad42bbf-d613-49d9-9704-11133b68973f"},
   {t:"13:00", h:"Lunch and a nap in Tamarin", b:"You were up at six. You've earned it.", p:"tamarinbay"}
  ]},

/* ───────────────────────── WILD ⛰ ───────────────────────── */
{ s:"underwater-waterfall", suit:"wild", r:1, e:"🛩️", title:"The Waterfall Under the Sea",
  hook:"Mauritius's greatest optical illusion only works from the air.",
  intro:"Off Le Morne, sand pours over a drop in the seabed, and from above it looks exactly like a waterfall plunging into the deep. You see it from a seaplane out of Grand Gaube or a helicopter out of Bel Ombre. It's the photo your friends won't believe.",
  kind:"half", coast:"south-west", base:"any", dur:"1–3 h", start:"Flexible", int:1, bud:4, best:["couples","bucket list","celebrations"],
  tags:["seaplane","helicopter","bucket list","photo"], months:[4,5,6,7,8,9,10,11], ahead:true,
  season:"Clearest skies April to November. Morning flights have the calmest air.",
  secret:"Wear dark clothes so you don't reflect in the window, and lean your lens against the glass.",
  rain:"Flights don't go in low cloud. Book early in your trip so there's room to reschedule.",
  pairs:["sunrise-on-le-morne","seven-colours"],
  stops:[
   {t:"Seaplane", h:"Seaplane flight from Grand Gaube", b:"Take off from the lagoon, then a lap of the island.", p:"grandgaube", a:"8f493d40-4def-484c-896e-c1e41f0287ca"},
   {t:"Or", h:"Shared helicopter from Bel Ombre", b:"The shortest hop to the waterfall itself.", p:"cbeach", a:"bb9ff5ae-8425-40bd-9bb6-37f810f1c0f8"},
   {t:"Over", h:"The underwater waterfall", b:"Off the south-west tip, below Le Morne.", p:"waterfallview"}
  ]},

{ s:"microlight-north", suit:"wild", r:2, e:"🪽", title:"Open-Air Over the Cane",
  hook:"A microlight flight: you, a pilot and nothing between you and the lagoon.",
  intro:"It's the closest thing to being a bird. You take off from a grass strip at Mon Loisir in an open-cockpit microlight, bank over the cane fields and out past Coin de Mire. Short, loud and unforgettable.",
  kind:"half", coast:"north", base:"north", dur:"2 h", start:"08:00", int:3, bud:3, best:["solo","couples","adrenaline"],
  tags:["microlight","flight","adrenaline"], months:[4,5,6,7,8,9,10,11], ahead:true,
  season:"Best in the drier months. Flights are weather-dependent and start early.",
  secret:"Go first thing, when the air is stillest and the lagoon is most turquoise.",
  rain:"Grounded in rain. Swap for L'Aventure du Sucre (Roots 3), 20 minutes away.",
  pairs:["amber-mangroves","sugar-rum-lilies"],
  stops:[
   {t:"08:00", h:"Microlight from Mon Loisir", b:"With Island Wings.", p:"monloisir", a:"b61b577e-2588-4053-bb45-cbe13905b2c2"},
   {t:"11:00", h:"Château de Labourdonnais", b:"A colonial mansion, an orchard and a rum tasting to calm the nerves.", p:"mapou"}
  ]},

{ s:"valley-of-zips", suit:"wild", r:3, e:"🧗", title:"The Valley of Zips",
  hook:"A 1.5 km zipline, a 350 m Nepalese bridge and a waterfall, in one park.",
  intro:"Valle Adventure Park sits in a green valley in the south with its own coloured earths and waterfalls. Clip into one of the longest ziplines in the Indian Ocean. Then wobble over a 350-metre rope bridge, then take a quad through the mud.",
  kind:"full", coast:"south", base:"south", dur:"5–6 h", start:"09:30", int:4, bud:2, best:["families","friends","adrenaline"],
  tags:["zipline","bridge","quad","waterfall"], months:ALL, ahead:false,
  season:"Year round. After heavy rain the waterfalls are spectacular but the quad tracks are muddy, so bring a change of clothes.",
  secret:"Ride the Signature zipline first, while your adrenaline is fresh. The waterfall line is the encore.",
  rain:"Ziplines pause in thunderstorms. Grand Bassin is 20 minutes away.",
  pairs:["sacred-lake","tea-route"],
  stops:[
   {t:"09:30", h:"Park entry", b:"The ticket covers the park, the waterfall and the walking trails.", p:"lvdc", a:"9c9689ea-b827-43e3-aadc-78a305fc212e"},
   {t:"10:00", h:"Signature 1.5 km zipline", b:"The big one.", p:"lvdc", a:"a4caa00f-569e-439e-b434-7db4a94641ca"},
   {t:"11:30", h:"Nepalese bridge, 350 m", b:"Don't look down. Actually, do.", p:"lvdc", a:"a303a7c4-bd1e-47e6-af3c-c06920277b61"},
   {t:"14:00", h:"Waterfall zipline or the double quad", b:"Pick your finale.", p:"lvdc", a:"2eb8a46d-62c8-4f73-aceb-00f3f4fd8f3e"}
  ]},

{ s:"wild-south-quads", suit:"wild", r:4, e:"🏍️", title:"Mud, Cane and Cliffs",
  hook:"Quad bikes through sugar cane to the wildest coast on the island.",
  intro:"The south has no reef, so the ocean hits the cliffs at full force. Bigfoot's quad routes start in the cane fields of Rivière des Anguilles and end at the edge of the land. Finish at Gris Gris, where the sea is loud enough to feel in your chest.",
  kind:"half", coast:"south", base:"south", dur:"4–6 h", start:"09:00", int:4, bud:2, best:["friends","couples","adrenaline"],
  tags:["quad","cliffs","adrenaline"], months:ALL, ahead:true,
  season:"Year round. In winter the cane is tall and the waves are bigger.",
  secret:"Pick the 22 km Sweet Scenic ride: it's the best balance of speed and views.",
  rain:"Quads run in rain. You will get muddy, and that's part of it.",
  pairs:["south-coast-road-trip","crocs-and-falls"],
  stops:[
   {t:"09:00", h:"Wild Southern quad, 18 km", b:"A short and punchy ride with Bigfoot Adventure.", p:"riviereanguilles", a:"35f495f0-c31a-4711-a85f-0feef2ed4f4c"},
   {t:"Or", h:"Sweet Scenic, 22 km, or Discovery, 35 km", b:"Longer routes, including a lunch stop.", p:"riviereanguilles", a:"6dba96a5-89ee-465f-95eb-fd9100af8002"},
   {t:"14:00", h:"Gris Gris cliffs", b:"Walk to the edge (behind the barrier) and watch the waves explode. Don't swim here.", p:"grisgris"}
  ]},

{ s:"sunrise-on-le-morne", suit:"wild", r:5, e:"⛰️", title:"Sunrise on the Mountain",
  hook:"Climb Le Morne Brabant in the dark and watch the sun light the lagoon from the top.",
  intro:"Le Morne is a UNESCO World Heritage mountain and the island's most famous hike. The last section is a real scramble, so go with a guide. At the top you look down on the lagoon, the kite lagoon and the 'underwater waterfall' reef. You're having breakfast by 10.",
  kind:"sunrise", coast:"south-west", base:"south-west", dur:"4 h", start:"05:00", int:5, bud:1, best:["active","couples","solo"],
  tags:["hike","sunrise","unesco","views"], months:[4,5,6,7,8,9,10,11], ahead:true,
  season:"Best April to November. In summer it's very hot by 9am, so the sunrise start isn't optional.",
  secret:"Bring gloves with grip for the final rock section, and a light jacket for the windy summit.",
  rain:"Wet rock is dangerous. Guides will cancel and rebook.",
  pairs:["freedom-mountain","hooves-on-the-sand"],
  stops:[
   {t:"05:00", h:"Guided sunrise climb", b:"With Yanature's local guides. Message us to book.", p:"lemornetrail", a:"79f666e1-2405-4433-91a0-82d536636f2a"},
   {t:"09:30", h:"Swim at Le Morne public beach", b:"The best post-hike swim on the island.", p:"lemornebeach"},
   {t:"Afternoon", h:"Nap. You earned it.", b:"Or rest your legs at C Beach Club with a day pass.", p:"cbeach", a:"6663ce6b-4d9c-48fb-8e4e-5d6f497a5bb0"}
  ]},

{ s:"seven-cascades", suit:"wild", r:6, e:"💦", title:"Seven Cascades",
  hook:"Hike or abseil down a staircase of seven waterfalls in the middle of the island.",
  intro:"Tamarind Falls tumble through a gorge in seven tiers, with a swimming hole at almost every level. Hike to the viewpoints, or rope up and canyon straight down the falls with a guide. It's the most underrated day on the island.",
  kind:"full", coast:"central", base:"west", dur:"Half or full day", start:"08:00", int:4, bud:2, best:["active","friends","adrenaline"],
  tags:["hike","canyoning","waterfalls","swimming"], months:[4,5,6,7,8,9,10,11], ahead:true,
  season:"Best in the drier months. After heavy rain the falls are closed to canyoning for safety.",
  secret:"Wear shoes you don't mind ruining. The swims are cold and glorious.",
  rain:"Off the table in heavy rain. Swap for the Trou aux Cerfs crater and Eureka (Roots 10).",
  pairs:["highlands-and-a-volcano","river-at-dawn"],
  stops:[
   {t:"08:00", h:"7 Cascades hike, half or full day", b:"Guided by Yanature. Message us to book.", p:"tamarindfalls", a:"37c9f563-2f29-49c0-a8bf-ea1cfea358b5"},
   {t:"Or", h:"Canyoning down the falls", b:"Abseils, jumps and natural slides.", p:"tamarindfalls", a:"29cc66da-91cf-4ec7-b5a6-ef7d52715245"}
  ]},

{ s:"birds-of-the-gorges", suit:"wild", r:7, e:"🦜", title:"Birds the Dodo Left Behind",
  hook:"Find the pink pigeon, the echo parakeet and the Mauritius kestrel in the native forest.",
  intro:"The dodo is gone, but Mauritius pulled three other birds back from the edge, including the world's once-rarest falcon. A specialist guide walks you through the native forest of Black River Gorges to find them, and explains how.",
  kind:"half", coast:"south-west", base:"south-west", dur:"4 h", start:"07:00", int:2, bud:2, best:["wildlife","families","solo"],
  tags:["birds","forest","conservation","hidden gem"], months:ALL, ahead:true,
  season:"Year round. The kestrels are most active in the morning.",
  secret:"Bring binoculars and keep quiet near the fruiting trees. The parakeets give themselves away by their call.",
  rain:"Light rain brings birds out. In a downpour, go to the Natural History Museum's dodo instead.",
  pairs:["sacred-lake","seven-colours"],
  stops:[
   {t:"07:00", h:"Endemic bird-watching walk", b:"With Yanature. Message us to book.", p:"petrin", a:"87259d14-366e-485b-8a51-de37c66f6ab2"},
   {t:"11:30", h:"Black River Gorges viewpoint", b:"The big valley view, with the waterfalls across the gorge.", p:"brgview"},
   {t:"Or", h:"Gorges forest hike", b:"Keep walking down into the valley with a guide.", p:"brgview", a:"4a3294f6-adda-4a25-9db7-9fe0ccdd05ff"}
  ]},

{ s:"head-that-wont-fall", suit:"wild", r:8, e:"🗿", title:"The Head That Won't Fall",
  hook:"Climb Pieter Both, the mountain with a boulder balanced on its summit.",
  intro:"Pieter Both is 820 metres tall and topped by a rock 'head' that looks ready to roll off. Legend says the day it falls, the island goes with it. Only guided groups go up the final section, and the view stretches from Port Louis to the east coast.",
  kind:"full", coast:"central", base:"any", dur:"6 h", start:"06:30", int:5, bud:2, best:["active","bucket list","solo"],
  tags:["climb","summit","legend","adrenaline"], months:[5,6,7,8,9,10], ahead:true,
  season:"Only in dry, calm conditions, best May to October. Guides make the call on the day.",
  secret:"Ask your guide to tell the legend of the milkmaid. Every local knows it.",
  rain:"Cancelled in the wet. Swap for Le Pouce or the museums of Port Louis below.",
  pairs:["capital-street-food","dodo-museum-day"],
  stops:[
   {t:"06:30", h:"Pieter Both: guided climb", b:"An exclusive climb with Yanature. Message us to book.", p:"pieterboth", a:"36a48e9f-b622-4216-99e7-0e2e7ff09482"},
   {t:"14:00", h:"Late lunch in Port Louis", b:"Dholl puri from the market stalls.", p:"portlouismarket"}
  ]},

{ s:"buggy-and-beach-club", suit:"wild", r:9, e:"🚙", title:"Dust Then Daiquiri",
  hook:"A buggy through a deer-filled nature reserve in the morning, then a beach club day pass.",
  intro:"The Bel Ombre reserve is old plantation land gone wild, with deer, monkeys and hidden waterfalls. Drive it in a buggy, wash the dust off at C Beach Club with a pool and beach day pass, and finish with the sunset over Bel Ombre's lagoon.",
  kind:"full", coast:"south", base:"south", dur:"7 h", start:"09:00", int:3, bud:3, best:["couples","friends","families"],
  tags:["buggy","nature reserve","beach club"], months:ALL, ahead:true,
  season:"Year round.",
  secret:"Take the dirtiest buggy seat you can get, then the cleanest sunbed at C. That's the deal.",
  rain:"The buggy runs in drizzle. Beach club afternoons move inside to the restaurant.",
  pairs:["south-coast-road-trip","valley-of-zips"],
  stops:[
   {t:"09:00", h:"Bel Ombre Nature Reserve buggy tour", b:"Self-drive buggies with a guide.", p:"frederica", a:"13492246-11c8-45e4-a8f3-6ced8c6e71fd"},
   {t:"13:00", h:"C Beach Club day pass", b:"Pool, beach, lunch and sunset.", p:"cbeach", a:"6663ce6b-4d9c-48fb-8e4e-5d6f497a5bb0"}
  ]},

{ s:"e-bike-wild-south", suit:"wild", r:10, e:"🚲", title:"Cliffs by E-Bike",
  hook:"Pedal-assisted through sugar estates to clifftops no tour bus can reach.",
  intro:"The wild south's back roads were made for e-bikes. You get the hills without the suffering. Yanature's route links cane tracks, villages and cliff paths, with a guided cliff-and-forest walk for those who want more.",
  kind:"half", coast:"south", base:"south", dur:"4 h", start:"08:30", int:3, bud:2, best:["active","couples","families"],
  tags:["e-bike","cliffs","villages"], months:ALL, ahead:true,
  season:"Year round. Winter mornings are perfect cycling weather.",
  secret:"Stop at a village tabagie for a cold drink and a gâteau piment. It's the best fuel there is.",
  rain:"Cycling in warm rain is fun until it isn't. Rebook for the next morning.",
  pairs:["wild-south-quads","tea-route"],
  stops:[
   {t:"08:30", h:"Wild South e-bike adventure", b:"Message us to book with Yanature.", p:"stfelix", a:"1bbcf062-f9a3-46a4-a0e9-1e2235d6a54d"},
   {t:"Or", h:"Cliff and forest hike", b:"The same coast on foot.", p:"grisgris", a:"97031a79-30eb-48b5-8c80-13b090014f98"},
   {t:"13:00", h:"Lunch at St Félix", b:"A quiet beach with the reef starting again.", p:"stfelix"}
  ]},

{ s:"vespa-dolce-vita", suit:"wild", r:11, e:"🛵", title:"La Dolce Vita, Mauritian Style",
  hook:"A vintage Vespa convoy through the south, with secret stops included.",
  intro:"Pastel scooters, open roads and a guide who knows the places you'd never find alone: a hidden waterfall, a tea stop, a fisherman's beach. It's slow, very photogenic and gloriously unserious.",
  kind:"half", coast:"south", base:"south", dur:"4 h", start:"09:00", int:2, bud:2, best:["couples","friends","photo"],
  tags:["vespa","vintage","photo","hidden gem"], months:ALL, ahead:true,
  season:"Year round.",
  secret:"Moris Diaries users get 10% off with Mauvintage directly. Message us and we'll set it up.",
  rain:"Light rain is OK under a poncho. Heavy rain means rescheduling.",
  pairs:["tea-route","south-coast-road-trip"],
  stops:[
   {t:"09:00", h:"Vintage Vespa experience", b:"Book online.", p:"riviereanguilles", a:"6979d7a7-2fdd-4fad-99dd-beb68ec13b94"},
   {t:"Or", h:"Mauvintage immersive Vespa tour", b:"Our partner: 10% off for app users.", p:"riviereanguilles", a:"1357a4ca-4e6b-4b41-a0d1-0fd3e74da5d1"}
  ]},

{ s:"hooves-on-the-sand", suit:"wild", r:12, e:"🐎", title:"Swim With Your Horse",
  hook:"Ride along Le Morne beach, then into the lagoon, until your horse is swimming.",
  intro:"Haras du Morne's horses know the beach better than you know your street. The ride follows the sand under the mountain. On the swim session, you go into the lagoon bareback until the horse lifts off the bottom and swims. It's one of the most surreal feelings on the island.",
  kind:"half", coast:"south-west", base:"south-west", dur:"2–3 h", start:"08:00", int:3, bud:2, best:["couples","bucket list","families"],
  tags:["horse riding","swim","beach"], months:ALL, ahead:true,
  season:"Year round, in the morning.",
  secret:"Book the earliest slot. The light on Le Morne at 8am is the photo.",
  rain:"Rides go ahead in light rain.",
  pairs:["sunrise-on-le-morne","kite-school"],
  stops:[
   {t:"08:00", h:"Horse riding at Le Morne", b:"Beach ride with Haras du Morne.", p:"harasdumorne", a:"185b4c2c-8914-41d5-ac54-4d50c354a9a1"},
   {t:"Or", h:"Horse swimming", b:"The ride, plus the swim.", p:"lemornebeach", a:"43598cef-6183-432d-9d5b-77a075e8074d"},
   {t:"11:00", h:"Brunch at Macondé", b:"Then the famous coast-road bend and its viewpoint.", p:"macond"}
  ]},

{ s:"marlin-morning", suit:"wild", r:13, e:"🎣", title:"Marlin Morning",
  hook:"Black River is one of the world's big-game fishing ports. Go and fight a marlin.",
  intro:"Black River sits close to the drop-off, where the deep water arrives just beyond the reef, and blue marlin, tuna and wahoo hunt there. Head out at dawn on a sportfishing boat, strap into the fighting chair and wait for the reel to scream.",
  kind:"half", coast:"west", base:"west", dur:"5–6 h", start:"06:30", int:3, bud:4, best:["friends","groups","bucket list"],
  tags:["fishing","big game","adrenaline"], months:[10,11,12,1,2,3,4], ahead:true,
  season:"Marlin season peaks October to April. Tuna and wahoo run year round.",
  secret:"Most good crews tag and release billfish. Ask for it.",
  rain:"Fishing goes ahead in rain, and is cancelled only in high wind.",
  pairs:["giants-of-the-deep","west-sunset-crawl"],
  stops:[
   {t:"06:30", h:"Private big game fishing", b:"With Fish Whisperer from Black River.", p:"blackriverjetty", a:"657b2cd8-3e8c-4192-9a78-8bf7754337a7"},
   {t:"Or", h:"Pelagic Paradise or Salty Vibes", b:"Pelagic Paradise from Black River, or Salty Vibes from the south-east.", p:"blackriverjetty", a:"2dc51d11-8ecd-406c-bfc2-a971a9dbf602"},
   {t:"13:00", h:"Cook your catch", b:"Ask a restaurant in Black River to grill it. Many will.", p:"blackriverjetty"}
  ]}
];
