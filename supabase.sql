-- Rode no SQL Editor do Supabase.
create table if not exists progresso (
  user_id uuid primary key references auth.users on delete cascade,
  dados jsonb not null default '{}'
);
alter table progresso enable row level security;
create policy "cada um o seu" on progresso for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on progresso to authenticated;
