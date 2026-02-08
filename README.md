# Prime Offerten Rechnungen - Desktop Invoicing Software

🇨🇭 Swiss-style invoicing software built with Electron + React

## Features

✅ **Rechnungen (Invoices)**
- Create, edit, and manage invoices
- Multiple status tracking (Draft, Open, Paid, Cancelled)
- Automatic invoice numbering
- Payment tracking
- Overdue invoice warnings

✅ **Offerten (Quotes)**
- Create professional quotes
- Convert quotes to invoices with one click
- Version control for quotes
- Validity period tracking

✅ **Kontakte (Contacts)**
- Customer and supplier management
- Complete contact information
- Discount management
- Notes and history

✅ **Artikel (Articles/Products)**
- Product catalog management
- Inventory tracking
- Multiple units supported
- Category organization
- Quick add to invoices/quotes

✅ **Settings**
- Company information
- Banking details
- Tax rates (MWST)
- Currency settings

✅ **PDF Generation**
- Professional PDF invoices
- Professional PDF quotes
- Swiss-style formatting
- Automatic calculations with tax

✅ **Local Storage**
- All data stored locally (no cloud required)
- Fast and secure
- Complete privacy

## Technology Stack

- **Electron 28** - Desktop app framework
- **React 19** - UI framework  
- **Tailwind CSS** - Styling
- **Shadcn/ui** - UI components
- **jsPDF** - PDF generation
- **LocalStorage** - Data persistence

## Installation for Development

### Prerequisites
- Node.js 20.x or higher
- Yarn package manager

### Setup

```bash
# Install dependencies
cd /app/frontend
yarn install

# Run in development mode
yarn electron-dev
```

The app will start with:
1. React development server on http://localhost:3000
2. Electron window automatically opening

## Building the .exe File

### On Windows:

```bash
cd /app/frontend

# Build the React app and create Windows installer
yarn electron-pack
```

This will:
1. Build the React app for production
2. Package everything with Electron
3. Create a Windows installer (.exe) in the `dist/` folder

**Output:** `dist/Prime Offerten Rechnungen Setup 0.1.0.exe`

The build process takes 2-3 minutes. The .exe file will be 80-120 MB.

### Alternative: Build for distribution

```bash
# Build with all options
yarn dist
```

## Running the Application

### Development Mode
```bash
yarn electron-dev
```

### Production Mode (after building)
Double-click the generated `.exe` file in the `dist/` folder, or install it and run from Start Menu.

## Project Structure

```
frontend/
├── public/
│   └── electron.js          # Electron main process
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard.js     # Main dashboard
│   │   ├── Invoices.js      # Invoice management
│   │   ├── Quotes.js        # Quote management
│   │   ├── Contacts.js      # Contact management
│   │   ├── Articles.js      # Article management
│   │   └── SettingsPage.js  # Settings
│   ├── utils/
│   │   ├── storage.js       # LocalStorage utilities
│   │   └── pdfGenerator.js  # PDF generation
│   └── App.js               # Main app component
├── package.json
└── README.md
```

## Usage Guide

### First Time Setup
1. Open the app
2. Go to **Settings** (⚙️ Einstellungen)
3. Enter your company information
4. Set default tax rate and currency

### Creating an Invoice
1. Go to **Rechnungen**
2. Click **+ Neue Rechnung**
3. Select customer (or create new in Contacts)
4. Add items/articles
5. Add notes if needed
6. Click **Erstellen**
7. Download PDF or convert to different status

### Creating a Quote
1. Go to **Offerten**
2. Click **+ Neue Offerte**
3. Fill in details
4. Convert to invoice when accepted

### Managing Contacts
1. Go to **Kontakte**
2. Click **+ Neuer Kontakt**
3. Fill in customer/supplier details
4. Add discount percentage if applicable

### Managing Articles
1. Go to **Artikel**
2. Click **+ Neuer Artikel**
3. Set price, tax rate, unit
4. Track inventory

## Features Comparison with Prime Software

| Feature | Prime Software | This App |
|---------|---------------|----------|
| Invoices | ✅ | ✅ |
| Quotes | ✅ | ✅ |
| Contacts | ✅ | ✅ |
| Articles | ✅ | ✅ |
| PDF Generation | ✅ | ✅ |
| Swiss Tax (MWST) | ✅ | ✅ |
| Local Storage | ✅ | ✅ |
| QR-Rechnung | ✅ | ❌ (planned) |
| Email Sending | ✅ | ❌ (planned) |
| Multi-user | ✅ | ❌ |
| Cloud Sync | ✅ | ❌ |

## Data Storage

All data is stored locally using browser's LocalStorage:
- **Location:** `%APPDATA%/Prime Offerten Rechnungen/Local Storage`
- **Format:** JSON
- **Backup:** Export/import features (coming soon)

## Troubleshooting

### Build fails
- Make sure you're on Windows
- Check Node.js version: `node --version` (should be 20.x)
- Delete `node_modules` and run `yarn install` again

### App won't start
- Check if port 3000 is available
- Try running `yarn start` first to see if React app works

### PDF generation issues
- Make sure company settings are filled
- Check if contact information is complete

## Pushing to GitHub

```bash
# Initialize git repository
cd /app/frontend
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Prime Offerten Rechnungen desktop app"

# Add your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

## License

This is a clone/recreation for educational purposes. The original Prime Offerten Rechnungen software is © Prime Software.

## Support

For issues or questions, please open an issue on GitHub.

---

**Made in Switzerland 🇨🇭**
