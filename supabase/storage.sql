-- 1. Create Storage Buckets
-- Note: We use 'insert into storage.buckets' to create them via SQL.
-- 'property-images': Public bucket for main listings
insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict (id) do nothing;

-- 'application-documents': Private bucket for sensitive user docs
insert into storage.buckets (id, name, public)
values ('application-documents', 'application-documents', false)
on conflict (id) do nothing;

-- 'maintenance-uploads': Private bucket for maintenance ticket photos
insert into storage.buckets (id, name, public)
values ('maintenance-uploads', 'maintenance-uploads', false)
on conflict (id) do nothing;


-- 2. Storage RLS Policies
-- Enable RLS on objects if not already enabled (usually is by default in Supabase)
alter table storage.objects enable row level security;

-- POLICY: Property Images (Public Read, Admin Write)
create policy "Property images are publicly accessible"
  on storage.objects for select
  using ( bucket_id = 'property-images' );

create policy "Admins can upload property images"
  on storage.objects for insert
  with check (
    bucket_id = 'property-images' 
    and len(auth.uid()::text) > 0
    and exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
  );

create policy "Admins can update/delete property images"
  on storage.objects for update
  using (
    bucket_id = 'property-images'
    and exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
  );
create policy "Admins can delete property images"
  on storage.objects for delete
  using (
    bucket_id = 'property-images'
    and exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
  );


-- POLICY: Application Documents (Owner Read/Write, Admin Read)
create policy "Users can upload their own application docs"
  on storage.objects for insert
  with check (
    bucket_id = 'application-documents'
    and auth.uid() = owner
  );

create policy "Users can view their own application docs"
  on storage.objects for select
  using (
    bucket_id = 'application-documents'
    and auth.uid() = owner
  );

create policy "Admins can view all application docs"
  on storage.objects for select
  using (
    bucket_id = 'application-documents'
    and exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
  );


-- POLICY: Maintenance Uploads (Owner Read/Write, Admin Read)
create policy "Users can upload maintenance photos"
  on storage.objects for insert
  with check (
    bucket_id = 'maintenance-uploads'
    and auth.uid() = owner
  );

create policy "Users can view their own maintenance photos"
  on storage.objects for select
  using (
    bucket_id = 'maintenance-uploads'
    and auth.uid() = owner
  );

create policy "Admins can view all maintenance photos"
  on storage.objects for select
  using (
    bucket_id = 'maintenance-uploads'
    and exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
  );
