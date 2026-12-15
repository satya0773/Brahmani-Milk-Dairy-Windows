# Brahmani Milk Dairy, Gundau — Windows Desktop Software (Electron)

Complete offline **Windows 10 & Windows 11** Desktop Application built with React + TypeScript + Vite + Electron.

## Features Included
- **Windows 10 & Windows 11 Ready** (64-bit NSIS Installer `.exe` + Portable `.exe`)
- **Desktop Shortcut & Start Menu Shortcut** created automatically on installation
- **Offline Persistent Database** (IndexedDB stored safely in Windows `AppData\Roaming\Brahmani Milk Dairy Gundau`)
- **Safe Uninstall**: `deleteAppDataOnUninstall: false` ensures dairy records are never wiped accidentally
- **All Core Modules**: Dashboard, Customer & Trader Master, Milk Purchase + All Customer Purchase Summary, Milk Sale, Customer-Wise Rate Setup, Customer Payment & Ledger, Detailed Customer Bill (A4 Landscape PDF & Print), Monthly Payment Slip, Excel (`.xlsx`) & JSON Backup/Restore/Device Merge Sync

---

## Method 1: One-Click Build (Recommended on Windows)
1. Install **Node.js 20 or 22 LTS** from https://nodejs.org/
2. Extract `Brahmani_Milk_Dairy_Windows_Source.zip` to a folder (e.g. `C:\BrahmaniDairyWindows`)
3. Double-click **`BUILD_WINDOWS_EXE.bat`**
4. Wait for completion — your EXE files will appear inside the **`release/`** folder:
   - `Brahmani Milk Dairy Gundau-1.0.0-x64-nsis.exe` (Windows Installer with Desktop Shortcut)
   - `Brahmani_Milk_Dairy_Gundau_Portable.exe` (Run directly without installing)

---

## Method 2: Manual Command Prompt / PowerShell Build
```bash
npm install
npm run build
npm run dist:win
```

### Build Only Installer or Only Portable
- Installer only: `npm run dist:win:installer`
- Portable only: `npm run dist:win:portable`
- Run in Desktop Dev Mode: `npm run electron:dev`

---

## Data Backup & Windows ↔ Android Tablet Sync
1. Open **Backup & Restore** inside the app.
2. Click **Download Backup File (.json)** to save all customers, traders, rates, purchases, sales, and payments.
3. Transfer that `.json` file to your Android Tablet (or vice versa) and choose **Smart Merge Sync (दूसरी डिवाइस का डेटा जोड़ें)** to sync records without deleting existing data.
