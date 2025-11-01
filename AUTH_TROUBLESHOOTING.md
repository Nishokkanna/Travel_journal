# Authentication Troubleshooting Guide

## Issue: "No such account" when trying to login after signup

### Root Cause
By default, Supabase requires email confirmation before you can log in. The account is created but marked as unconfirmed.

### Solution

#### Step 1: Disable Email Confirmation (Recommended for Development)

1. Go to https://app.supabase.com
2. Select your project: **toonscript-97ba5**
3. Go to **Authentication** → **Providers** (left sidebar)
4. Click on **Email**
5. Find the toggle for **"Confirm email"** and toggle it **OFF**
6. Click **Save**

Now users can sign up and log in immediately without email confirmation.

#### Step 2: Clear Your Browser Data (Important!)

After disabling email confirmation, you need to clear your browser's local storage:

1. Open Developer Tools (F12 or Right-click → Inspect)
2. Go to **Application** tab
3. Click **Local Storage**
4. Find your app's domain and delete it
5. Refresh the page

#### Step 3: Try Again

1. Sign up with a new email and password
2. You should be automatically logged in
3. You can now create trips!

---

## Other Common Auth Issues

### Issue: "Invalid login credentials"
- Make sure you're using the correct email and password
- Check that email confirmation is disabled (see above)
- Try signing up with a different email

### Issue: "User already exists"
- The email is already registered
- Try signing in instead of signing up
- Or use a different email address

### Issue: "Password too weak"
- Supabase requires passwords to be at least 6 characters
- Use a stronger password with letters, numbers, and symbols

### Issue: "Email format is invalid"
- Make sure you're entering a valid email address
- Example: user@example.com

---

## For Production

When you deploy your app to production, you should:

1. **Enable email confirmation** for security
2. **Set up email templates** in Supabase for confirmation emails
3. **Add email verification** to your sign-up flow
4. **Handle email confirmation** in your app

For now, keeping email confirmation disabled is fine for development and testing.

---

## Testing the Auth Flow

### Test Sign Up
1. Go to http://localhost:5173
2. Click "Sign up"
3. Enter name, email, password
4. Click "Sign Up"
5. You should be logged in and see the home page

### Test Sign In
1. Click "Sign out" (in Settings)
2. Click "Sign in"
3. Enter your email and password
4. Click "Sign In"
5. You should be logged in

### Test Session Persistence
1. Log in
2. Refresh the page (F5)
3. You should still be logged in
4. Your trips should load

---

## Need More Help?

Check the browser console for detailed error messages:
1. Open Developer Tools (F12)
2. Go to **Console** tab
3. Look for red error messages
4. Share these errors if you need help

Or visit: https://supabase.com/docs/guides/auth

