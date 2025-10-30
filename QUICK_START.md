# Community Disease Tracker - Quick Start Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Ensure MongoDB is Running

```powershell
# Start MongoDB (if installed as Windows service)
net start MongoDB

# Or check if it's already running
Get-Service MongoDB
```

### Step 2: Run Setup Script

```powershell
# Navigate to project directory
cd c:\Users\hanis\OneDrive\Pictures\Desktop\wpm-lab

# Run the setup script
.\setup-and-run.ps1
```

### Step 3: Open Browser

Go to: **http://localhost:3000**

---

## 📋 Manual Setup (Alternative)

If the script doesn't work, follow these steps:

### 1. Install Dependencies
```powershell
npm install
```

### 2. Start the Application
```powershell
npm run dev-full
```

### 3. Open Browser
Navigate to `http://localhost:3000`

---

## 🧪 Testing the Application

### 1. Register a User
- Click "Register" in the navigation
- Fill in your details
- Submit the form

### 2. Login
- Click "Sign In"
- Enter your credentials
- You'll be redirected to the dashboard

### 3. Add a Disease Case
- Click "Add Case" (requires login)
- Fill in disease information
- **Important:** Use valid coordinates for geospatial features
  - Example coordinates for New York: 
    - Longitude: `-73.935242`
    - Latitude: `40.730610`
  - Find coordinates at: https://www.latlong.net/

### 4. View Aggregation Pipeline
- Go to Dashboard
- See "Cases by Disease" table
- This displays MongoDB aggregation results

### 5. Test Geospatial Queries
- On Dashboard, scroll to "Find Nearby Cases"
- Enter coordinates (e.g., -73.935242, 40.730610)
- Set distance (e.g., 5000 meters)
- Click "Search Nearby Cases"

### 6. View Trends
- Dashboard shows "Recent Trends"
- Toggle between 7, 30, or 90 days
- See disease progression over time

---

## 📊 Sample Test Data

Here are some sample disease cases you can add for testing:

### Case 1: COVID-19
- Disease: COVID-19
- Patient: John Doe
- Age: 35
- Gender: Male
- Severity: Moderate
- Status: Active
- Address: 123 Main St, New York, NY
- Longitude: -73.935242
- Latitude: 40.730610
- Symptoms: fever, cough, fatigue

### Case 2: Influenza
- Disease: Influenza
- Patient: Jane Smith
- Age: 28
- Gender: Female
- Severity: Mild
- Status: Recovered
- Address: 456 Broadway, New York, NY
- Longitude: -73.981972
- Latitude: 40.758896
- Symptoms: fever, body aches, sore throat

### Case 3: Malaria
- Disease: Malaria
- Patient: Bob Johnson
- Age: 42
- Gender: Male
- Severity: Severe
- Status: Active
- Address: 789 5th Ave, New York, NY
- Longitude: -73.968285
- Latitude: 40.785091
- Symptoms: high fever, chills, sweating

---

## 🔍 Verifying Features

### ✅ MongoDB Storage
- Cases are stored in `disease-tracker` database
- Collection: `diseasecases`
- Check in MongoDB:
  ```javascript
  use disease-tracker
  db.diseasecases.find().pretty()
  ```

### ✅ Aggregation Pipeline
- View dashboard to see aggregated data
- Or test via API:
  ```powershell
  curl http://localhost:3000/api/cases/by-disease
  ```

### ✅ Geospatial Indexing
- Automatically created on app start
- Check in MongoDB:
  ```javascript
  db.diseasecases.getIndexes()
  ```

### ✅ Real-time Trends
- Dashboard shows trends automatically
- Updates when new cases are added
- Test via API:
  ```powershell
  curl "http://localhost:3000/api/cases/trends?days=30"
  ```

---

## 🛠️ Troubleshooting

### Problem: "Cannot connect to MongoDB"
**Solution:**
```powershell
# Start MongoDB
net start MongoDB

# Or if not installed as service
mongod
```

### Problem: "Port 3000 already in use"
**Solution:**
```powershell
# Kill process on port 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process

# Or change port in .env file
# PORT=3001
```

### Problem: "npm command not found"
**Solution:**
- Install Node.js from https://nodejs.org/
- Restart PowerShell after installation

### Problem: "Login not working"
**Solution:**
- Clear browser localStorage
- Register a new user
- Check if JWT_SECRET is set in .env

---

## 📱 Features Overview

| Feature | Description | Location |
|---------|-------------|----------|
| **Authentication** | JWT-based login/register | `/signin`, `/register` |
| **Dashboard** | Statistics and analytics | `/` or `/dashboard` |
| **Cases List** | View all cases with filters | `/cases` |
| **Add Case** | Create new disease case | `/add-case` |
| **Edit Case** | Update existing case | `/edit-case/:id` |
| **Aggregation** | Disease breakdown analysis | Dashboard |
| **Geospatial** | Find nearby cases | Dashboard |
| **Trends** | Time-based analysis | Dashboard |

---

## 🎯 Expected Outcomes

After testing, you should see:

1. ✅ Disease data stored in MongoDB
2. ✅ Aggregation pipeline showing total cases by disease
3. ✅ Geospatial queries finding nearby cases
4. ✅ Real-time trends updated dynamically
5. ✅ Secure authentication protecting CRUD operations

---

## 📞 Need Help?

Check the full README.md for:
- Complete API documentation
- Detailed architecture
- Security features
- Advanced usage

---

**Happy Testing! 🎉**
