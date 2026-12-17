-- Island Deck bookends: the day you land and the day you fly home (suit 'joker', never dealt at random).
-- The deck puts arrival-day first and departure-day last (house rule "Arrival and departure days", on by default).
insert into public.web_deck_cards (slug,suit,rank,emoji,title,hook,intro,kind,coast,base_coast,duration_label,start_label,intensity,budget,best_for,tags,best_months,book_ahead,season_note,local_secret,rain_plan,pairs_with,needs_check,sort_order) values
('arrival-day','joker',0,'✈️','Touchdown',
 'Day one is for landing, not for plans. Arrive, swim, eat, sleep.',
 'Long-haul flights land at Sir Seewoosagur Ramgoolam International, in the south-east. Get through arrivals, pick up a local SIM and some rupees, and head to your hotel. The only plan for today is to get your feet in the lagoon before sunset and eat something good close by.',
 'half','any','any','Arrival day','when you land',1,1,array['everyone'],array['arrival','first day','easy'],array[1,2,3,4,5,6,7,8,9,10,11,12],true,
 'Any time of year.',
 'Mauritius drives on the left. After a night flight, book a transfer for day one, or let someone who slept do the driving.',
 'Nothing changes. Check in, have a nap, and save the beach for tomorrow.',
 array['art-of-nothing','toes-in-brunch'],false,550),
('departure-day','joker',0,'🧳','The Last Swim',
 'Your last day. Pack early, swim once more, and leave the island slowly.',
 'Check-out is usually around midday, and many flights home leave in the evening, so the last day has a gap in the middle. Pack before breakfast, take one more swim, and leave for the airport with time to spare.',
 'half','any','any','Departure day','after breakfast',1,1,array['everyone'],array['departure','last day','easy'],array[1,2,3,4,5,6,7,8,9,10,11,12],false,
 'Any time of year.',
 'Ask for a late check-out the night before, not on the morning. If they can''t, most hotels will keep your bags and let you shower before you leave.',
 'Pack, check out, and spend the spare hours somewhere dry on the way to the airport.',
 array['art-of-nothing','capital-street-food'],false,560);
insert into public.web_deck_stops (card_slug,sort_order,time_label,title,body,place_name,lat,lng,is_approx,activity_id,link_url) values
('arrival-day',10,'On landing','Arrivals at SSR International','Passport control and bags, then the desks in the arrivals hall: local SIM cards and currency exchange are both there.','SSR International Airport, Plaine Magnien',-20.4302,57.6836,false,null,null),
('arrival-day',20,'Next','Transfer to your hotel','Book a transfer or a hire car before you fly. Most of the island is within 90 minutes of the airport.',null,null,null,false,null,'#car-rental'),
('arrival-day',30,'Afternoon','First swim','Check in, change, and walk straight into the lagoon. Jet lag is easier in salt water.',null,null,null,false,null,null),
('arrival-day',40,'Evening','Dinner close by','Eat at the hotel or somewhere you can walk to. If you see dholl puri or mine frit, order it. Then an early night.',null,null,null,false,null,null),
('departure-day',10,'Morning','Pack before breakfast','Get it done first and the day is yours. Leave out a swimsuit and something to change into afterwards.',null,null,null,false,null,null),
('departure-day',20,'Late morning','One last swim','The same beach as day one, if you like. It will look different now.',null,null,null,false,null,null),
('departure-day',30,'Midday','Check out and last souvenirs','Vanilla tea, local rum and spices pack well. The airport has duty free if you run out of time.',null,null,null,false,null,null),
('departure-day',40,'3 hours before your flight','To the airport','Allow three hours before an international flight, plus the drive. From the north or west, give the drive at least 90 minutes.','SSR International Airport, Plaine Magnien',-20.4302,57.6836,false,null,null);
