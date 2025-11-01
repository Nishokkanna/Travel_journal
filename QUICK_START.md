# Quick Start Guide

## 🚀 Get Your App Running in 3 Steps

### Step 1: Set Up Database Schema (5 minutes)

1. Open Supabase Dashboard: https://app.supabase.com
2. Go to **SQL Editor**
3. Create a new query and paste the content from `supabase-schema.sql`
4. Click **Run**

### Step 2: Start the Development Server

```bash
npm run dev
```

Your app will be available at: `http://localhost:5173`

### Step 3: Test It Out

1. **Sign Up**: Create a new account
2. **Add a Trip**: Click "Add New Trip" and fill in the details
3. **Check Supabase**: Go to Supabase Dashboard → Table Editor → trips
4. **Verify**: You should see your trip data there!

---

## 📁 Files Created/Modified

### New Files:
- `supabase.ts` - Supabase client and database functions
- `supabase-schema.sql` - Database schema (run this in Supabase)
- `SUPABASE_SETUP.md` - Detailed setup guide
- `QUICK_START.md` - This file

### Modified Files:
- `index.tsx` - Integrated Supabase Auth and database calls
- `package.json` - Already has @supabase/supabase-js installed

---

## 🔑 Your Supabase Credentials

**Project URL:** https://tgmcgxtuzbhctbmqmfmn.supabase.co

**Anon Key:** Already configured in `supabase.ts`

---

## ✨ What's Working Now

✅ User authentication (sign up, sign in, sign out)
✅ Create trips and save to database
✅ View all your trips
✅ Edit existing trips
✅ Delete trips
✅ Data persists after page refresh
✅ Row-level security (only see your own data)

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "relation 'trips' does not exist" | Run the SQL schema from `supabase-schema.sql` |
| Data not saving | Check browser console for errors, verify you're logged in |
| Can't sign up | Make sure email format is valid |
| Page shows "Loading..." forever | Check browser console for errors, verify Supabase credentials |

---

## 📚 Learn More

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth Guide](https://supabase.com/docs/guides/auth)
- [Supabase Database Guide](https://supabase.com/docs/guides/database)

---

## 🎉 You're All Set!

Your travel journal app is now connected to Supabase and ready to store data!

Start the dev server and begin creating your travel memories! 🌍✈️

