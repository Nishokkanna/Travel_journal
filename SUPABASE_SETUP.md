# Supabase Setup Guide for Travel Journal App

## Step 1: Create the Database Schema

1. Go to your Supabase Dashboard: https://app.supabase.com
2. Select your project: **toonscript-97ba5**
3. Go to **SQL Editor** (left sidebar)
4. Click **New Query**
5. Copy and paste the entire content from `supabase-schema.sql`
6. Click **Run** to execute the SQL

This will create:
- `trips` table with all necessary columns
- Indexes for better performance
- Row Level Security (RLS) policies to protect user data

## Step 2: Verify the Setup

After running the SQL:
1. Go to **Table Editor** (left sidebar)
2. You should see the `trips` table listed
3. Click on it to verify the columns are created correctly

## Step 3: Run Your App

```bash
npm run dev
```

The app will start at `http://localhost:5173`

## Step 4: Test the Integration

1. **Sign Up**: Create a new account with your email and password
2. **Create a Trip**: Click "Add New Trip" and fill in the details
3. **Verify in Supabase**: 
   - Go to Supabase Dashboard → Table Editor → trips
   - You should see your trip data there!
4. **Edit & Delete**: Test editing and deleting trips
5. **Refresh Page**: Refresh the browser - your data should still be there!

## Features Implemented

✅ **User Authentication**
- Sign up with email and password
- Sign in with existing account
- Sign out
- Session persistence (stays logged in after refresh)

✅ **Trip Management**
- Create new trips
- View all your trips
- Edit existing trips
- Delete trips
- All data stored in Supabase

✅ **Data Security**
- Row Level Security (RLS) ensures users can only see their own data
- Passwords are securely hashed by Supabase Auth

## Troubleshooting

### "Error: relation 'trips' does not exist"
- Make sure you ran the SQL schema from `supabase-schema.sql`
- Check that the query executed successfully

### "Error: new row violates row-level security policy"
- This means the RLS policies aren't set up correctly
- Re-run the SQL schema

### "Cannot read property 'id' of null"
- Make sure you're logged in
- Check that your Supabase credentials are correct in `supabase.ts`

### Data not persisting after refresh
- Check browser console for errors
- Make sure you're signed in (check Supabase Auth in dashboard)
- Verify the trips table has data in Supabase dashboard

## Next Steps

You can now:
1. Deploy your app to Vercel, Netlify, or any hosting platform
2. Add more features like:
   - Photo uploads to Supabase Storage
   - Real-time updates with Supabase Realtime
   - Sharing trips with other users
   - Export trips as PDF

## Important Notes

⚠️ **Keep your API key safe!**
- The `supabase.ts` file contains your public API key
- This is safe to expose (it's the "anon" key)
- Never expose your service role key

🔒 **Row Level Security**
- All data is protected by RLS policies
- Users can only access their own trips
- This is enforced at the database level

