// THE ISLAND DECK — suits 3 and 4, plus the two jokers.
const ALL = [1,2,3,4,5,6,7,8,9,10,11,12];
module.exports = [

/* ───────────────────────── ROOTS 🌺 (culture, food, history) ───────────────────────── */
{ s:"capital-street-food", suit:"roots", r:1, e:"🥙", title:"Eat Port Louis",
  hook:"Dholl puri, gâteau piment and alouda: the capital, one street snack at a time.",
  intro:"Port Louis is loud, hot and the best-fed square mile in the Indian Ocean. A local guide walks you through the Central Market and Chinatown, past colonial facades and the Jummah Mosque, feeding you every few hundred metres. You'll understand the island better by lunch.",
  kind:"half", coast:"capital", base:"any", dur:"4 h", start:"09:30", int:2, bud:1, best:["first-timers","foodies","solo","couples"],
  tags:["street food","walking tour","culture","markets"], months:ALL, ahead:true,
  season:"Year round. Weekday mornings are the market at full volume. Sunday afternoons the city sleeps.",
  secret:"Order alouda 'avec glace', with crushed ice. The basil seeds are supposed to be there.",
  rain:"The market is covered. The rest of the walk becomes a dash between arcades.",
  pairs:["dodo-museum-day","sugar-rum-lilies"],
  stops:[
   {t:"09:30", h:"Heritage and street food walk", b:"Andeor Originals' tasting walk through the old city.", p:"portlouismarket", a:"f68587cb-e8cf-4195-8f3e-ab4d5b4cfb88"},
   {t:"Or", h:"Book it on GetYourGuide", b:"The same idea, bookable with code MAURITIUSEDITS5 for 5% off in the app.", p:"portlouismarket", a:"eb199f07-3247-4047-8526-b032a26fb26c"},
   {t:"11:00", h:"Chinatown and the Jummah Mosque", b:"Royal Street's facades, herbalists and a mosque from 1850.", p:"chinatown"},
   {t:"13:00", h:"Caudan Waterfront", b:"Walk off lunch by the harbour, under the umbrella street.", p:"caudan"}
  ]},

{ s:"dodo-museum-day", suit:"roots", r:2, e:"🦤", title:"Meet the Dodo",
  hook:"The island's most famous resident, the world's most valuable stamps and a UNESCO quay, all walkable.",
  intro:"Start with the dodo skeleton at the Natural History Museum. Then the Blue Penny Museum, home of the 1847 'Post Office' stamps that collectors fight wars over. Then Aapravasi Ghat, the quay where half a million indentured labourers first set foot on the island. A big day for small feet.",
  kind:"half", coast:"capital", base:"any", dur:"4–5 h", start:"10:00", int:1, bud:1, best:["families","culture","rainy day"],
  tags:["museums","history","unesco","dodo"], months:ALL, ahead:false, verify:true,
  season:"Year round. Check opening days: most museums close on Sundays and public holidays.",
  secret:"At Aapravasi Ghat, find the original stone steps. Many Mauritians' great-great-grandparents climbed them.",
  rain:"This is a rain card.",
  pairs:["capital-street-food","grey-day"],
  stops:[
   {t:"10:00", h:"Natural History Museum", b:"The dodo, reconstructed, and the story of how it vanished.", p:"nhm"},
   {t:"11:15", h:"Aapravasi Ghat", b:"The UNESCO immigration depot, with a free interpretation centre.", p:"aapravasi"},
   {t:"12:30", h:"Blue Penny Museum, Caudan", b:"Stamps, maps and the original Paul et Virginie statue.", p:"bluepenny"},
   {t:"15:00", h:"Odysseo Oceanarium", b:"The finale for kids: sharks, turtles and a tunnel.", p:"odysseo", a:"a3c7b40d-0774-42e3-82bb-408572e3e787"}
  ]},

{ s:"sugar-rum-lilies", suit:"roots", r:3, e:"🍬", title:"Sugar, Rum and Giant Lilies",
  hook:"An old sugar mill, a rum tasting and lily pads big enough to sit a child on.",
  intro:"Sugar built Mauritius. L'Aventure du Sucre tells the story inside a real mill, and ends with tastings of special sugars and rums. Cross the road to Pamplemousses, the oldest botanical garden in the southern hemisphere, for the giant Victoria water lilies. Finish at Labourdonnais for orchard juices and more rum.",
  kind:"full", coast:"north", base:"north", dur:"6 h", start:"09:30", int:1, bud:1, best:["first-timers","families","culture"],
  tags:["sugar","rum","garden","history"], months:ALL, ahead:false,
  season:"Year round. The lilies are at their most dramatic in summer (December to April).",
  secret:"At Pamplemousses, hire one of the licensed guides at the gate. The talipot palm that flowers once in 40 years makes more sense with a story.",
  rain:"L'Aventure du Sucre is fully indoors. Do it in the rain and the garden when it clears.",
  pairs:["amber-mangroves","microlight-north"],
  stops:[
   {t:"09:30", h:"L'Aventure du Sucre", b:"Museum in a former sugar factory, with a tasting. 5% off in the GetYourGuide app with MAURITIUSEDITS5.", p:"aventure", a:"7b20892e-d4e9-44d5-8d12-a02abdaae853"},
   {t:"12:30", h:"SSR Botanical Garden", b:"Giant lilies, giant tortoises and spice trees.", p:"pamplemousses"},
   {t:"15:00", h:"Château de Labourdonnais", b:"A colonial mansion, an orchard and a rum tasting.", p:"mapou"}
  ]},

{ s:"tea-route", suit:"roots", r:4, e:"🍵", title:"The Tea Route",
  hook:"A tea factory, a vanilla greenhouse and a rum house, through the cool green south.",
  intro:"Mauritius grows its own vanilla tea, and the south's misty plateau is where it happens. Taste at Bois Chéri, with its lake-view pavilion. Then drive down through the cane to Saint Aubin for vanilla, rum and a long Creole lunch on a colonial veranda.",
  kind:"full", coast:"south", base:"south", dur:"6 h", start:"10:00", int:1, bud:2, best:["couples","foodies","slow"],
  tags:["tea","vanilla","rum","colonial houses"], months:ALL, ahead:false, verify:true,
  season:"Year round. The plateau is noticeably cooler, so bring a layer.",
  secret:"Buy the vanilla tea at the factory. It never tastes the same from the airport shop.",
  rain:"It's all indoors or on verandas. A perfect rain card.",
  pairs:["sacred-lake","crocs-and-falls"],
  stops:[
   {t:"10:00", h:"Bois Chéri tea factory", b:"A factory tour, then tasting above the plantation lake.", p:"boischeri"},
   {t:"13:00", h:"Saint Aubin", b:"Vanilla greenhouse, rum distillery and Creole lunch.", p:"staubin"},
   {t:"16:00", h:"Rochester Falls", b:"A short detour to see the basalt columns.", p:"rochester"}
  ]},

{ s:"sacred-lake", suit:"roots", r:5, e:"🛕", title:"The Sacred Lake",
  hook:"A crater lake held sacred by half the island, a 33-metre Shiva, and the gorges beyond.",
  intro:"Hindu Mauritians believe Grand Bassin, or Ganga Talao, connects to the Ganges itself. Every year hundreds of thousands walk here for Maha Shivaratri. The temples on its shore are calm, and the giant Mangal Mahadev statue at the entrance is unforgettable. Continue to the Black River Gorges viewpoint and Alexandra Falls.",
  kind:"half", coast:"central", base:"any", dur:"4–5 h", start:"09:00", int:1, bud:1, best:["culture","families","first-timers"],
  tags:["temple","culture","viewpoints"], months:ALL, ahead:false,
  season:"Year round. Around Maha Shivaratri (February or March) it's a moving sight, but very busy.",
  secret:"Dress modestly and take shoes off before the temples. Hold on to food: the monkeys are bold.",
  rain:"The plateau is often in cloud. Go in the morning, when it's most likely to be clear.",
  pairs:["birds-of-the-gorges","valley-of-zips"],
  stops:[
   {t:"09:00", h:"Mangal Mahadev", b:"The 33-metre statue of Shiva at the entrance to the lake.", p:"mangalmahadev"},
   {t:"09:30", h:"Grand Bassin temples", b:"Walk the lakeshore temples.", p:"grandbassin"},
   {t:"11:00", h:"Black River Gorges viewpoint", b:"The biggest view on the island.", p:"brgview"},
   {t:"12:00", h:"Alexandra Falls", b:"A short walk to a falls viewpoint.", p:"alexandra"}
  ]},

{ s:"mahebourg-monday", suit:"roots", r:6, e:"🧺", title:"Mahébourg Monday",
  hook:"Monday is market day in the old fishing capital, followed by a home-cooked lunch.",
  intro:"Mahébourg's Monday market spills down to the waterfront with spices, fabric, chillies and gâteau piment fresh from the fryer. Walk it with a coconut, then sit down to a Creole lunch at Kwizine Mama's. Finish at the naval museum, where the French beat the British in 1810.",
  kind:"half", coast:"east", base:"south-east", dur:"5 h", start:"09:00", int:1, bud:1, best:["foodies","culture","couples"],
  tags:["market","creole lunch","history"], months:ALL, ahead:true,
  season:"Year round. The big market is Monday, and other days are quieter.",
  secret:"The waterfront promenade at Pointe des Régates is where locals walk at sunset. Join them.",
  rain:"The market is half covered, and lunch and the museum are indoors.",
  pairs:["glass-bottom-blue-bay","five-islands-waterfall"],
  stops:[
   {t:"09:00", h:"Mahébourg market", b:"Mondays are biggest.", p:"mahebourg"},
   {t:"12:30", h:"Traditional Mauritian lunch", b:"A home-cooked feast with Kwizine Mama.", p:"mahebourg", a:"bd09cfb3-1362-4b63-8c26-13a8a1dd6636"},
   {t:"14:30", h:"National History Museum, Mahébourg", b:"An old colonial house with the Battle of Grand Port story.", p:"navalmuseum"},
   {t:"17:00", h:"Pointe des Régates at sunset", b:"The waterfront, with the boats coming home.", p:"regates"}
  ]},

{ s:"cook-like-mama", suit:"roots", r:7, e:"🍛", title:"Cook Like a Mauritian Mama",
  hook:"Shop the market with a local cook, then learn to make curry, rougaille and farata.",
  intro:"You buy the ingredients yourself at the market, carry them back and cook in a family kitchen. Then you eat everything you made, which is the point. It's the souvenir that keeps paying back: you'll make that rougaille for years.",
  kind:"half", coast:"east", base:"south-east", dur:"4–5 h", start:"09:00", int:1, bud:2, best:["foodies","couples","families"],
  tags:["cooking class","market","food"], months:ALL, ahead:true,
  season:"Year round.",
  secret:"Ask for the masala recipe written down. Every family has a different one.",
  rain:"Indoors. The perfect rain card.",
  pairs:["glass-bottom-blue-bay","ebony-island"],
  stops:[
   {t:"09:00", h:"Cooking and market experience", b:"With Kwizine Mama in Mahébourg.", p:"mahebourg", a:"5675fcc4-b3a4-44c9-9436-c3beadfa1fea"},
   {t:"14:00", h:"Blue Bay swim", b:"Ten minutes down the road.", p:"bluebay"}
  ]},

{ s:"freedom-mountain", suit:"roots", r:8, e:"🕊️", title:"Freedom Mountain",
  hook:"The story behind Le Morne: escaped slaves, a cliff, and a World Heritage memorial.",
  intro:"In the 18th and 19th centuries, people who escaped slavery hid in the caves of Le Morne. That's why UNESCO lists it as a symbol of resistance. Walk the trail around its base with a local guide and stand at the Slave Route Monument. The beautiful beach reads differently afterwards.",
  kind:"half", coast:"south-west", base:"south-west", dur:"4 h", start:"08:30", int:3, bud:1, best:["culture","couples","solo"],
  tags:["history","unesco","hike","memorial"], months:ALL, ahead:true,
  season:"Year round. In summer, start early.",
  secret:"Pause at the monument quietly. It is a memorial, not a backdrop.",
  rain:"The lower trail is fine in drizzle.",
  pairs:["sunrise-on-le-morne","kite-school"],
  stops:[
   {t:"08:30", h:"Around Le Morne hike", b:"With a Yanature guide. Message us to book.", p:"lemornetrail", a:"00ca8593-499f-4fa9-adc9-602f11156d52"},
   {t:"11:30", h:"Slave Route Monument", b:"At the foot of the mountain.", p:"lemornememorial"},
   {t:"12:30", h:"Le Morne village", b:"Lunch in the village, not the hotels.", p:"lemornevillage"}
  ]},

{ s:"seven-colours", suit:"roots", r:9, e:"🌈", title:"Seven Colours of Chamarel",
  hook:"Rainbow dunes, a 100-metre waterfall, a rum tasting and the best view in the west.",
  intro:"Chamarel is the classic inland day for a reason. The Seven Coloured Earths are dunes of volcanic soil in reds, purples and ochres that never mix. The waterfall is next door. Then a distillery lunch at the Rhumerie, and Ebony Forest's Sublime Point, where the whole south-west coast lies below you.",
  kind:"full", coast:"south-west", base:"west", dur:"6–7 h", start:"09:00", int:2, bud:2, best:["first-timers","families","couples"],
  tags:["geopark","waterfall","rum","views"], months:ALL, ahead:false,
  season:"Year round. Morning light makes the earths' colours brightest.",
  secret:"The free viewpoint just past Le Chamarel restaurant has the same view as the paid terraces.",
  rain:"Earths are muted in rain, but the distillery and the Ebony Forest walk are still worth it.",
  pairs:["underwater-waterfall","west-sunset-crawl"],
  stops:[
   {t:"09:00", h:"Seven Coloured Earths", b:"The geopark, with giant tortoises too.", p:"chamarelearth"},
   {t:"10:00", h:"Chamarel Falls", b:"A 100-metre drop into a green bowl.", p:"chamarelfalls"},
   {t:"12:00", h:"Rhumerie de Chamarel", b:"Distillery tour, tasting and lunch on the terrace.", p:"rhumerie"},
   {t:"15:00", h:"Ebony Forest, Sublime Point", b:"A native forest restoration project with a jaw-dropping view.", p:"ebony"}
  ]},

{ s:"highlands-and-a-volcano", suit:"roots", r:10, e:"🌋", title:"Highlands and a Volcano",
  hook:"Walk the rim of a dormant crater, then wander a Creole mansion with 109 doors.",
  intro:"Most visitors never go up to the cool central plateau. They're missing Trou aux Cerfs, a dormant volcanic crater in the middle of Curepipe that you can walk round in 20 minutes. Down the hill in Moka is Eureka, an 1830s Creole house where lunch is served on the veranda and a river waterfall waits at the bottom of the garden.",
  kind:"half", coast:"central", base:"any", dur:"5 h", start:"09:30", int:1, bud:1, best:["culture","families","rainy day"],
  tags:["volcano","colonial house","hidden gem"], months:ALL, ahead:false, verify:true,
  season:"Year round. Curepipe is the coolest, rainiest town on the island, so bring a layer.",
  secret:"On a clear morning, the crater rim shows you both coasts at once.",
  rain:"Eureka is indoors. The crater is moody in mist, which is also nice.",
  pairs:["seven-cascades","head-that-wont-fall"],
  stops:[
   {t:"09:30", h:"Trou aux Cerfs crater", b:"Walk the rim road.", p:"troucerfs"},
   {t:"10:30", h:"Curepipe Botanic Garden", b:"Home to one of the rarest palms in the world.", p:"curepipegarden"},
   {t:"12:30", h:"Eureka House, Moka", b:"Lunch on the veranda, then the waterfall at the bottom of the garden.", p:"eureka"}
  ]},

{ s:"ebony-island", suit:"roots", r:11, e:"🐢", title:"The Island Time Forgot",
  hook:"A nature-reserve islet with giant tortoises and pink pigeons, and the Dutch who landed first.",
  intro:"Île aux Aigrettes is a tiny coral island that conservationists turned back into the Mauritius of 400 years ago. It has ebony forest, giant tortoises and endemic birds, seen only on a guided visit. On the mainland, the Frederik Hendrik Museum marks where the Dutch landed in 1598.",
  kind:"half", coast:"east", base:"south-east", dur:"4–5 h", start:"09:30", int:2, bud:1, best:["families","wildlife","culture"],
  tags:["nature reserve","tortoises","history"], months:ALL, ahead:true, verify:true,
  season:"Year round. Visits are guided and capped, so book ahead.",
  secret:"Wear closed shoes. The coral rock paths are sharp.",
  rain:"Guided visits run in light rain.",
  pairs:["glass-bottom-blue-bay","mahebourg-monday"],
  stops:[
   {t:"09:30", h:"Île aux Aigrettes guided visit", b:"Run by the Mauritian Wildlife Foundation from the coast opposite. Message us to book.", p:"aigrettes"},
   {t:"13:00", h:"Frederik Hendrik Museum", b:"Ruins of the first Dutch settlement, at Vieux Grand Port.", p:"vieuxgrandport"},
   {t:"Optional", h:"Lion Mountain", b:"A steep, rewarding hike behind Vieux Grand Port, for the very keen.", p:"lion"}
  ]},

{ s:"flacq-and-the-temples", suit:"roots", r:12, e:"🌶️", title:"The East Is Red (Chillies)",
  hook:"The island's biggest open-air market, then a white temple floating on the sea.",
  intro:"Centre de Flacq's market is where the east does its shopping: mountains of chillies, saris, hardware and roti. Afterwards, Sagar Shiv Mandir sits on a tiny islet joined to the shore by a causeway, white against the lagoon.",
  kind:"half", coast:"east", base:"east", dur:"4 h", start:"09:00", int:1, bud:1, best:["culture","foodies","photo"],
  tags:["market","temple","local life"], months:ALL, ahead:false, verify:true,
  season:"Market days are busiest on Wednesdays and Sundays.",
  secret:"Buy a bag of mangoes or lychees in season (December to January) and eat them on the temple causeway.",
  rain:"The market is part covered, and the temple is a short visit.",
  pairs:["walk-on-the-seabed","slow-east"],
  stops:[
   {t:"09:00", h:"Centre de Flacq market", b:"Go hungry.", p:"flacq"},
   {t:"11:30", h:"Sagar Shiv Mandir", b:"Shoes off, causeway walk, lagoon views.", p:"sagarshiv"},
   {t:"13:00", h:"Lunch, then Belle Mare beach", b:"A swim to end the morning.", p:"bellemare"}
  ]},

{ s:"day-at-the-races", suit:"roots", r:13, e:"🏇", title:"A Day at the Races",
  hook:"Saturday at Champ de Mars, one of the oldest racecourses in the southern hemisphere.",
  intro:"Since 1812 Port Louis has stopped on race Saturdays. Hats, bets, street food and a crowd that cheers the last furlong like a football final, all under the mountains. Climb up to the Citadel first for the view of the course.",
  kind:"half", coast:"capital", base:"any", dur:"5 h", start:"11:00", int:1, bud:1, best:["friends","culture","couples"],
  tags:["horse racing","local life","capital"], months:[4,5,6,7,8,9,10,11], ahead:false, verify:true,
  season:"The racing season runs roughly April to November, on Saturdays. Check the fixture list before you plan.",
  secret:"Skip the stands and watch the final bend from the grass with the families.",
  rain:"Racing goes ahead in light rain.",
  pairs:["capital-street-food","after-dark"],
  stops:[
   {t:"11:00", h:"Fort Adelaide, the Citadel", b:"The best view of Port Louis and the racecourse.", p:"citadel"},
   {t:"12:30", h:"Champ de Mars", b:"Race day. Bring cash and sunscreen.", p:"champdemars"}
  ]},

/* ───────────────────────── SLOW 🌅 (beaches, sunsets, food, families) ───────────────────────── */
{ s:"sunday-beach-hop", suit:"slow", r:1, e:"🏖️", title:"The Northern Beach Hop",
  hook:"Four beaches, two beach clubs and a sunset, without once looking at the time.",
  intro:"This is the north's coastline at walking pace. Swim at Pereybère, browse the Grand Baie bazaar, then settle into a beach club for the long afternoon. Finish at Trou aux Biches as the sun drops behind the boats. Weekends are when locals come out, and it's at its best.",
  kind:"full", coast:"north", base:"north", dur:"All day", start:"10:00", int:1, bud:2, best:["couples","friends","first-timers"],
  tags:["beaches","beach clubs","sunset"], months:ALL, ahead:false,
  season:"Year round. In winter the north is the most sheltered coast.",
  secret:"See our Sun to Late guide for the beach clubs and rooftops worth the sunset.",
  rain:"Grand Baie's bazaar and cafés make a fine wet afternoon.",
  pairs:["turtle-morning","gunners-quoin-run"],
  stops:[
   {t:"10:00", h:"Pereybère", b:"The morning swim.", p:"pereybere"},
   {t:"12:00", h:"Grand Baie bazaar and beach", b:"Pareos, spices and lunch.", p:"bazaar"},
   {t:"14:00", h:"A long beach-club afternoon", b:"Eden Beach, 2Beach Club or La Plage. Our picks are in Sun to Late.", p:"grandbaie", u:"#sun-to-late"},
   {t:"17:30", h:"Sunset at Trou aux Biches", b:"Paddle while it happens.", p:"trouauxbiches"}
  ]},

{ s:"slow-east", suit:"slow", r:2, e:"🌾", title:"The Slow East",
  hook:"Long white beaches, a forest picnic and the wild, windy north-east tip.",
  intro:"The east coast is the island's long exhale. Belle Mare's beach goes on for kilometres. Bras d'Eau is a coastal forest park with picnic tables and marked trails. Poste Lafayette is wind-blown and empty, with the lagoon turning silver in the afternoon.",
  kind:"full", coast:"east", base:"east", dur:"All day", start:"10:00", int:1, bud:1, best:["couples","families","slow"],
  tags:["beaches","picnic","forest"], months:[9,10,11,12,1,2,3,4,5], ahead:false,
  season:"Best September to May. Winter trade winds hit the east hardest.",
  secret:"Buy dholl puri in Centre de Flacq on the way and picnic at Bras d'Eau.",
  rain:"Flacq market and the Sagar Shiv Mandir temple (Roots 12).",
  pairs:["flacq-and-the-temples","five-islands-waterfall"],
  stops:[
   {t:"10:00", h:"Belle Mare public beach", b:"Swim before the wind picks up.", p:"bellemare"},
   {t:"13:00", h:"Bras d'Eau National Park", b:"Picnic, then a short forest trail.", p:"brasdeau"},
   {t:"16:00", h:"Poste Lafayette", b:"Wild, windy and almost empty.", p:"postelafayette"}
  ]},

{ s:"south-coast-road-trip", suit:"slow", r:3, e:"🚗", title:"The Edge of the Island Road Trip",
  hook:"The most beautiful drive in the country: mountain on one side, ocean on the other.",
  intro:"Start under Le Morne and drive east along the coast with nowhere to be. Stop at Macondé's bend, the island's most photographed corner. Swim at St Félix, stand over the cliffs at Gris Gris, and wander the old trees of Telfair Garden in Souillac.",
  kind:"full", coast:"south", base:"south-west", dur:"6 h", start:"10:00", int:1, bud:1, best:["couples","first-timers","photo"],
  tags:["road trip","viewpoints","cliffs"], months:ALL, ahead:false,
  season:"Year round. In winter the waves at Gris Gris are huge.",
  secret:"Drive it west to east in the morning, so the sun is behind you at Macondé.",
  rain:"Gris Gris in a storm is spectacular, viewed from behind the barrier.",
  pairs:["wild-south-quads","buggy-and-beach-club"],
  stops:[
   {t:"10:00", h:"La Prairie", b:"The quiet beach looking back at Le Morne.", p:"laprairie"},
   {t:"10:45", h:"Macondé viewpoint", b:"Climb the little lookout over the road's bend.", p:"macond"},
   {t:"12:30", h:"St Félix and Pomponette", b:"Swim and lunch.", p:"stfelix"},
   {t:"15:00", h:"Telfair Garden and Gris Gris", b:"Old banyans, then cliffs and crashing waves.", p:"grisgris"}
  ]},

{ s:"west-sunset-crawl", suit:"slow", r:4, e:"🔥", title:"Sunset Crawl and Bonfire",
  hook:"Three west-coast beaches, one sunset, then a beach bonfire with the locals.",
  intro:"The west gets the sunsets, so make a day of chasing one. Lunch in Flic en Flac, a swim at Tamarin, and drinks at The Bay as the sky goes orange. On Saturdays, Baz Lokal lights a bonfire on the beach and anyone can join. It's the best free night on the island.",
  kind:"evening", coast:"west", base:"west", dur:"Afternoon to late", start:"13:00", int:1, bud:1, best:["friends","couples","solo"],
  tags:["sunset","bonfire","local","free"], months:ALL, ahead:false, verify:true,
  season:"The bonfire is on Saturday nights. Sunsets are glorious all year.",
  secret:"Find Baz Lokal in Moris Perks in the Moris Diaries app for the location.",
  rain:"No bonfire in rain. Go for a long dinner in Flic en Flac instead.",
  pairs:["sega-on-the-sand","river-at-dawn"],
  stops:[
   {t:"13:00", h:"Flic en Flac beach", b:"Lunch from the food vans, then a swim.", p:"flicenflac"},
   {t:"15:30", h:"Tamarin Bay", b:"Watch the surfers.", p:"tamarinbay"},
   {t:"17:30", h:"Sunset at The Bay, La Preneuse", b:"Drinks, then dinner.", p:"thebay"},
   {t:"20:00", h:"Baz Lokal bonfire (Saturdays)", b:"Free to join. See Moris Perks in the app.", p:"lapreneuse"}
  ]},

{ s:"toes-in-brunch", suit:"slow", r:5, e:"🥐", title:"Brunch With Your Toes In",
  hook:"A private brunch table, set up for you, followed by an afternoon that asks nothing.",
  intro:"La Table Nomade brings the chef, the table and the linen to you. Wake up late, eat well, swim and repeat. It's made for a slow morning after a big boat day.",
  kind:"half", coast:"any", base:"any", dur:"3 h", start:"10:00", int:1, bud:3, best:["couples","celebrations","families"],
  tags:["private brunch","food","romantic"], months:ALL, ahead:true, verify:true,
  season:"Year round.",
  secret:"Tell the team about a birthday or anniversary when you book.",
  rain:"Brunch moves indoors.",
  pairs:["art-of-nothing","anniversary-table"],
  stops:[
   {t:"10:00", h:"Private brunch experience", b:"With La Table Nomade.", a:"ead35495-062d-454a-b653-f1a8488d220c"}
  ]},

{ s:"anniversary-table", suit:"slow", r:6, e:"💍", title:"The Anniversary Table",
  hook:"A private sunset boat for two, then a chef-cooked dinner set just for you.",
  intro:"When the day matters, take your own boat out for golden hour and come back to a private fine-dining table. Moris Diaries can arrange flowers, a cake or a note on the table. Just tell us.",
  kind:"evening", coast:"any", base:"any", dur:"5 h", start:"16:00", int:1, bud:4, best:["couples","celebrations","honeymoon"],
  tags:["romantic","private dinner","sunset boat"], months:ALL, ahead:true,
  season:"Year round. Sunset is around 18:45 in summer and 17:45 in winter.",
  secret:"Ask the boat to cut the engine at sunset. Silence on the water is the gift.",
  rain:"Dinner moves under cover, and boats rebook.",
  pairs:["billionaire-day","toes-in-brunch"],
  stops:[
   {t:"16:00", h:"Private sunset boat trip", b:"With One Drop Excursions.", a:"6f6fa1b7-2588-4053-ba2b-4f444c52ba58"},
   {t:"19:30", h:"Private fine dining", b:"La Table Nomade's chef cooks for the two of you.", a:"5d7b93ca-569b-4403-94c6-2b9934f541cb"}
  ]},

{ s:"twilight-bonfire", suit:"slow", r:7, e:"🌘", title:"Twilight Lagoon",
  hook:"Sail into the sunset off Le Morne and land at a beach bonfire.",
  intro:"Vitamin Sea's Twilight Bliss times the lagoon for the last light. You snorkel as it fades, watch the sun sink behind Le Morne, then finish by a bonfire on the sand.",
  kind:"evening", coast:"south-west", base:"south-west", dur:"3 h", start:"15:30", int:1, bud:3, best:["couples","friends","celebrations"],
  tags:["sunset","bonfire","lagoon"], months:ALL, ahead:true,
  season:"Year round.",
  secret:"Bring a long-sleeved layer: the lagoon breeze turns cool after dark.",
  rain:"Weather-dependent. The crew will move it to another evening.",
  pairs:["kite-school","hooves-on-the-sand"],
  stops:[
   {t:"15:30", h:"Twilight Bliss: sunset lagoon and bonfire", b:"With Vitamin Sea.", p:"lemornebeach", a:"3724d601-c452-451c-a06e-07c7f1dee5d2"},
   {t:"Or", h:"Lagoon sunset cruise", b:"The same sunset, without the bonfire.", p:"lemornebeach", a:"7c378f72-b0f5-47e2-9864-ec9f5996bb61"}
  ]},

{ s:"north-sunset-sail", suit:"slow", r:8, e:"🌇", title:"Golden Hour, Grand Baie",
  hook:"A catamaran sundowner out of Grand Baie, with the whole bay glowing.",
  intro:"Grand Baie at sunset is the north's best show. Blue Safari's sunset catamaran slides out past Pointe aux Canonniers with a drink in hand, while the bay lights up behind you. It's an easy add-on to any north-coast day.",
  kind:"evening", coast:"north", base:"north", dur:"2½ h", start:"16:30", int:1, bud:2, best:["couples","friends","families"],
  tags:["sunset","catamaran","easy"], months:ALL, ahead:true,
  season:"Year round.",
  secret:"Sit on the trampoline net at the front. It's the best seat, and you'll get a little wet.",
  rain:"Cancelled in storms. Keep a later night free to rebook.",
  pairs:["sunday-beach-hop","after-dark"],
  stops:[
   {t:"16:30", h:"North Sunset Catamaran Cruise", b:"With Blue Safari. Message us to reserve.", p:"sunsetblvd", a:"a2e1e4e8-25b0-46f6-af27-31d90af1b6bf"},
   {t:"Or", h:"Grand Baie sunset cruise", b:"Mauritius Al Ameen Tours, 10% off for app users.", p:"sunsetblvd", a:"1b7c0fe3-c6de-4222-90e1-5454af9435ec"},
   {t:"19:30", h:"Dinner in Grand Baie", b:"Our picks are in Sun to Late.", p:"grandbaie", u:"#sun-to-late"}
  ]},

{ s:"casela-safari", suit:"slow", r:9, e:"🦒", title:"Safari Before Lunch",
  hook:"Giraffes, zebras and lions in the morning, then the beach in the afternoon.",
  intro:"Casela packs a safari park into the foothills above the west coast. Ride the safari truck, walk with lions, or have breakfast with giraffes. Then it's 10 minutes down to Flic en Flac to cool off in the sea.",
  kind:"full", coast:"west", base:"west", dur:"6 h", start:"09:00", int:1, bud:2, best:["families","first-timers"],
  tags:["safari","wildlife","family"], months:ALL, ahead:true,
  season:"Year round. Go early, before the midday heat sends the animals to the shade.",
  secret:"Check the minimum ages and heights when you book the lion and giraffe experiences.",
  rain:"Most of Casela works in drizzle. Bring a poncho.",
  pairs:["dolphin-crystal-rock","west-sunset-crawl"],
  stops:[
   {t:"09:00", h:"Casela Nature Parks", b:"Book online first: caselaparks.com, +230 401 6500.", p:"casela", u:"https://www.caselaparks.com"},
   {t:"14:00", h:"Flic en Flac beach", b:"Swim, then sunset from the sand.", p:"flicenflac"}
  ]},

{ s:"crocs-and-falls", suit:"slow", r:10, e:"🐊", title:"Crocs, Tortoises and a Waterfall",
  hook:"Feed giant tortoises older than your grandparents, then cool off by a hidden waterfall.",
  intro:"La Vanille Nature Park in the green south is home to Nile crocodiles, lemurs and one of the world's largest herds of giant Aldabra tortoises, which you can walk among. Afterwards, Rochester Falls is a short drive away through the cane.",
  kind:"half", coast:"south", base:"south", dur:"5 h", start:"09:30", int:1, bud:1, best:["families","first-timers"],
  tags:["wildlife","tortoises","family","waterfall"], months:ALL, ahead:false,
  season:"Year round.",
  secret:"Time it for the crocodile feeding. Ask at the gate when it is.",
  rain:"Bring an umbrella. Tortoises don't care.",
  pairs:["tea-route","wild-south-quads"],
  stops:[
   {t:"09:30", h:"La Vanille Nature Park", b:"Crocodiles, lemurs and giant tortoises.", p:"lavanille", u:"https://www.lavanillenaturepark.com"},
   {t:"13:00", h:"Rochester Falls", b:"A short, bumpy track to basalt falls.", p:"rochester"},
   {t:"15:00", h:"Gris Gris", b:"The wild coast to finish.", p:"grisgris"}
  ]},

{ s:"little-anglers", suit:"slow", r:11, e:"🎏", title:"Little Anglers",
  hook:"A family fishing trip built for kids, with snorkelling between catches.",
  intro:"Fish Whisperer's family trip is fishing made for short attention spans. Lines go down inside the lagoon, a fish comes up every few minutes, and the masks come out whenever the kids get restless. Grill the catch for lunch.",
  kind:"half", coast:"west", base:"west", dur:"4 h", start:"08:30", int:1, bud:3, best:["families"],
  tags:["family","fishing","snorkelling"], months:ALL, ahead:true,
  season:"Year round. Mornings are calmest.",
  secret:"Bring a waterproof camera for the snorkel. Kids remember the fish they saw more than the ones they caught.",
  rain:"Light rain is fine. Rebook in wind.",
  pairs:["casela-safari","dolphin-crystal-rock"],
  stops:[
   {t:"08:30", h:"Family and kids fishing with snorkelling", b:"With Fish Whisperer from Black River.", p:"blackriverjetty", a:"4f1c0f63-1f3b-4421-a940-d0d609b64cce"},
   {t:"13:00", h:"Lunch in Tamarin", b:"Ice cream is mandatory.", p:"tamarinbay"}
  ]},

{ s:"magazine-cover", suit:"slow", r:12, e:"📸", title:"Your Own Magazine Cover",
  hook:"A professional photographer, the island's best light and you, looking very good.",
  intro:"You will take a thousand phone photos this trip, and none of you together. Book a photographer for the golden hour at a beach of your choice, or go underwater and aerial with Vitamin Sea's drone and dive team. Proposals encouraged.",
  kind:"half", coast:"any", base:"any", dur:"2–4 h", start:"16:00", int:1, bud:4, best:["couples","celebrations","honeymoon"],
  tags:["photo shoot","romantic","drone"], months:ALL, ahead:true,
  season:"Year round. Golden hour is the hour before sunset.",
  secret:"Plan outfits in two colours, one light and one bold. Turquoise water flatters both.",
  rain:"Photographers reschedule, and stormy skies can be dramatic.",
  pairs:["billionaire-day","anniversary-table"],
  stops:[
   {t:"16:00", h:"Private photo shoot", b:"With Dimitri Rault Media, anywhere on the island.", a:"a2ffc5ae-c701-4910-baeb-36fea08860dc"},
   {t:"Or", h:"Underwater and aerial photography", b:"Vitamin Sea shoots you in the lagoon and from the sky.", p:"lemornebeach", a:"31d3ca33-f0f5-480e-956b-72cabeda756b"}
  ]},

{ s:"art-of-nothing", suit:"slow", r:13, e:"🥥", title:"The Art of Doing Nothing",
  hook:"A day with nothing booked, done properly. Island rule: no alarms.",
  intro:"Every great trip needs one day with no plan. Our rules: a late breakfast, a book under the casuarinas, a coconut from a beach vendor, a swim when you're too hot, a nap when you're not, gâteau piment at 4pm and the sunset from wherever you are. That's the whole card.",
  kind:"full", coast:"any", base:"any", dur:"As long as it takes", start:"Whenever", int:1, bud:1, best:["everyone"],
  tags:["rest","beach","free"], months:ALL, ahead:false,
  season:"Year round. Put it in the middle of your trip, not the end.",
  secret:"Mont Choisy's casuarina shade is the best free hammock spot on the island.",
  rain:"A rainy day of doing nothing is still a day of doing nothing.",
  pairs:["toes-in-brunch","sunday-beach-hop"],
  stops:[
   {t:"Late", h:"Breakfast, slowly", b:"No alarms."},
   {t:"Noon", h:"A beach, any beach", b:"Mont Choisy if you're in the north.", p:"montchoisy"},
   {t:"16:00", h:"Gâteau piment and a coconut", b:"From the nearest beach van."},
   {t:"Sunset", h:"Watch it", b:"From wherever you are."}
  ]},

/* ───────────────────────── JOKERS 🃏 ───────────────────────── */
{ s:"grey-day", suit:"joker", r:0, e:"☔", title:"The Rain Joker",
  hook:"Play this card on any wet day. It turns a grey sky into a full day out.",
  intro:"Mauritius rain usually passes in an hour, but when it settles in, this is the plan. An oceanarium tunnel, an escape room, the world's most valuable stamps, and an immersive experience with a Moris Diaries discount.",
  kind:"full", coast:"capital", base:"any", dur:"As needed", start:"10:00", int:1, bud:2, best:["everyone","families"],
  tags:["rainy day","indoor","family"], months:ALL, ahead:false,
  season:"Most useful January to March, the wettest months.",
  secret:"Check the rain radar: it's often sunny on the opposite coast. The west is drier than the east and the plateau.",
  rain:"This is the rain card.",
  pairs:["dodo-museum-day","tea-route"],
  stops:[
   {t:"10:00", h:"Odysseo Oceanarium", b:"Sharks, turtles and a walk-through tunnel.", p:"odysseo", a:"a3c7b40d-0774-42e3-82bb-408572e3e787"},
   {t:"13:00", h:"Caudan Waterfront and the Blue Penny Museum", b:"Lunch, then stamps and maps.", p:"bluepenny"},
   {t:"15:00", h:"Escape room", b:"Turtle Rushh, with 10% off for app users. Message us to book.", a:"54f4cbed-9203-42a2-a2cb-d9bd0e9fbe43"},
   {t:"Or", h:"Curious Mauritius", b:"An immersive experience. Code Dodo10 for 10% off.", a:"cea76da5-d50e-4ff4-8f11-40d525fea681"}
  ]},

{ s:"after-dark", suit:"joker", r:0, e:"🪩", title:"The Midnight Joker",
  hook:"Play this card on the night you want to stay out.",
  intro:"Mauritius goes to bed early, except where it doesn't. Grand Baie's strip, Flic en Flac's bars and Tamarin's beach parties run late on Fridays and Saturdays. Start with a rooftop sunset, eat street food at 10pm, and dance until the taxi drivers are yawning.",
  kind:"evening", coast:"north", base:"north", dur:"Sunset to late", start:"17:30", int:2, bud:2, best:["friends","solo","party"],
  tags:["nightlife","bars","rooftops"], months:ALL, ahead:false,
  season:"Year round. Fridays and Saturdays are busiest.",
  secret:"Book a taxi home before you go out. Late-night cabs are scarce outside Grand Baie.",
  rain:"Bars don't mind.",
  pairs:["north-sunset-sail","day-at-the-races"],
  stops:[
   {t:"17:30", h:"Rooftop or beach club sunset", b:"Our picks are in Sun to Late.", p:"grandbaie", u:"#sun-to-late"},
   {t:"22:00", h:"Late-night street food", b:"Grand Baie's food vans.", p:"bazaar"},
   {t:"23:00", h:"Dance", b:"Grand Baie's clubs. See Sun to Late for this season's openings.", p:"grandbaie", u:"#sun-to-late"}
  ]}
];
