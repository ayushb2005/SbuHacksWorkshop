# Quick Fix: Storage Policies Setup

## Problem
You're getting this error: **"new row violates row-level security policy"**

This happens because Supabase Storage buckets have Row Level Security (RLS) enabled by default, and you need to create policies to allow operations.

## Quick Solution

### Step 1: Open SQL Editor
1. Go to your Supabase dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**

### Step 2: Run This SQL
Replace `images` with your actual bucket name if it's different:

```sql
-- Policy 1: Allow authenticated users to upload files
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'images'
);

-- Policy 2: Allow authenticated users to read files
CREATE POLICY "Allow authenticated reads"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'images'
);

-- Policy 3: Allow authenticated users to delete files
CREATE POLICY "Allow authenticated deletes"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'images'
);

-- Policy 4: Allow public to read files (if bucket is public)
CREATE POLICY "Allow public reads"
ON storage.objects FOR SELECT
TO public
USING (
  bucket_id = 'images'
);
```

**Note**: If you get an error saying the policy already exists, you can either:
1. Delete the existing policy first, or
2. Use `CREATE POLICY IF NOT EXISTS` (if your Supabase version supports it), or
3. Use the UI method instead

### Step 3: Verify
1. Go to **Storage** → Click on your bucket
2. Go to **Policies** tab
3. You should see 4 policies listed:
   - Allow authenticated uploads
   - Allow authenticated reads
   - Allow authenticated deletes
   - Allow public reads

### Step 4: Test
1. Try uploading an image in your app
2. The error should be gone!

## Alternative: Using the UI

If you prefer the UI:

1. Go to **Storage** → Click on your bucket → **Policies** tab
2. Click **New Policy**
3. For each policy, fill in:
   - **Policy Name**: (e.g., "Allow authenticated uploads")
   - **Allowed Operations**: Select INSERT, SELECT, or DELETE
   - **Target Roles**: Select `authenticated` or `public`
   - **USING expression**: `bucket_id = 'images' AND auth.role() = 'authenticated'`
   - **WITH CHECK expression** (for INSERT): `bucket_id = 'images' AND auth.role() = 'authenticated'`

## Common Mistakes

1. **Wrong bucket name**: Make sure `'images'` matches your actual bucket name exactly (case-sensitive)
2. **Missing policies**: You need ALL 3 policies (INSERT, SELECT, DELETE) for full functionality
3. **Wrong role**: Make sure you're using `authenticated` for user operations
4. **Policies not active**: Check that the policy toggles are green/active

## Still Having Issues?

1. Check your browser console for the exact error message
2. Verify your bucket name in Supabase Storage matches what's in your code
3. Make sure you're logged in when testing
4. Try creating a new bucket and setting up policies from scratch

## Need Help?

- Check the main [INSTRUCTIONS.md](./INSTRUCTIONS.md) file
- Supabase Storage Docs: https://supabase.com/docs/guides/storage
- Supabase RLS Docs: https://supabase.com/docs/guides/auth/row-level-security

