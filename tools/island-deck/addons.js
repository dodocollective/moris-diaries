// Island Deck add-ons: optional extras the team attaches to a card (public.web_deck_addons).
// Every visitor sees them on the card, below the day. Price, provider and booking link come from
// public.activities, so they stay current. Order in each list = display order.
// [activity_id, note]. Run `node build-addons.js` to write addons.sql.
module.exports = {
  'gunners-quoin-run': [
    ['8f493d40-4def-484c-896e-c1e41f0287ca', 'See the islands you sailed past from the air, taking off from the same stretch of coast.'],
    ['a2e1e4e8-25b0-46f6-af27-31d90af1b6bf', 'Back on land by afternoon? Go out again at golden hour.']],
  'glass-bottom-blue-bay': [
    ['37667db5-3684-4b6f-bbf2-61f89ac368e9', 'A longer, quieter snorkel across the Grand Port lagoon with a marine guide.'],
    ['bd09cfb3-1362-4b63-8c26-13a8a1dd6636', 'Ten minutes up the road: a home-cooked Mauritian lunch in Mahébourg.']],
  'turtle-morning': [
    ['923dc134-bf0b-4aed-afa2-6d76b415c6af', 'Stay dry and go deeper: a real submarine down to a shipwreck.'],
    ['8f493d40-4def-484c-896e-c1e41f0287ca', 'A seaplane loop over the northern lagoon you just swam in.']],
  'amber-mangroves': [
    ['b61b577e-2588-4053-bb45-cbe13905b2c2', 'Open-air microlight over the cane fields, a short drive inland.'],
    ['7b20892e-d4e9-44d5-8d12-a02abdaae853', 'The sugar museum and rum tasting next door, for the afternoon.']],
  'walk-on-the-seabed': [
    ['2681714b-7037-4faa-a239-a4cfdac0dccf', 'Make it a full day: catamaran to Île aux Cerfs with a BBQ lunch.'],
    ['a3e0a83b-830d-4ee3-b807-842ce231eeb5', 'Faster and cheaper: five islands by speedboat.']],
  'kite-school': [
    ['185b4c2c-8914-41d5-ac54-4d50c354a9a1', 'Rest the arms: a horse ride under the mountain the next morning.'],
    ['07bd9b0d-f38b-4b50-ad52-21009d635755', 'Not ready for a kite? Other watersports on the same lagoon.']],
  'river-at-dawn': [
    ['56aa8f0b-20be-4b6a-b571-7b4897f6004f', 'Same early start, bigger sea: dolphins from Black River.'],
    ['9de48458-5975-42c0-a92c-7e1d61d130a1', 'A short guided hike above Tamarin for the view of the river you paddled.']],
  'twenty-thousand-leagues': [
    ['7d9424ab-7793-459d-92f2-b781521ff1a7', 'From looking to swimming: turtles on the reef nearby.'],
    ['8f493d40-4def-484c-896e-c1e41f0287ca', 'Seen the bottom of the sea? Now see the lagoon from the sky.']],
  'five-islands-waterfall': [
    ['ef75c022-955e-4fb0-8d7f-d6fda5ee8872', 'Another day on the east coast: walk the seabed, then parasail.'],
    ['35577dbb-ff05-4bfb-b186-9bd7a1686623', 'A gentle morning ride along the beach before the boat.']],
  'sega-on-the-sand': [
    ['3724d601-c452-451c-a06e-07c7f1dee5d2', 'Keep the party going: a sunset lagoon trip with a bonfire.'],
    ['31d3ca33-f0f5-480e-956b-72cabeda756b', 'A pro photographer in the water and in the air, on the same west-coast lagoon.']],
  'dolphin-crystal-rock': [
    ['31d3ca33-f0f5-480e-956b-72cabeda756b', 'A pro shoots you in the water and from the air on the same lagoon.'],
    ['bb3d181c-b3e4-434d-a600-17b6f7c21cba', 'The slow version: kayak out to Crystal Rock yourself.']],
  'billionaire-day': [
    ['a2ffc5ae-c701-4910-baeb-36fea08860dc', 'Bring a photographer on board. You will want the pictures.'],
    ['5d7b93ca-569b-4403-94c6-2b9934f541cb', 'Finish with a private chef cooking dinner just for you.']],
  'giants-of-the-deep': [
    ['dab6e00c-2693-4784-9250-2aa78a56bd6b', 'Go for both: a longer expedition looking for dolphins and whales.'],
    ['4c69b491-9082-446c-8393-ff878df6642b', 'A sunrise trip, when the dolphins are most playful.']],
  'underwater-waterfall': [
    ['4790f703-80ff-4445-9096-01f2ed60f207', 'Make it private: a seaplane just for you over the same views.'],
    ['53fa2932-40a4-42a7-9ed0-23bcdce27586', 'See the Le Morne coast from the water too, by speedboat.']],
  'microlight-north': [
    ['8f493d40-4def-484c-896e-c1e41f0287ca', 'Want a roof? The seaplane covers more of the northern lagoon.'],
    ['7b20892e-d4e9-44d5-8d12-a02abdaae853', 'Land, then taste what you flew over: the sugar museum and rum.']],
  'valley-of-zips': [
    ['7190dca0-5cad-4ef2-bc52-059da60d4e46', 'Add a quad loop through the same park between ziplines.'],
    ['b6ff96aa-60f2-4eb6-a32d-990b698be269', 'Two more hours of mud: a quad tour of the wild south.']],
  'wild-south-quads': [
    ['235d0d1c-d32b-49cc-88aa-7ec1e67900f6', 'Go long: the 35 km discovery ride.'],
    ['13492246-11c8-45e4-a8f3-6ced8c6e71fd', 'Share the driving: a buggy through the Bel Ombre reserve.']],
  'sunrise-on-le-morne': [
    ['185b4c2c-8914-41d5-ac54-4d50c354a9a1', 'Seen it from the top, now ride round the bottom on horseback.'],
    ['7a8c7272-3cbf-4d21-bd0a-4cf13e6b1e34', 'The afternoon wind picks up. Try a kitesurf lesson.']],
  'seven-cascades': [
    ['2d5fbe34-c231-4a11-8297-123b8b9df24e', 'Shorter legs or a later start? The half-day version.'],
    ['3a6d42f1-22ae-49e0-88c9-bf92d42c1807', 'Another day for waterfalls: the 500-foot cascade.']],
  'birds-of-the-gorges': [
    ['9de48458-5975-42c0-a92c-7e1d61d130a1', 'A short guided climb above Tamarin, looking out over the west coast.'],
    ['2d64c157-fb11-46c8-8940-c8e0a2bdc410', 'Got the hiking bug? Le Morne summit is half an hour away.']],
  'head-that-wont-fall': [
    ['4a3294f6-adda-4a25-9db7-9fe0ccdd05ff', 'Another big day out: the Black River Gorges forest hike.'],
    ['d7aa9ca7-7d9e-4756-98e9-5cfc282f2e4d', 'Prefer wheels to ropes? Private mountain-bike coaching.']],
  'buggy-and-beach-club': [
    ['bb9ff5ae-8425-40bd-9bb6-37f810f1c0f8', 'The helicopter to the underwater waterfall leaves from Bel Ombre too.'],
    ['35f495f0-c31a-4711-a85f-0feef2ed4f4c', 'Swap the buggy for a quad and drive yourself.']],
  'e-bike-wild-south': [
    ['6979d7a7-2fdd-4fad-99dd-beb68ec13b94', 'The same coast road on a vintage Vespa.'],
    ['bb9ff5ae-8425-40bd-9bb6-37f810f1c0f8', 'See those cliffs from a helicopter, from Bel Ombre.']],
  'vespa-dolce-vita': [
    ['1bbcf062-f9a3-46a4-a0e9-1e2235d6a54d', 'Swap the scooter for an e-bike and go where the road ends.'],
    ['13492246-11c8-45e4-a8f3-6ced8c6e71fd', 'Into the Bel Ombre reserve by buggy.']],
  'hooves-on-the-sand': [
    ['7a8c7272-3cbf-4d21-bd0a-4cf13e6b1e34', 'Stay on the water at Le Morne with a kitesurf lesson.'],
    ['b19953e1-1ce4-4056-b266-2245486d0cae', 'Out on the lagoon by boat, round the foot of the mountain.']],
  'marlin-morning': [
    ['85ff9067-94e6-4086-93ac-cc366f0be594', 'Lighter tackle, more action: popping and jigging round Bénitiers.'],
    ['88a1db14-a35c-415b-985e-c5907f3c5dcc', 'Smaller fish, calmer water: a private small-game trip.']],
  'capital-street-food': [
    ['a3c7b40d-0774-42e3-82bb-408572e3e787', 'Walk it off at the oceanarium, on the edge of town.'],
    ['cea76da5-d50e-4ff4-8f11-40d525fea681', 'Curious Mauritius in town: 10% off with code Dodo10.']],
  'dodo-museum-day': [
    ['f68587cb-e8cf-4195-8f3e-ab4d5b4cfb88', 'A guide through old Port Louis, with street food on the way.'],
    ['33ebdfa2-76f8-4b59-b17d-dae35c2ca257', 'Just here for the snacks? The street-food tour.']],
  'sugar-rum-lilies': [
    ['b61b577e-2588-4053-bb45-cbe13905b2c2', 'Fly over the cane you just learned about, in an open microlight.'],
    ['23ed2d4d-baea-4ef1-ac36-c0ad6e882123', 'Not driving? A guided tour of the north.']],
  'tea-route': [
    ['6979d7a7-2fdd-4fad-99dd-beb68ec13b94', 'Do the south coast on a vintage Vespa.'],
    ['13492246-11c8-45e4-a8f3-6ced8c6e71fd', 'The Bel Ombre reserve is down the hill: see it by buggy.']],
  'sacred-lake': [
    ['2d5fbe34-c231-4a11-8297-123b8b9df24e', 'Add a half-day waterfall hike nearby.'],
    ['4a3294f6-adda-4a25-9db7-9fe0ccdd05ff', 'The Black River Gorges forest is just down the road.']],
  'mahebourg-monday': [
    ['5675fcc4-b3a4-44c9-9436-c3beadfa1fea', 'Take the market home with you: shop it, then cook it.'],
    ['b113f8c5-944e-4edd-a3c6-b4c088488180', 'The afternoon on the water at Blue Bay.']],
  'cook-like-mama': [
    ['37667db5-3684-4b6f-bbf2-61f89ac368e9', 'Work up the appetite: a morning snorkel on the Grand Port lagoon.'],
    ['c6e34d50-2922-4a26-83c6-58291338c9be', 'A boat to Île aux Camisard, with snorkelling and drinks.']],
  'freedom-mountain': [
    ['2d64c157-fb11-46c8-8940-c8e0a2bdc410', 'Ready for the top? The guided summit hike.'],
    ['185b4c2c-8914-41d5-ac54-4d50c354a9a1', 'Ride the beach round the mountain on horseback.']],
  'seven-colours': [
    ['a4caa00f-569e-439e-b434-7db4a94641ca', 'Add the 1.5 km zipline at Valle, on the way.'],
    ['bb9ff5ae-8425-40bd-9bb6-37f810f1c0f8', 'From the earth to the sky: the underwater-waterfall helicopter.']],
  'highlands-and-a-volcano': [
    ['2d5fbe34-c231-4a11-8297-123b8b9df24e', 'Waterfalls in the same hills: the half-day cascades hike.'],
    ['4a3294f6-adda-4a25-9db7-9fe0ccdd05ff', 'More forest: the Black River Gorges hike.']],
  'ebony-island': [
    ['b113f8c5-944e-4edd-a3c6-b4c088488180', 'Blue Bay is across the water: glass-bottom boat and snorkel.'],
    ['bd09cfb3-1362-4b63-8c26-13a8a1dd6636', 'Lunch at a Mauritian home in Mahébourg.']],
  'flacq-and-the-temples': [
    ['6eb30c0d-7a55-403d-acce-b18079abe1fa', 'Spend the next day on the water: catamaran to Île aux Cerfs.'],
    ['ef75c022-955e-4fb0-8d7f-d6fda5ee8872', 'Belle Mare is close: walk the seabed and parasail.']],
  'day-at-the-races': [
    ['f68587cb-e8cf-4195-8f3e-ab4d5b4cfb88', 'Before the first race: a heritage and street-food walk.'],
    ['a3c7b40d-0774-42e3-82bb-408572e3e787', 'The oceanarium, for the morning after.']],
  'sunday-beach-hop': [
    ['7d9424ab-7793-459d-92f2-b781521ff1a7', 'Between beaches, go and swim with turtles.'],
    ['3b45a37d-a71e-4626-bbfb-6d58a5059397', 'Hop the islands instead: three by speedboat, with a BBQ.']],
  'slow-east': [
    ['2681714b-7037-4faa-a239-a4cfdac0dccf', 'Do Île aux Cerfs by catamaran, with a BBQ on the boat.'],
    ['35577dbb-ff05-4bfb-b186-9bd7a1686623', 'Start slow on horseback along the sand.']],
  'south-coast-road-trip': [
    ['6979d7a7-2fdd-4fad-99dd-beb68ec13b94', 'Do a stretch of the road on a vintage Vespa.'],
    ['bb9ff5ae-8425-40bd-9bb6-37f810f1c0f8', 'From the road to the sky: the helicopter from Bel Ombre.']],
  'west-sunset-crawl': [
    ['6f6fa1b7-2588-4053-ba2b-4f444c52ba58', 'Watch the sunset from your own boat.'],
    ['7c378f72-b0f5-47e2-9864-ec9f5996bb61', 'Or a sunset cruise on the lagoon.']],
  'toes-in-brunch': [
    ['a2ffc5ae-c701-4910-baeb-36fea08860dc', 'Have a photographer join the table.'],
    ['6663ce6b-4d9c-48fb-8e4e-5d6f497a5bb0', 'Stay all afternoon: a beach club day pass.']],
  'anniversary-table': [
    ['a2ffc5ae-c701-4910-baeb-36fea08860dc', 'A photographer for the evening, so you are both in the pictures.'],
    ['7c378f72-b0f5-47e2-9864-ec9f5996bb61', 'A lagoon sunset cruise instead of the private boat.']],
  'twilight-bonfire': [
    ['a2ffc5ae-c701-4910-baeb-36fea08860dc', 'Bring a photographer for the light.'],
    ['07bd9b0d-f38b-4b50-ad52-21009d635755', 'Spend the afternoon on watersports on the same lagoon.']],
  'north-sunset-sail': [
    ['5d7b93ca-569b-4403-94c6-2b9934f541cb', 'Come back to dinner cooked by a private chef.'],
    ['8f493d40-4def-484c-896e-c1e41f0287ca', 'Earlier in the day, see Grand Baie from a seaplane.']],
  'casela-safari': [
    ['56aa8f0b-20be-4b6a-b571-7b4897f6004f', 'From lions to dolphins: a morning boat from Black River.'],
    ['575e802b-d92c-4586-a476-d16503b1f38b', 'A calm guided kayak on the Tamarin River.']],
  'crocs-and-falls': [
    ['35f495f0-c31a-4711-a85f-0feef2ed4f4c', 'For older kids: a quad ride through the wild south.'],
    ['6979d7a7-2fdd-4fad-99dd-beb68ec13b94', 'Grown-ups only: the south coast on a vintage Vespa.']],
  'little-anglers': [
    ['56aa8f0b-20be-4b6a-b571-7b4897f6004f', 'Another morning on the water: dolphins from Black River.'],
    ['575e802b-d92c-4586-a476-d16503b1f38b', 'An easy guided kayak on the Tamarin River.']],
  'magazine-cover': [
    ['43598cef-6183-432d-9d5b-77a075e8074d', 'The cover shot: swimming with a horse at Le Morne.'],
    ['5d7b93ca-569b-4403-94c6-2b9934f541cb', 'Celebrate the shoot with a private chef.']],
  'art-of-nothing': [
    ['6663ce6b-4d9c-48fb-8e4e-5d6f497a5bb0', 'Do nothing with a pool: a beach club day pass.'],
    ['ead35495-062d-454a-b653-f1a8488d220c', 'Let someone else cook brunch.']],
  'grey-day': [
    ['33ebdfa2-76f8-4b59-b17d-dae35c2ca257', 'Rain and food go well together: the Port Louis street-food tour.'],
    ['7b20892e-d4e9-44d5-8d12-a02abdaae853', 'Indoors and sweet: the sugar museum, with rum tasting.']],
  'after-dark': [
    ['a2e1e4e8-25b0-46f6-af27-31d90af1b6bf', 'Start the evening on a sunset catamaran.'],
    ['5d7b93ca-569b-4403-94c6-2b9934f541cb', 'Or stay in, with a private chef cooking for you.']]
};
