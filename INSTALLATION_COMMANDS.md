# Installation Commands - Biometric Verification Platform

## Option 1: Complete Automated Setup

### All-in-One Installation Script
```bash
# Run this from the project root directory
npm run install:all
```

---

## Option 2: Manual Step-by-Step Installation

### Step 1: Install PostgreSQL

#### For Windows (via Direct Download)
1. Download: `https://get.enterprisedb.com/postgresql/postgresql-15.3-1-windows-x64.exe`
2. Run the installer and set password to `postgres`
3. Verify installation:
```powershell
psql --version
```

#### Alternative: Using Windows Package Manager (if available)
```powershell
winget install PostgreSQL.PostgreSQL
```

---

### Step 2: Create Database

After PostgreSQL is installed, create the database:

#### Option A: Using Command Line
```bash
psql -U postgres -c "CREATE DATABASE biometric_db;"
```

#### Option B: Using pgAdmin
1. Open pgAdmin 4 (installed with PostgreSQL)
2. Right-click Databases → Create → Database
3. Name: `biometric_db`
4. Click Save

---

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

If you haven't copied the .env file yet:
```bash
copy .env.example .env
```

Or edit `.env` with these database settings:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=biometric_db
DB_USER=postgres
DB_PASSWORD=postgres
```

---

### Step 4: Install Frontend Dependencies

Open a new terminal:
```bash
cd frontend
npm install
```

---

### Step 5: Start the Services

#### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```

Expected output:
```
✓ Server running on port 5000
✓ API available at http://localhost:5000/api
```

#### Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

Expected output:
```
✓ Ready in X.Xs
- Local: http://localhost:3000
```

---

## Quick Start Commands (Copy & Paste)

### Windows PowerShell

**Terminal 1 - Backend:**
```powershell
cd backend; npm install; npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend; npm install; npm run dev
```

---

### Linux/Mac Terminal

**Terminal 1 - Backend:**
```bash
cd backend && npm install && npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend && npm install && npm run dev
```

---

## Verification Commands

### Check if PostgreSQL is running
```bash
psql -U postgres -c "SELECT version();"
```

### Check if Backend is running
```bash
curl http://localhost:5000/api/health
```

### Check if Frontend is running
Open browser and visit: `http://localhost:3000`

---

## Common Issues & Solutions

### Issue: "psql: command not found"
**Solution:** Add PostgreSQL to PATH:
```powershell
$env:Path += ";C:\Program Files\PostgreSQL\15\bin"
psql --version
```

### Issue: "Database connection refused"
**Solution:** Start PostgreSQL service:
```powershell
# Windows
net start PostgreSQL15

# Or use Services app to start PostgreSQL service
```

### Issue: "Port 5000 already in use"
**Solution:** Kill process on port 5000:
```powershell
Get-Process -id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force
```

### Issue: "Port 3000 already in use"
**Solution:** Use different port:
```bash
cd frontend
npm run dev -- -p 3001
```

---

## System Requirements Checklist

- [ ] Node.js 16+ installed
- [ ] npm installed
- [ ] PostgreSQL 12+ installed
- [ ] Port 5000 available (backend)
- [ ] Port 3000 available (frontend)
- [ ] 500MB disk space available
- [ ] Internet connection (for npm packages)

---

## Verify Installation Success

Visit: **http://localhost:3000**

You should see:
- ✓ Login page loads
- ✓ Can enter mobile number
- ✓ API calls work (check browser console)
- ✓ No connection errors

---

## Next Steps After Installation

1. **Create a test user** via the OTP login
2. **Enable biometric verification** 
3. **Test scholarship application**
4. **Check admin panel** (if available)

---

## Deployment Commands

### Build Backend
```bash
cd backend
npm run build
npm start
```

### Build Frontend
```bash
cd frontend
npm run build
npm start
```

---

## Database Maintenance

### Backup Database
```bash
pg_dump -U postgres biometric_db > backup.sql
```

### Restore Database
```bash
psql -U postgres biometric_db < backup.sql
```

### Reset Database
```bash
psql -U postgres -c "DROP DATABASE biometric_db;"
psql -U postgres -c "CREATE DATABASE biometric_db;"
```

---

## Support

For issues, check:
1. `.env` configuration
2. PostgreSQL service status
3. Port availability
4. Node.js version compatibility
