create table if not exists todos (
  id bigint generated always as identity primary key,
  title text not null,
  is_complete boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table todos enable row level security;

-- 누구나 읽기/쓰기 허용 (인증 추가 전 기본 정책)
create policy "todos are public" on todos
  for all using (true) with check (true);
