-- "Werkte de code?" op de website: bezoekers melden na het onthullen of een code werkte.
-- Twee nieuwe soorten events in web_events: 'works' (ja) en 'fails' (nee).
-- Toegepast op het Supabase-project "Kortio" op 30 november 2026.

-- 1. De twee nieuwe events toestaan.
alter table public.web_events drop constraint web_events_event_check;
alter table public.web_events
  add constraint web_events_event_check
  check (event = any (array['view', 'reveal', 'copy', 'shop', 'works', 'fails']));

-- 2. Het admin-overzicht per merk krijgt twee kolommen erbij. Een functie kan niet van
--    resultaatvorm wisselen, dus weggooien en opnieuw maken (in dezelfde transactie).
drop function public.admin_web_brands(integer);
create function public.admin_web_brands(days integer default 30)
  returns table(
    brand_id uuid,
    name text,
    reveals bigint,
    copies bigint,
    shops bigint,
    visitors bigint,
    works bigint,
    fails bigint
  )
  language sql
  stable
  security definer
  set search_path to 'public'
as $function$
  select e.brand_id, b.name,
    count(*) filter (where e.event = 'reveal'),
    count(*) filter (where e.event = 'copy'),
    count(*) filter (where e.event = 'shop'),
    count(distinct e.visitor) filter (where e.event = 'reveal'),
    count(*) filter (where e.event = 'works'),
    count(*) filter (where e.event = 'fails')
  from public.web_events e
  join public.brands b on b.id = e.brand_id
  where auth.email() = 'bart@kortio.app'
    and e.created_at >= (((now() at time zone 'Europe/Amsterdam')::date - (least(greatest(days, 1), 366) - 1))::timestamp at time zone 'Europe/Amsterdam')
  group by 1, 2
  order by 3 desc;
$function$;

-- Zelfde rechten als voorheen: alleen ingelogde gebruikers mogen de functie aanroepen
-- (en de functie zelf geeft alleen de beheerder gegevens terug).
revoke all on function public.admin_web_brands(integer) from public, anon;
grant execute on function public.admin_web_brands(integer) to authenticated, service_role;
