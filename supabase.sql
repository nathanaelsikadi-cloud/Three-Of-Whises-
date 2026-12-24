create table public.christmas_ornaments (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(trim(sender_name)) between 1 and 40),
  message text not null check (char_length(trim(message)) between 1 and 180),
  language text not null check (language in ('Indonesia','English')),
  ornament_color text not null check (ornament_color in ('Merah','Emas','Perak','Hijau')),
  ornament_style text not null check (ornament_style in ('Polos','Garis','Bintang')),
  position_x float not null check (position_x between 0 and 400),
  position_y float not null check (position_y between 100 and 390),
  created_at timestamptz not null default now()
);
alter table public.christmas_ornaments enable row level security;
create policy "baca publik" on public.christmas_ornaments for select to anon using (true);
create policy "tambah publik" on public.christmas_ornaments for insert to anon with check (true);
-- tidak ada kebijakan update/delete, jadi publik tidak bisa mengubah atau menghapus
revoke all on public.christmas_ornaments from anon, authenticated;
grant select on public.christmas_ornaments to anon;
grant insert (sender_name,message,language,ornament_color,ornament_style,position_x,position_y)
  on public.christmas_ornaments to anon;

-- anti-spam: tolak pesan kembar dan lebih dari 20 kiriman per menit (seluruh situs)
create function public.cek_spam() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.christmas_ornaments where created_at > now() - interval '1 minute') >= 20
    then raise exception 'terlalu ramai'; end if;
  if exists (select 1 from public.christmas_ornaments where message = new.message and sender_name = new.sender_name)
    then raise exception 'pesan kembar'; end if;
  return new;
end $$;
create trigger cek_spam before insert on public.christmas_ornaments for each row execute function public.cek_spam();

alter publication supabase_realtime add table public.christmas_ornaments;
