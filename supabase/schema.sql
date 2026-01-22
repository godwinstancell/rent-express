-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- 1. PROFILES (Extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'guest' check (role in ('admin', 'tenant', 'guest')),
  first_name text,
  last_name text,
  phone text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Trigger to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role, first_name, last_name)
  values (new.id, new.email, 'guest', new.raw_user_meta_data->>'first_name', new.raw_user_meta_data->>'last_name');
  return new;
end;
$$ language plpgsql security definer;

-- Drop trigger if exists to avoid duplication errors during re-runs
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. PROPERTIES
create table if not exists public.properties (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  address text not null,
  city text not null,
  price numeric not null,
  bedrooms integer default 0,
  bathrooms numeric default 0,
  sqft numeric,
  images text[] default array[]::text[],
  amenities jsonb default '{}'::jsonb,
  status text default 'available' check (status in ('available', 'rented', 'maintenance')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. APPLICATIONS
create table if not exists public.applications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  property_id uuid references public.properties(id) not null,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected', 'cancelled')),
  income numeric,
  employment_status text,
  documents text[] default array[]::text[], -- URLs to sec documents
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. LEASES
create table if not exists public.leases (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  property_id uuid references public.properties(id) not null,
  start_date date not null,
  end_date date not null,
  monthly_rent numeric not null,
  document_url text, -- URL to signed PDF
  status text default 'active' check (status in ('active', 'terminated', 'expired')),
  is_signed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. MAINTENANCE TICKETS
create table if not exists public.maintenance_tickets (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  property_id uuid references public.properties(id) not null,
  issue_description text not null,
  priority text default 'normal' check (priority in ('low', 'normal', 'high', 'emergency')),
  status text default 'new' check (status in ('new', 'assigned', 'in_progress', 'resolved')),
  photos text[] default array[]::text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.properties enable row level security;
alter table public.applications enable row level security;
alter table public.leases enable row level security;
alter table public.maintenance_tickets enable row level security;

-- Policies for PROFILES
create policy "Public profiles are viewable by everyone"
  on public.profiles for select
  using ( true );

create policy "Users can update own profile"
  on public.profiles for update
  using ( auth.uid() = id );

-- Policies for PROPERTIES
create policy "Properties are viewable by everyone"
  on public.properties for select
  using ( true );

create policy "Admins can insert properties"
  on public.properties for insert
  with check ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

create policy "Admins can update properties"
  on public.properties for update
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

-- Policies for APPLICATIONS
create policy "Users can view own applications"
  on public.applications for select
  using ( auth.uid() = user_id );

create policy "Admins can view all applications"
  on public.applications for select
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

create policy "Users can insert own applications"
  on public.applications for insert
  with check ( auth.uid() = user_id );

create policy "Admins can update applications"
  on public.applications for update
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

-- Policies for LEASES
create policy "Users can view own leases"
  on public.leases for select
  using ( auth.uid() = user_id );

create policy "Admins can view all leases"
  on public.leases for select
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

-- Policies for MAINTENANCE
create policy "Users can view own tickets"
  on public.maintenance_tickets for select
  using ( auth.uid() = user_id );

create policy "Admins can view all tickets"
  on public.maintenance_tickets for select
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

create policy "Users can insert own tickets"
  on public.maintenance_tickets for insert
  with check ( auth.uid() = user_id );

create policy "Admins can update tickets"
  on public.maintenance_tickets for update
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );
