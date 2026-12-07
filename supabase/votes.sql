create table if not exists public.votes (
  post_id bigint not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  value smallint not null check (value in (-1, 1)),
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

grant select on public.votes to anon, authenticated;
grant insert, update, delete on public.votes to authenticated;

alter table public.votes enable row level security;

drop policy if exists "Votes are viewable by everyone" on public.votes;
create policy "Votes are viewable by everyone"
  on public.votes for select using (true);

drop policy if exists "Users can add their own votes" on public.votes;
create policy "Users can add their own votes"
  on public.votes for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can change their own votes" on public.votes;
create policy "Users can change their own votes"
  on public.votes for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can remove their own votes" on public.votes;
create policy "Users can remove their own votes"
  on public.votes for delete to authenticated
  using ((select auth.uid()) = user_id);

notify pgrst, 'reload schema';
