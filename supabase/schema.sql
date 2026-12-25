-- Chạy script này trong Supabase SQL Editor để kích hoạt đồng bộ tiến độ học
-- giữa Máy tính <-> Điện thoại (0 đồng) cho English Starter.

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  mastered_vocab jsonb not null default '[]'::jsonb,
  done_grammar jsonb not null default '[]'::jsonb,
  quiz_scores jsonb not null default '{}'::jsonb,
  duo_state jsonb not null default '{"xp":0,"streak":0,"lastActiveDate":"","completedUnits":[]}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

create policy "Users can read own progress"
on public.user_progress for select
using (auth.uid() = user_id);

create policy "Users can upsert own progress"
on public.user_progress for insert
with check (auth.uid() = user_id);

create policy "Users can update own progress"
on public.user_progress for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
