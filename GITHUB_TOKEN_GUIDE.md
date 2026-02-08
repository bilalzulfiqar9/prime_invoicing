# How to Get GitHub Token and Push Code

## Step 1: Generate GitHub Access Token

### Option A: Direct Link (Easiest)
Click this link while logged into GitHub:
**https://github.com/settings/tokens/new**

### Option B: Manual Navigation
1. Go to GitHub.com and log in
2. Click your profile picture (top right)
3. Click **Settings**
4. Scroll down left sidebar, click **Developer settings**
5. Click **Personal access tokens** → **Tokens (classic)**
6. Click **Generate new token** → **Generate new token (classic)**

### Configure Token
1. **Note:** Enter `Emergent Push Token`
2. **Expiration:** Select `90 days` or `No expiration`
3. **Scopes:** Check these boxes:
   - ✅ **repo** (Full control of private repositories)
     - This automatically checks all sub-items
4. Scroll down and click **Generate token**
5. **IMPORTANT:** Copy the token immediately (starts with `ghp_...`)
   - You won't be able to see it again!

Example token: `ghp_ABCDefgh123456789XXXXXXXXXXXXXXXXXXX`

---

## Step 2: Create GitHub Repository

Before pushing, you need to create an empty repository on GitHub:

1. Go to **https://github.com/new**
2. **Repository name:** `invoicing-software` (or your preferred name)
3. **Description:** `Desktop invoicing software built with Electron + React`
4. **Visibility:** Choose Public or Private
5. **❌ DO NOT check** "Initialize this repository with a README"
6. Click **Create repository**

---

## Step 3: Push Code to GitHub

### Using the Automated Script

Once you have your token and repository created:

```bash
cd /app/frontend
./github-push.sh
```

The script will ask for:
- GitHub Username: `your-username`
- Repository Name: `invoicing-software`
- Access Token: `ghp_your_token_here`

Then it will automatically push everything!

### Manual Method (Alternative)

If you prefer to do it manually:

```bash
cd /app/frontend

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Prime Invoicing Software"

# Set branch to main
git branch -M main

# Add remote (replace with YOUR details)
git remote add origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/REPO_NAME.git

# Push
git push -u origin main
```

**Example with actual values:**
```bash
git remote add origin https://ghp_ABC123...@github.com/johnsmith/invoicing-software.git
git push -u origin main
```

---

## Step 4: Verify

After pushing, visit your repository:
```
https://github.com/YOUR_USERNAME/REPO_NAME
```

You should see all your files!

---

## What to Share With Me

Please provide:

1. **GitHub Username:** (e.g., `johnsmith`)
2. **Repository Name:** (e.g., `invoicing-software`)
3. **Access Token:** (e.g., `ghp_ABC123...`)

**Paste here in format:**
```
Username: your-username
Repo: invoicing-software
Token: ghp_your_token_here
```

I'll then push the code for you!

---

## Troubleshooting

### "remote: Repository not found"
- Make sure you created the repository on GitHub first
- Check spelling of username and repo name
- Verify token has `repo` permission

### "Permission denied"
- Token is invalid or expired
- Token doesn't have `repo` scope
- Generate a new token

### "fatal: not a git repository"
- You're not in the `/app/frontend` directory
- Run `cd /app/frontend` first

### Token Security
- **Never share your token publicly**
- **Delete tokens you're not using** at https://github.com/settings/tokens
- Tokens give full access to your repositories

---

## Next Steps After Push

Once code is on GitHub:

1. **Build the .exe:**
   ```bash
   cd frontend
   yarn install
   yarn electron-pack
   ```

2. **Create GitHub Release:**
   - Go to your repo on GitHub
   - Click "Releases" → "Create a new release"
   - Tag: `v1.0.0`
   - Title: `Prime Invoicing Software v1.0.0`
   - Upload the `.exe` from `dist/` folder
   - Publish release

3. **Share with users:**
   - Send them the Release page URL
   - They download and install the .exe

---

## Quick Reference

| Task | Link |
|------|------|
| Create Token | https://github.com/settings/tokens/new |
| Create Repo | https://github.com/new |
| View Repos | https://github.com/YOUR_USERNAME |
| Token Management | https://github.com/settings/tokens |

---

**Ready? Let's push your code to GitHub!** 🚀
