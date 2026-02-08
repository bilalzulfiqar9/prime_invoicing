# Build Instructions for Prime Offerten Rechnungen

## Quick Start - Generate .exe File

### Prerequisites
1. **Windows Operating System** (required for .exe generation)
2. **Node.js 20.x** - Download from https://nodejs.org/
3. **Yarn** - Install with: `npm install -g yarn`

### Step-by-Step Build Process

#### 1. Open Terminal/Command Prompt
- Press `Win + R`
- Type `cmd` and press Enter

#### 2. Navigate to Project
```bash
cd path\to\project\frontend
```

#### 3. Install Dependencies (First time only)
```bash
yarn install
```

This will take 3-5 minutes.

#### 4. Build the .exe File
```bash
yarn electron-pack
```

**What happens:**
- React app is built (1-2 min)
- Electron packages everything (1-2 min)
- Windows installer is created

**Progress indicators:**
```
• building         target=nsis arch=x64
• packaging       platform=win32 arch=x64
• building block map  blockMapFile=dist\Prime Offerten Rechnungen Setup 0.1.0.exe.blockmap
```

#### 5. Find Your .exe

**Location:** `frontend/dist/`

**Files created:**
- `Prime Offerten Rechnungen Setup 0.1.0.exe` (installer, ~90 MB)
- Unpacked files in `dist/win-unpacked/`

### Installation

1. Double-click `Prime Offerten Rechnungen Setup 0.1.0.exe`
2. Choose installation directory
3. Click Install
4. App will appear in Start Menu

### Running the App

**After Installation:**
- Search "Prime Offerten Rechnungen" in Start Menu
- Or use desktop shortcut

**Direct Run (no installation):**
- Navigate to `dist/win-unpacked/`
- Double-click `Prime Offerten Rechnungen.exe`

## Development Mode

For testing during development:

```bash
yarn electron-dev
```

This runs the app with hot-reload (changes reflect immediately).

## Build Options

### Windows Installer (NSIS)
```bash
yarn electron-pack
```

### Portable Version
Edit `package.json`:
```json
"win": {
  "target": ["portable"],
}
```

Then run:
```bash
yarn dist
```

### Build for Multiple Platforms

**Note:** Cross-platform building requires additional setup.

```bash
# Windows + Mac + Linux
yarn dist -wml

# Windows only
yarn dist -w

# Mac only (requires macOS)
yarn dist -m

# Linux only
yarn dist -l
```

## Customization

### Change App Name
Edit `package.json`:
```json
"name": "your-app-name",
"build": {
  "productName": "Your App Name",
  "appId": "com.yourcompany.yourapp"
}
```

### Change App Icon
1. Create a 256x256 PNG icon
2. Save as `public/icon.png`
3. Rebuild with `yarn electron-pack`

### Change Version
Edit `package.json`:
```json
"version": "1.0.0",
```

## Troubleshooting

### Error: "electron-builder not found"
**Solution:**
```bash
yarn add electron-builder --dev
```

### Error: "Node version incompatible"
**Solution:**
- Update Node.js to version 20.x
- Download from https://nodejs.org/

### Build is very slow
**Normal behavior:**
- First build: 5-8 minutes
- Subsequent builds: 2-3 minutes

**Speed up:**
```bash
# Build without compression
yarn electron-pack --publish never
```

### Large .exe file size
**Normal:** 80-120 MB (includes Chromium + Node.js)

**Reduce size:**
- Remove unused dependencies from `package.json`
- Use `asar` packaging (enabled by default)

### "Cannot find module" errors
**Solution:**
```bash
rm -rf node_modules
yarn install
```

## Distribution

### Sharing the .exe

**Option 1: Installer** (Recommended)
- Share: `Prime Offerten Rechnungen Setup 0.1.0.exe`
- Users run the installer
- Creates Start Menu shortcuts

**Option 2: Portable**
- Zip the entire `dist/win-unpacked/` folder
- Users extract and run `.exe`
- No installation required

### Code Signing (Optional)

For professional distribution:

1. Purchase code signing certificate
2. Add to `package.json`:
```json
"win": {
  "certificateFile": "path/to/cert.pfx",
  "certificatePassword": "password"
}
```

## GitHub Integration

### Initial Push

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

### .gitignore

Create `.gitignore`:
```
node_modules/
dist/
build/
.env
*.log
.DS_Store
```

### GitHub Releases

1. Build the app: `yarn electron-pack`
2. Go to GitHub repository
3. Click "Releases" → "Create a new release"
4. Upload `Prime Offerten Rechnungen Setup 0.1.0.exe`
5. Publish release

## Auto-Updates (Advanced)

For automatic updates:

1. Add to `package.json`:
```json
"build": {
  "publish": {
    "provider": "github",
    "owner": "username",
    "repo": "repo-name"
  }
}
```

2. Build with publish:
```bash
yarn dist --publish always
```

## System Requirements

**For Building:**
- Windows 10/11
- 4 GB RAM minimum
- 2 GB free disk space

**For Running:**
- Windows 7 or later
- 2 GB RAM minimum
- 200 MB free disk space

## Next Steps

1. ✅ Build the .exe: `yarn electron-pack`
2. ✅ Test the installer
3. ✅ Push code to GitHub
4. ✅ Create GitHub Release
5. ✅ Share with users

---

**Need Help?**
- Check the main README.md
- Open an issue on GitHub
- Review electron-builder docs: https://www.electron.build/
