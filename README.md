# React + Vite + Supabase Workshop

A workshop template for building a full-stack web application with React, Vite, and Supabase.

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up Supabase**
   - Create a Supabase account at [supabase.com](https://supabase.com)
   - Create a new project
   - Get your project URL and anon key from Settings → API
   - Create a storage bucket named `images` and set it to public
   - Set up storage policies (see INSTRUCTIONS.md for details)

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Fill in your Supabase credentials

4. **Start the development server**
   ```bash
   npm run dev
   ```

## 📖 Full Instructions

For detailed step-by-step instructions, see [INSTRUCTIONS.md](./INSTRUCTIONS.md)

## 🎯 Features

- ✅ User authentication (Sign up / Login)
- ✅ Image upload to Supabase Storage
- ✅ Image gallery with view and delete functionality
- ✅ Clean, modern UI
- ✅ Easy-to-read, well-commented code

## 📁 Project Structure

```
src/
├── components/
│   ├── Auth.jsx        # Login/Signup component
│   └── Dashboard.jsx   # Upload & Gallery (combined)
├── lib/
│   └── supabase.js     # Supabase configuration
└── App.jsx             # Main app
```

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Supabase** - Backend (Auth + Storage)

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Supabase Documentation](https://supabase.com/docs)

## 🎓 Learning Objectives

- Setting up Supabase authentication
- Working with Supabase Storage
- Building React components with hooks
- Managing application state
- Handling file uploads

## 🐛 Troubleshooting

**Getting "new row violates row-level security policy" error?**
- ⚡ **Quick Fix**: See [STORAGE_POLICIES_SETUP.md](./STORAGE_POLICIES_SETUP.md)
- This means your storage bucket policies aren't set up correctly
- You need to create policies for INSERT, SELECT, and DELETE operations

**Other Issues?**
- Check [INSTRUCTIONS.md](./INSTRUCTIONS.md) for detailed troubleshooting
- Make sure your `.env` file is configured correctly
- Verify your Supabase bucket name matches your configuration

Happy coding! 🎉
