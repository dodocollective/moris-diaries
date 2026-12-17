// Validates addons.js against content.json and writes addons.sql (table + seed for public.web_deck_addons).
const fs = require('fs');
const A = require('./addons.js'), C = require('./content.json');
const by = {}; C.cards.forEach(c => by[c.slug] = c);
const q = s => s == null ? 'null' : "'" + String(s).replace(/'/g, "''") + "'";
const rows = [], errs = [];
for (const [slug, list] of Object.entries(A)) {
  const c = by[slug]; if (!c) { errs.push('unknown card ' + slug); continue; }
  const own = new Set(c.stops.map(s => s.activity_id).filter(Boolean)), seen = new Set();
  list.forEach(([id, note], i) => {
    if (!/^[0-9a-f-]{36}$/.test(id)) errs.push(slug + ': bad id ' + id);
    if (own.has(id)) errs.push(slug + ': ' + id + ' is already a stop on this card');
    if (seen.has(id)) errs.push(slug + ': duplicate ' + id); seen.add(id);
    if (!note || note.length > 140) errs.push(slug + ': note missing or over 140 chars');
    rows.push('(' + [q(slug), q(id), q(note), (i + 1) * 10].join(',') + ')');
  });
}
const missing = C.cards.filter(c => !A[c.slug]).map(c => c.slug);
if (missing.length) console.log('cards with no add-ons:', missing.join(', '));
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
const ddl = `-- Island Deck add-ons: optional extras the team attaches to a card. Shown to every visitor below the day.
create table public.web_deck_addons (
  id           bigint generated always as identity primary key,
  card_slug    text not null references public.web_deck_cards(slug) on update cascade on delete cascade,
  activity_id  uuid not null references public.activities(id) on delete cascade,  -- price, provider and booking link come from here
  title        text check (char_length(title) <= 90),                             -- optional name shown instead of the activity title
  note         text check (char_length(note) <= 140),                             -- one line: why it fits this day
  sort_order   integer not null default 0,
  is_active    boolean not null default true,
  updated_at   timestamptz not null default now(),
  unique (card_slug, activity_id)
);
create index web_deck_addons_card on public.web_deck_addons (card_slug, sort_order);
create index web_deck_addons_activity on public.web_deck_addons (activity_id);
create trigger web_deck_addons_touch before update on public.web_deck_addons for each row execute function public.web_deck_touch_updated_at();
alter table public.web_deck_addons enable row level security;
create policy "deck addons: read active" on public.web_deck_addons for select to anon, authenticated
  using (is_active and exists (select 1 from public.web_deck_cards c where c.slug = card_slug and c.is_active));
grant select on public.web_deck_addons to anon, authenticated;
`;
const seed = '-- ' + rows.length + ' add-ons\ninsert into public.web_deck_addons (card_slug,activity_id,note,sort_order) values\n' + rows.join(',\n') + ';\n';
fs.writeFileSync('addons.sql', ddl + '\n' + seed);
fs.writeFileSync('addons-seed.sql', seed);
console.log('ok:', rows.length, 'add-ons on', Object.keys(A).length, 'cards');
