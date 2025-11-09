# React + Vite + Supabase Workshop Instructions

Welcome to the React, Vite, and Supabase workshop! In this workshop, you'll learn how to build a full-stack web application with authentication and image storage.

## 📚 What You'll Learn

- Setting up a React application with Vite
- Implementing authentication with Supabase
- Uploading and storing images in Supabase Storage
- Building a complete image gallery application

## 🚀 Prerequisites

Before starting, make sure you have:
- Node.js (version 16 or higher) installed
- A code editor (VS Code recommended)
- A Supabase account (free tier is fine)
- Basic knowledge of JavaScript and React

## 📋 Step-by-Step Instructions

### Step 1: Set Up Supabase Project

1. **Create a Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up for a free account
   - Create a new project
   - Wait for the project to finish setting up (takes 1-2 minutes)

2. **Get Your Supabase Credentials**
   - In your Supabase dashboard, go to **Settings** → **API**
   - Copy your **Project URL** and **anon/public key**
   - You'll need these in the next step

3. **Set Up Authentication**
   - In your Supabase dashboard, go to **Authentication** → **Providers**
   - Make sure **Email** authentication is enabled (it's enabled by default)
   - You can also enable other providers if you want (Google, GitHub, etc.)

4. **Create Storage Bucket**
   - Go to **Storage** in your Supabase dashboard
   - Click **New bucket**
   - Name it `images`
   - Make it **Public** (so images can be accessed via URL)
   - Click **Create bucket**

5. **Set Storage Policies (CRITICAL - This fixes "row-level security policy" errors!)**
   
   **IMPORTANT**: Without these policies, you'll get "new row violates row-level security policy" errors!
   
   - Click on your storage bucket (e.g., `images`)
   - Go to the **Policies** tab (you'll see it says "No policies" or "Policies")
   - Click **New Policy** button
   
   **Method 1: Quick Setup (Recommended for Workshop)**
   - Click **Create a policy from scratch** or **For full customization**
   - You'll need to create 3 policies:
   
   **Policy 1: Allow Uploads (INSERT)**
   ```
   Policy Name: Allow authenticated uploads
   Allowed Operations: INSERT
   Target Roles: authenticated
   USING expression: auth.role() = 'authenticated'
   WITH CHECK expression: auth.role() = 'authenticated'
   ```
   
   **Policy 2: Allow Reading (SELECT)**
   ```
   Policy Name: Allow authenticated reads
   Allowed Operations: SELECT
   Target Roles: authenticated
   USING expression: auth.role() = 'authenticated'
   ```
   
   **Policy 3: Allow Deletes (DELETE)**
   ```
   Policy Name: Allow authenticated deletes
   Allowed Operations: DELETE
   Target Roles: authenticated
   USING expression: auth.role() = 'authenticated'
   ```
   
   **Policy 4: Allow Public Reads (Optional - for public bucket)**
   ```
   Policy Name: Allow public reads
   Allowed Operations: SELECT
   Target Roles: public
   USING expression: true
   ```
   
   **Method 2: SQL Editor (Alternative - Easiest!)**
   If the UI is confusing, use the SQL Editor (recommended):
   - Go to **SQL Editor** in Supabase dashboard
   - Click **New Query**
   - Run this SQL (replace `images` with your bucket name if different):
   ```sql
   -- Allow authenticated users to upload
   CREATE POLICY "Allow authenticated uploads"
   ON storage.objects FOR INSERT
   TO authenticated
   WITH CHECK (bucket_id = 'images');
   
   -- Allow authenticated users to read
   CREATE POLICY "Allow authenticated reads"
   ON storage.objects FOR SELECT
   TO authenticated
   USING (bucket_id = 'images');
   
   -- Allow authenticated users to delete
   CREATE POLICY "Allow authenticated deletes"
   ON storage.objects FOR DELETE
   TO authenticated
   USING (bucket_id = 'images');
   
   -- Allow public reads (if bucket is public)
   CREATE POLICY "Allow public reads"
   ON storage.objects FOR SELECT
   TO public
   USING (bucket_id = 'images');
   ```
   - Click **Run** (or press Cmd/Ctrl + Enter)
   - You should see "Success. No rows returned"
   
   **Verify Policies Are Set**
   - After creating policies, you should see them listed in the Policies tab
   - Make sure all 3-4 policies are active (green toggle)
   - If you see errors, double-check the bucket name matches exactly

### Step 2: Set Up the Project

1. **Clone or Download the Project**
   - Navigate to the project directory in your terminal
   - Run `npm install` to install all dependencies

2. **Configure Environment Variables**
   - Create a `.env` file in the root directory
   - Copy the content from `.env.example`
   - Fill in your Supabase credentials:
     ```
     VITE_SUPABASE_URL=your_project_url_here
     VITE_SUPABASE_ANON_KEY=your_anon_key_here
     ```
   - Save the file

3. **Start the Development Server**
   - Run `npm run dev`
   - Open your browser to the URL shown (usually `http://localhost:5173`)

### Step 3: Test the Application

1. **Sign Up**
   - Click on "Sign Up"
   - Enter your email and password (minimum 6 characters)
   - Click "Sign Up"
   - Check your email for a confirmation link
   - Click the confirmation link to verify your account

2. **Login**
   - After confirming your email, go back to the app
   - Click "Login"
   - Enter your email and password
   - You should now see the Dashboard

3. **Upload an Image**
   - Click on the "Upload Images" tab
   - Click "Choose Image" and select an image file
   - Click "Upload Image"
   - Wait for the upload to complete

4. **View Images**
   - Click on the "View Gallery" tab
   - You should see your uploaded images
   - Try uploading more images to see them appear in the gallery

5. **Delete Images**
   - In the gallery, click "Delete" on any image
   - Confirm the deletion
   - The image should be removed from the gallery

## 🏗️ Project Structure

```
supabase-workshop/
├── src/
│   ├── components/          # React components
│   │   ├── Auth.jsx        # Authentication (login/signup)
│   │   ├── Dashboard.jsx   # Main dashboard after login
│   │   ├── ImageUpload.jsx # Image upload component
│   │   └── ImageGallery.jsx # Image gallery component
│   ├── lib/
│   │   └── supabase.js     # Supabase client configuration
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── .env                    # Environment variables (create this)
├── .env.example            # Example environment variables
└── package.json            # Dependencies and scripts
```

## 🔑 Key Concepts

### 1. Supabase Authentication
- Supabase provides built-in authentication
- Users can sign up and login with email/password
- Session management is handled automatically
- Use `supabase.auth.getUser()` to check if user is logged in
- Use `supabase.auth.signOut()` to log out

### 2. Supabase Storage
- Supabase Storage is like AWS S3 but easier to use
- Files are stored in "buckets"
- Each file gets a public URL for access
- Policies control who can upload, read, and delete files

### 3. React Hooks
- `useState`: Manage component state
- `useEffect`: Run code when component mounts or when dependencies change
- Custom hooks can be created for reusable logic

### 4. Environment Variables
- Store sensitive data (like API keys) in `.env` file
- Variables must start with `VITE_` to be accessible in Vite
- Never commit `.env` file to git (it's in `.gitignore`)

## 🐛 Troubleshooting

### Issue: "Invalid API key" error
- **Solution**: Make sure your `.env` file has the correct Supabase URL and anon key
- Check that there are no extra spaces or quotes in the `.env` file

### Issue: "Storage bucket not found" error
- **Solution**: Make sure you created the `images` bucket in Supabase Storage
- Check that the bucket name is exactly `images` (case-sensitive)

### Issue: "new row violates row-level security policy" or "Permission denied" when uploading
- **Solution**: This means your storage bucket policies are not set up correctly
- Go to **Storage** → Click on your bucket → **Policies** tab
- Make sure you have created policies for:
  - **INSERT** (for uploads) - Target: `authenticated`
  - **SELECT** (for reading) - Target: `authenticated` (and optionally `public`)
  - **DELETE** (for deletions) - Target: `authenticated`
- See Step 1, section 5 for detailed policy setup instructions
- **Quick fix**: Use the SQL Editor method in Step 1 to create all policies at once

### Issue: Images not showing in gallery
- **Solution**: Make sure the storage bucket is set to **Public**
- Check that you have the read policy (SELECT) set up correctly
- Verify the policy is targeting the correct roles (`authenticated` and/or `public`)

### Issue: Email confirmation not working
- **Solution**: Check your email spam folder
- In Supabase dashboard, go to Authentication → Settings and check email templates
- For development, you can disable email confirmation in Authentication → Settings

## 🎨 Customization Ideas

Once you have the basic app working, try these enhancements:

1. **Add Image Preview**: Show a larger preview when clicking on an image
2. **Add Image Metadata**: Display upload date, file size, etc.
3. **Add Search**: Filter images by name or date
4. **Add Categories**: Organize images into folders/categories
5. **Add Image Editing**: Crop, resize, or apply filters to images
6. **Add Social Features**: Like, comment, or share images
7. **Add Multiple File Upload**: Upload multiple images at once
8. **Add Progress Bar**: Show upload progress for large files

## 📖 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth Guide](https://supabase.com/docs/guides/auth)
- [Supabase Storage Guide](https://supabase.com/docs/guides/storage)

## 🎓 Learning Objectives Checklist

- [ ] Understand how to set up a Supabase project
- [ ] Understand how to configure authentication
- [ ] Understand how to set up storage buckets and policies
- [ ] Understand how to use Supabase client in React
- [ ] Understand how to handle user authentication state
- [ ] Understand how to upload files to Supabase Storage
- [ ] Understand how to display images from Supabase Storage
- [ ] Understand how to delete files from Supabase Storage
- [ ] Understand React hooks (useState, useEffect)
- [ ] Understand environment variables in Vite

## 💡 Tips for Hackathon

1. **Start Simple**: Get the basic functionality working first
2. **Test Often**: Test your app after each major feature
3. **Read Error Messages**: They usually tell you what's wrong
4. **Use Browser DevTools**: Check the console for errors
5. **Ask for Help**: Don't hesitate to ask mentors or check documentation
6. **Have Fun**: Building things is more important than perfection!

## 🎉 Congratulations!

You've built a complete full-stack application with:
- User authentication
- File storage
- Image gallery
- Modern React patterns

Great job! Keep building and learning! 🚀

## 📝 Notes

- This is a workshop template, so the code is intentionally simple and easy to read
- In production, you'd want to add error handling, loading states, and better UI/UX
- Security: Always validate file types and sizes on the server side
- Performance: Consider implementing pagination for large image galleries
- Accessibility: Add ARIA labels and keyboard navigation for better accessibility

Good luck with your hackathon project! 🎊

