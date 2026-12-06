begin;
create table public.properties (
 id uuid primary key default gen_random_uuid(),
 title text not null check(length(trim(title))>0),
 category text not null check(category in ('Plot','House','Commercial','Farmland','Flat','Farmhouse')),
 location text not null, area numeric(15,2) not null check(area>0),
 price numeric(16,2) not null check(price>=0),
 brochure_url text, video_url text, site_plan text,
 created_at timestamptz not null default now()
);
create table public.clients (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(trim(name))>0), phone text not null,
 requirement_type text not null check(requirement_type in ('Plot','House')),
 budget numeric(16,2) not null check(budget>=0), preferred_location text not null,
 assigned_member text not null check(assigned_member in ('ASH','JOY','NIL')),
 status text not null default 'New' check(status in ('New','Follow-up','Visit','Closed','Lost')),
 created_at timestamptz not null default now()
);
alter table public.properties enable row level security;
alter table public.clients enable row level security;
revoke all on public.properties,public.clients from public,anon,authenticated;
grant select on public.properties to anon,authenticated;
grant insert,update,delete on public.properties to authenticated;
grant select,insert,update,delete on public.clients to authenticated;
create policy properties_read on public.properties for select to anon,authenticated using(true);
create policy properties_insert on public.properties for insert to authenticated with check ((select auth.jwt()->>'email')='mindsetaisuccess@gmail.com');
create policy properties_update on public.properties for update to authenticated using ((select auth.jwt()->>'email')='mindsetaisuccess@gmail.com') with check ((select auth.jwt()->>'email')='mindsetaisuccess@gmail.com');
create policy properties_delete on public.properties for delete to authenticated using ((select auth.jwt()->>'email')='mindsetaisuccess@gmail.com');
create policy clients_admin on public.clients for all to authenticated using ((select auth.jwt()->>'email')='mindsetaisuccess@gmail.com') with check ((select auth.jwt()->>'email')='mindsetaisuccess@gmail.com');
create index properties_category_idx on public.properties(category);
create index clients_requirement_idx on public.clients(requirement_type);
alter publication supabase_realtime add table public.properties,public.clients;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('jpm-brochures','jpm-brochures',true,10485760,array['application/pdf','image/jpeg','image/png','image/webp']);
create policy jpm_media_admin on storage.objects for all to authenticated
using(bucket_id='jpm-brochures' and (select auth.jwt()->>'email')='mindsetaisuccess@gmail.com')
with check(bucket_id='jpm-brochures' and (select auth.jwt()->>'email')='mindsetaisuccess@gmail.com');
commit;
