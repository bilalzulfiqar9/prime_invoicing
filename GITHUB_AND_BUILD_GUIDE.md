# How to Push to GitHub and Build .exe

## Part 1: Push Code to GitHub

### Step 1: Create GitHub Repository
1. Go to https://github.com
2. Click "New Repository"
3. Name it: `prime-rechnungen-desktop`
4. Description: `Desktop invoicing software for Swiss businesses`
5. Choose Public or Private
6. **DO NOT** initialize with README (we already have one)
7. Click "Create Repository"

### Step 2: Push Code from Your Local Machine

**Important:** You need to download/clone this code to your Windows PC first.

#### Option A: If you have the code locally
```bash
cd path/to/frontend

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Prime Offerten Rechnungen desktop app"

# Add remote (replace with YOUR username and repo)
git remote add origin https://github.com/YOUR_USERNAME/prime-rechnungen-desktop.git

# Push to GitHub
git push -u origin main
```

#### Option B: If code is on a server
First, download the `/app/frontend` folder to your Windows PC, then follow Option A.

## Part 2: Build the .exe File

### Prerequisites Setup (One-time only)

1. **Install Node.js**
   - Go to https://nodejs.org/
   - Download "LTS" version (20.x)
   - Run installer
   - Check installation: Open Command Prompt and type `node --version`

2. **Install Yarn**
   - Open Command Prompt as Administrator
   - Type: `npm install -g yarn`
   - Check installation: `yarn --version`

### Build Process

1. **Open Command Prompt**
   - Press `Win + R`
   - Type `cmd`
   - Press Enter

2. **Navigate to Project**
   ```bash
   cd C:\path\to\your\frontend
   ```
   Example: `cd C:\Users\YourName\Desktop\frontend`

3. **Install Dependencies** (First time only)
   ```bash
   yarn install
   ```
   ⏱️ This takes 3-5 minutes

4. **Build the Executable**
   ```bash
   yarn electron-pack
   ```
   
   **What you'll see:**
   ```
   > Building...
   > Packaging...
   > Creating installer...
   ```
   
   ⏱️ This takes 2-3 minutes

5. **Find Your .exe**
   - Go to: `frontend/dist/`
   - Look for: `Prime Offerten Rechnungen Setup 0.1.0.exe`
   - Size: ~80-100 MB

### Installation

1. Double-click the `.exe` file
2. Choose installation folder
3. Click "Install"
4. Find app in Start Menu

## Part 3: Distribute Your .exe

### Method 1: Direct Download
1. Upload `.exe` to file sharing (Dropbox, Google Drive)
2. Share download link
3. Users download and run installer

### Method 2: GitHub Releases (Recommended)
1. Go to your GitHub repository
2. Click "Releases" → "Create a new release"
3. Tag version: `v1.0.0`
4. Title: `Prime Offerten Rechnungen v1.0.0`
5. Upload the `.exe` file
6. Click "Publish release"
7. Share the release page URL

### Method 3: Portable Version
1. Zip the `dist/win-unpacked/` folder
2. Share the zip file
3. Users extract and run `Prime Offerten Rechnungen.exe`
4. No installation needed

## Quick Reference

### Common Commands
```bash
# Development mode (hot reload)
yarn electron-dev

# Build for production
yarn electron-pack

# Build React app only
yarn build

# Check for errors
yarn start
```

### Folder Structure After Build
```
frontend/
├── dist/
│   ├── Prime Offerten Rechnungen Setup 0.1.0.exe  ← Installer
│   ├── win-unpacked/                              ← Portable version
│   └── builder-debug.yml
├── build/                                         ← React build
├── src/                                           ← Source code
└── package.json
```

## Troubleshooting

### "yarn: command not found"
**Fix:** Install yarn: `npm install -g yarn`

### "Node version error"
**Fix:** Download Node.js 20.x from https://nodejs.org/

### Build fails with errors
**Fix:**
```bash
# Clean install
rm -rf node_modules
yarn install
yarn electron-pack
```

### .exe file is too large
**Normal:** 80-120 MB is expected (includes Chromium engine)

## What Users Need

**System Requirements:**
- Windows 7 or later
- 2 GB RAM minimum
- 200 MB disk space

**Installation:**
- Just run the `.exe` installer
- No other software needed
- All data stored locally

## Next Steps Checklist

- [ ] Install Node.js and Yarn
- [ ] Navigate to frontend folder
- [ ] Run `yarn install`
- [ ] Run `yarn electron-pack`
- [ ] Test the generated `.exe`
- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Create GitHub Release
- [ ] Upload `.exe` to release
- [ ] Share with users

## Support

### For Build Issues
- Check Node.js version: `node --version`
- Check Yarn version: `yarn --version`
- Read BUILD_INSTRUCTIONS.md
- Check electron-builder docs: https://www.electron.build/

### For App Issues
- Check Windows compatibility
- Verify system requirements
- Open issue on GitHub

---

**🎉 You're Done!**

You now have:
1. ✅ Full source code
2. ✅ Build configuration
3. ✅ GitHub repository ready
4. ✅ .exe installer
5. ✅ Distribution options

**Made with ❤️ for Swiss Businesses** 🇨🇭
