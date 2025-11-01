# Fix: "No such account" Login Issue

## Quick Fix (3 Steps)

### Step 1: Disable Email Confirmation in Supabase ⚙️

1. Open https://app.supabase.com
2. Go to **Authentication** → **Providers**
3. Click **Email**
4. Toggle **OFF** the "Confirm email" option
5. Click **Save**

### Step 2: Clear Browser Data 🗑️

1. Press **F12** to open Developer Tools
2. Go to **Application** tab
3. Click **Local Storage** on the left
4. Right-click your domain and select **Delete**
5. Refresh the page (F5)

### Step 3: Try Again ✅

1. Sign up with a new email and password
2. You should be automatically logged in
3. Create a trip to test!

---

## What Changed in Your Code

✅ **supabase.ts** - Updated sign-up to automatically log in after account creation
✅ **index.tsx** - Updated sign-up handler to set user and load trips immediately

---

## Why This Happened

By default, Supabase requires email confirmation. When you signed up:
1. Account was created ✓
2. But marked as "unconfirmed" ✗
3. So login failed because the account wasn't confirmed

Now with email confirmation disabled:
1. Account is created ✓
2. Automatically confirmed ✓
3. You can log in immediately ✓

---

## Test It Now

```bash
npm run dev
```

Then:
1. Sign up with a new email
2. You should see the home page immediately
3. Click "Add New Trip" to create a trip
4. Your data will be saved to Supabase!

---

## Still Having Issues?

Check the browser console for error messages:
1. Press **F12**
2. Go to **Console** tab
3. Look for red error messages
4. Share the error message if you need help

See **AUTH_TROUBLESHOOTING.md** for more detailed help.

