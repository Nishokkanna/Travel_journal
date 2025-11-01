# How to Disable Email Confirmation in Supabase

## The Problem
When you sign up, Supabase creates your account but requires email confirmation before you can log in. This is why you see "no such account" when trying to log in.

## The Solution: Disable Email Confirmation

### Step-by-Step Instructions

#### 1. Go to Supabase Dashboard
- Open: https://app.supabase.com
- Select your project: **toonscript-97ba5**

#### 2. Navigate to Authentication Settings
- Look at the **left sidebar**
- Click on **Authentication** (you should see it in the menu)
- Then click on **Providers**

#### 3. Find the Email Provider
- You should see a list of providers (Email, Google, GitHub, etc.)
- Click on **Email**

#### 4. Disable Email Confirmation
- Look for the setting labeled **"Confirm email"**
- It should be a **toggle switch** (not a button)
- The toggle might be:
  - **Blue/ON** (enabled) - turn it OFF
  - **Gray/OFF** (disabled) - leave it as is
- Click the toggle to turn it **OFF**

#### 5. Save Changes
- Look for a **"Save"** button at the bottom
- Click it to save your changes

#### 6. Clear Browser Data
- Press **F12** to open Developer Tools
- Go to **Application** tab
- Click **Local Storage** on the left
- Find your app's domain and delete it
- Refresh the page (F5)

### Now Try Again

1. Go to http://localhost:5173
2. Click "Sign up"
3. Enter your details and click "Sign Up"
4. You should be **automatically logged in** ✅
5. You can now create trips!

---

## If You Still Don't See the Toggle

The UI might be slightly different. Try these alternatives:

### Alternative 1: Look for a Checkbox
- Instead of a toggle, there might be a **checkbox**
- Uncheck it if it's checked

### Alternative 2: Look for Text Settings
- There might be text that says "Require email confirmation"
- Look for an option to disable or turn it off

### Alternative 3: Check Under "Email" Settings
- Click on "Email" provider
- Look for any settings related to:
  - "Email confirmation"
  - "Confirm email"
  - "Email verification"
  - "Require email confirmation"

---

## Still Having Issues?

If you can't find the setting:

1. **Take a screenshot** of what you see in the Email provider settings
2. **Share it** with me
3. I can help you locate the exact setting

Or try this alternative approach:

### Use Supabase CLI (Advanced)

If the dashboard doesn't have the option, you can use the Supabase CLI:

```bash
supabase link --project-ref tgmcgxtuzbhctbmqmfmn
supabase functions deploy
```

But the dashboard method should work first!

---

## Why This Matters

- **With email confirmation ON**: Account created but unconfirmed → Login fails
- **With email confirmation OFF**: Account created and confirmed → Login works immediately

For development and testing, it's fine to have it OFF. For production, you should enable it for security.

