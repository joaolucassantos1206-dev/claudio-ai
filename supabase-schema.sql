-- Cole este SQL no SQL Editor do seu projeto Supabase.
create table if not exists public.chats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Nova conversa',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.chats(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
alter table public.chats enable row level security;
alter table public.messages enable row level security;
create policy "Users manage their chats" on public.chats
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their messages" on public.messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index if not exists chats_user_updated on public.chats(user_id, updated_at desc);
create index if not exists messages_chat_created on public.messages(chat_id, created_at);
