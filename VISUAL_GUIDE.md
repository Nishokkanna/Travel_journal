# Visual Navigation Guide

## Finding the Email Confirmation Setting

### Path in Supabase Dashboard:

```
Supabase Dashboard (https://app.supabase.com)
    ↓
Select Project: toonscript-97ba5
    ↓
LEFT SIDEBAR → Authentication
    ↓
Providers
    ↓
Email
    ↓
Look for "Confirm email" toggle/checkbox
    ↓
Turn it OFF
    ↓
Click Save
```

---

## What You Should See

### In the Email Provider Settings:

You should see something like this:

```
Email Provider Settings
├── Confirm email          [TOGGLE SWITCH]  ← Turn this OFF
├── Confirm email within   [X] days
├── Email change token expiration
└── Other settings...
```

Or it might look like:

```
Email Provider Settings
├── ☑ Confirm email        ← Uncheck this box
├── ☑ Email change confirmation
└── Other settings...
```

---

## Step-by-Step Visual

### Step 1: Open Supabase
```
Browser → https://app.supabase.com
```

### Step 2: Select Your Project
```
Projects List
├── toonscript-97ba5  ← Click here
└── Other projects...
```

### Step 3: Go to Authentication
```
Left Sidebar
├── Home
├── SQL Editor
├── Authentication  ← Click here
├── Storage
└── ...
```

### Step 4: Click Providers
```
Authentication Menu
├── Users
├── Providers  ← Click here
├── Policies
└── ...
```

### Step 5: Click Email
```
Providers List
├── Email  ← Click here
├── Google
├── GitHub
└── ...
```

### Step 6: Find and Disable "Confirm email"
```
Email Settings
├── Confirm email: [ON]  ← Click to turn OFF
├── Confirm email within: 24 hours
└── ...
```

### Step 7: Save
```
[Save Button] ← Click here
```

---

## After Disabling

### Clear Browser Data:

1. Press **F12** (or Right-click → Inspect)
2. Go to **Application** tab
3. Click **Local Storage** on left
4. Find your domain and delete it
5. Refresh page (F5)

### Test:

1. Go to http://localhost:5173
2. Sign up with new email
3. Should be logged in immediately ✅

---

## Troubleshooting

### Can't Find the Toggle?

**Check these locations:**
- [ ] Authentication → Providers → Email
- [ ] Authentication → Email Settings
- [ ] Settings → Authentication → Email
- [ ] Auth → Email Provider

### Still Can't Find It?

**Try this:**
1. Go to Authentication
2. Look for any section with "Email"
3. Look for any toggle/checkbox with "confirm" in the name
4. Take a screenshot and share it

### The Toggle is Grayed Out?

- You might not have permission
- Try logging out and back in
- Or contact Supabase support

---

## Quick Checklist

- [ ] Opened https://app.supabase.com
- [ ] Selected project toonscript-97ba5
- [ ] Went to Authentication → Providers
- [ ] Clicked on Email
- [ ] Found "Confirm email" setting
- [ ] Turned it OFF
- [ ] Clicked Save
- [ ] Cleared browser Local Storage
- [ ] Refreshed page
- [ ] Tried signing up again

If all checked, you should be good to go! 🎉

