create table if not exists public.comments (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.comments add column if not exists post_id bigint;
alter table public.comments add column if not exists user_id uuid;
alter table public.comments add column if not exists content text;
alter table public.comments add column if not exists created_at timestamptz not null default now();

alter table public.comments drop constraint if exists comments_post_id_fkey;
alter table public.comments
  add constraint comments_post_id_fkey
  foreign key (post_id) references public.posts (id) on delete cascade;

alter table public.comments drop constraint if exists comments_user_id_fkey;
alter table public.comments
  add constraint comments_user_id_fkey
  foreign key (user_id) references public.profiles (id) on delete cascade;

create index if not exists comments_post_id_idx on public.comments (post_id);

grant select on public.comments to anon, authenticated;
grant insert, delete on public.comments to authenticated;

alter table public.comments enable row level security;

drop policy if exists "Comments are viewable by everyone" on public.comments;
create policy "Comments are viewable by everyone"
  on public.comments for select using (true);

drop policy if exists "Users can create their own comments" on public.comments;
create policy "Users can create their own comments"
  on public.comments for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own comments" on public.comments;
drop policy if exists "Commenters and post owners can delete comments" on public.comments;
create policy "Commenters and post owners can delete comments"
  on public.comments for delete to authenticated
  using (
    (select auth.uid()) = user_id
    or exists (
      select 1 from public.posts
      where posts.id = comments.post_id
        and posts.user_id = (select auth.uid())
    )
  );

notify pgrst, 'reload schema';
