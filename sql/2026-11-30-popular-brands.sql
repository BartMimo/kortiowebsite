-- Openbare volgorde van de meest gebruikte merken, voor de homepage van kortio.app.
-- Geeft alleen een rangnummer per merk terug (geen aantallen), op basis van het aantal bezoekers
-- dat in de laatste 30 dagen een code van dat merk onthulde. De website leest deze functie bij
-- elke build en in de browser (lib/catalog.ts); zo werkt de volgorde zichzelf bij.
-- Toegepast op het Supabase-project "Kortio" op 30 november 2026.
create function public.popular_brands()
  returns table(brand_id uuid, rank integer)
  language sql
  stable
  security definer
  set search_path to 'public'
as $function$
  select e.brand_id,
    (row_number() over (order by count(distinct e.visitor) desc, min(b.name)))::integer
  from public.web_events e
  join public.brands b on b.id = e.brand_id
  where e.event = 'reveal'
    and b.is_active
    and e.created_at >= now() - interval '30 days'
  group by e.brand_id
  order by 2
  limit 60;
$function$;

revoke all on function public.popular_brands() from public;
grant execute on function public.popular_brands() to anon, authenticated, service_role;
