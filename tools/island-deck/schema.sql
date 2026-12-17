-- THE ISLAND DECK — 52 day ideas + 2 jokers for morisdiaries.com
-- Same conventions as web_guide_*: web_ prefix, is_active + sort_order, read-only to the site, edited in the dashboard.

create table public.web_deck_cards (
  slug            text primary key check (slug ~ '^[a-z0-9-]+$'),
  suit            text not null check (suit in ('water','wild','roots','slow','joker')),
  rank            smallint not null check (rank between 0 and 13),   -- 1 = Ace … 13 = King, 0 = joker
  emoji           text,
  title           text not null,
  hook            text not null,                                      -- one line, shown on the card face
  intro           text,
  kind            text not null check (kind in ('full','half','sunrise','evening')),
  coast           text,                                               -- where the day happens
  base_coast      text,                                               -- best place to be staying
  duration_label  text,
  start_label     text,
  intensity       smallint check (intensity between 1 and 5),
  budget          smallint check (budget between 1 and 4),
  best_for        text[] not null default '{}',
  tags            text[] not null default '{}',
  best_months     smallint[] not null default '{}',
  book_ahead      boolean not null default false,
  season_note     text,
  local_secret    text,
  rain_plan       text,
  pairs_with      text[] not null default '{}',                       -- other card slugs
  needs_check     boolean not null default false,                     -- editor: verify before relying on it
  sort_order      integer not null default 0,
  is_active       boolean not null default true,
  updated_at      timestamptz not null default now()
);
create unique index web_deck_cards_suit_rank on public.web_deck_cards (suit, rank) where suit <> 'joker';
comment on table public.web_deck_cards is 'The Island Deck on morisdiaries.com (#island-deck): one row per day idea. Untick is_active to hide a card. needs_check marks facts to verify.';

create table public.web_deck_stops (
  id           bigint generated always as identity primary key,
  card_slug    text not null references public.web_deck_cards(slug) on update cascade on delete cascade,
  sort_order   integer not null default 0,
  time_label   text,
  title        text not null,
  body         text,
  place_name   text,
  lat          double precision check (lat between -20.6 and -19.8),
  lng          double precision check (lng between 57.2 and 57.9),
  is_approx    boolean not null default false,
  activity_id  uuid references public.activities(id) on delete set null,  -- booking link, price and provider come from activities
  link_url     text check (link_url ~ '^(https?://|#)'),                  -- for stops with no activity row
  is_active    boolean not null default true,
  updated_at   timestamptz not null default now()
);
create index web_deck_stops_card on public.web_deck_stops (card_slug, sort_order);
create index web_deck_stops_activity on public.web_deck_stops (activity_id);
comment on table public.web_deck_stops is 'Timeline stops for each Island Deck card. Set activity_id to link a bookable row in activities.';

-- Hands the team prepares for a client: morisdiaries.com/#island-deck/h/<code>
create table public.web_deck_hands (
  code        text primary key check (code ~ '^[a-z0-9]{6,16}$'),
  title       text not null,                  -- e.g. "Your ten days, December"
  note        text,                           -- a line from the team, shown on the opening card
  cards       text[] not null,                -- card slugs in day order
  start_date  date,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);
comment on table public.web_deck_hands is 'Island Deck hands made by the team for a client. No names or contact details here: this table is readable by anyone with a code.';

create or replace function public.web_deck_touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at := now(); return new; end $$;
create trigger web_deck_cards_touch before update on public.web_deck_cards for each row execute function public.web_deck_touch_updated_at();
create trigger web_deck_stops_touch before update on public.web_deck_stops for each row execute function public.web_deck_touch_updated_at();

alter table public.web_deck_cards enable row level security;
alter table public.web_deck_stops enable row level security;
alter table public.web_deck_hands enable row level security;
create policy "deck cards: read active" on public.web_deck_cards for select to anon, authenticated using (is_active);
create policy "deck stops: read active" on public.web_deck_stops for select to anon, authenticated
  using (is_active and exists (select 1 from public.web_deck_cards c where c.slug = card_slug and c.is_active));
create policy "deck hands: read active" on public.web_deck_hands for select to anon, authenticated using (is_active);
grant select on public.web_deck_cards, public.web_deck_stops, public.web_deck_hands to anon, authenticated;
