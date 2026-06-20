-- Create the plans table in public schema
create table public.plans (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  subject text not null,
  topics text,
  exam_date text,
  plan text not null
);

-- Enable Row Level Security (RLS)
alter table public.plans enable row level security;

-- Create policies to allow public reads and writes
create policy "Allow public read access"
  on public.plans
  for select
  using (true);

create policy "Allow public insert access"
  on public.plans
  for insert
  with check (true);
