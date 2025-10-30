# 🏥 Community Disease Tracker - Project Summary

## 📌 Project Title
**How can MongoDB track trends in community disease data efficiently?**

---

## 🎯 Expected Outcomes (All Achieved ✅)

| Outcome | Status | Implementation |
|---------|--------|----------------|
| Store community disease data in MongoDB | ✅ | DiseaseCase model with comprehensive schema |
| Aggregation pipeline displays total cases by disease | ✅ | `/api/cases/by-disease` endpoint |
| Geospatial features track nearby cases efficiently | ✅ | 2dsphere index + `/api/cases/nearby` endpoint |
| Real-time data trends using MEAN stack | ✅ | Dashboard with trends analysis |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         BROWSER                              │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           AngularJS Single Page Application            │ │
│  │  • Authentication (Login/Register)                     │ │
│  │  • Dashboard (Stats, Aggregation, Trends, Geospatial) │ │
│  │  • Cases Management (CRUD)                             │ │
│  └────────────────────────────────────────────────────────┘ │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTP Requests (AJAX)
                        │ JWT Token in Headers
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                   EXPRESS.JS SERVER                          │
│                                                               │
│  ┌────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │  Auth Routes   │  │  Disease Routes │  │  Middleware  │ │
│  │  • Register    │  │  • CRUD         │  │  • JWT Auth  │ │
│  │  • Login       │  │  • Aggregation  │  │  • CORS      │ │
│  │  • JWT Issue   │  │  • Geospatial   │  │  • Body Parse│ │
│  └────────────────┘  └─────────────────┘  └──────────────┘ │
└───────────────────────┬─────────────────────────────────────┘
                        │ Mongoose ODM
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                      MONGODB DATABASE                        │
│                                                               │
│  ┌──────────────────────┐  ┌──────────────────────────────┐ │
│  │   Users Collection   │  │  DiseaseCases Collection     │ │
│  │  • name              │  │  • diseaseName (indexed)     │ │
│  │  • email (unique)    │  │  • patientName, age, gender  │ │
│  │  • passwordHash      │  │  • severity, status          │ │
│  │  • createdAt         │  │  • location (2dsphere index) │ │
│  └──────────────────────┘  │  • reportedDate, symptoms    │ │
│                            │  • createdBy (ref: User)     │ │
│                            └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔑 Key Features

### 1. Authentication & Authorization 🔐
- **JWT-based** authentication
- **Bcrypt** password hashing (10 salt rounds)
- **Protected routes** for create/update/delete operations
- **Token expiration**: 1 hour
- **LocalStorage** session management

**Files:**
- `app_api/controllers/auth.js`
- `app_api/middleware/auth.js`
- `app_client/services/authService.js`

---

### 2. MongoDB Aggregation Pipeline 📊

**Endpoint:** `GET /api/cases/by-disease`

**Aggregation Query:**
```javascript
[
  {
    $group: {
      _id: '$diseaseName',
      totalCases: { $sum: 1 },
      activeCases: { $sum: { $cond: [{ $eq: ['$status', 'Active'] }, 1, 0] } },
      recoveredCases: { $sum: { $cond: [{ $eq: ['$status', 'Recovered'] }, 1, 0] } },
      fatalCases: { $sum: { $cond: [{ $eq: ['$status', 'Fatal'] }, 1, 0] } },
      criticalCases: { $sum: { $cond: [{ $eq: ['$severity', 'Critical'] }, 1, 0] } }
    }
  },
  { $sort: { totalCases: -1 } }
]
```

**Output:**
```json
[
  {
    "diseaseName": "COVID-19",
    "totalCases": 150,
    "activeCases": 45,
    "recoveredCases": 100,
    "fatalCases": 5,
    "criticalCases": 12
  },
  ...
]
```

**Display:** Dashboard table showing disease breakdown

**File:** `app_api/controllers/diseaseCases.js` → `casesByDisease()`

---

### 3. Geospatial Queries 🗺️

**Endpoint:** `GET /api/cases/nearby?lng=X&lat=Y&maxDistance=Z`

**Index:** 2dsphere on `location` field

**Query:**
```javascript
{
  location: {
    $near: {
      $geometry: {
        type: 'Point',
        coordinates: [longitude, latitude]
      },
      $maxDistance: 5000 // meters
    }
  }
}
```

**Features:**
- Find cases within specified radius
- Efficient spatial indexing
- Sorted by distance (nearest first)
- Supports any coordinate system

**Display:** Dashboard "Find Nearby Cases" section

**Files:**
- `app_api/models/diseaseCase.js` → Schema with geospatial index
- `app_api/controllers/diseaseCases.js` → `casesNearby()`

---

### 4. Real-time Trends Analysis 📈

**Endpoint:** `GET /api/cases/trends?days=30`

**Aggregation Query:**
```javascript
[
  { $match: { reportedDate: { $gte: startDate } } },
  {
    $group: {
      _id: {
        date: { $dateToString: { format: '%Y-%m-%d', date: '$reportedDate' } },
        disease: '$diseaseName'
      },
      count: { $sum: 1 }
    }
  },
  { $sort: { '_id.date': 1 } }
]
```

**Output:**
```json
[
  { "date": "2025-10-01", "disease": "COVID-19", "count": 5 },
  { "date": "2025-10-01", "disease": "Influenza", "count": 3 },
  { "date": "2025-10-02", "disease": "COVID-19", "count": 7 },
  ...
]
```

**Display:** Dashboard trends table with time filters (7/30/90 days)

**File:** `app_api/controllers/diseaseCases.js` → `casesTrends()`

---

## 📊 Database Schema

### DiseaseCases Collection

```javascript
{
  diseaseName: String,              // "COVID-19", "Influenza", etc.
  patientName: String,              // Patient identifier
  age: Number,                      // Patient age
  gender: String,                   // "Male", "Female", "Other"
  severity: String,                 // "Mild", "Moderate", "Severe", "Critical"
  status: String,                   // "Active", "Recovered", "Fatal"
  symptoms: [String],               // ["fever", "cough", "headache"]
  location: {                       // Geospatial data
    type: "Point",
    coordinates: [Number, Number]   // [longitude, latitude]
  },
  address: String,                  // Full address
  reportedDate: Date,               // When case was reported
  notes: String,                    // Additional information
  createdBy: ObjectId,              // Reference to User
  createdAt: Date                   // Timestamp
}
```

**Indexes:**
- `location: 2dsphere` → Geospatial queries
- `{ diseaseName: 1, reportedDate: -1 }` → Compound index for performance

---

## 🎨 User Interface

### Pages:

1. **Dashboard** (`#!/`)
   - Statistics cards (Total, Active, Recovered, Fatal)
   - Aggregation pipeline table (Cases by Disease)
   - Trends analysis with date filters
   - Geospatial search form

2. **Cases List** (`#!/cases`)
   - All disease cases in table format
   - Filter by disease, status, severity
   - Edit/Delete buttons (authenticated users)

3. **Add/Edit Case** (`#!/add-case`, `#!/edit-case/:id`)
   - Comprehensive form with all fields
   - Geospatial coordinates input
   - Validation and error handling

4. **Authentication** (`#!/signin`, `#!/register`)
   - Login form with JWT authentication
   - Registration with password hashing
   - User session management

---

## 🔄 Data Flow

### Creating a Disease Case:

```
User fills form → Angular Controller → diseaseCasesService
                                              ↓
                                    POST /api/cases + JWT Token
                                              ↓
                                    Express JWT Middleware
                                              ↓
                                    casesCreate Controller
                                              ↓
                                    Mongoose Model
                                              ↓
                                    MongoDB (with indexes)
                                              ↓
                                    Response → Angular → UI Update
```

### Viewing Aggregation:

```
Dashboard loads → diseaseCasesCtrl → loadDiseaseAggregation()
                                              ↓
                                    GET /api/cases/by-disease
                                              ↓
                                    casesByDisease Controller
                                              ↓
                                    MongoDB Aggregation Pipeline
                                              ↓
                                    Grouped Results → Angular → Table Display
```

---

## 🧪 Testing Scenarios

### Scenario 1: User Registration & Authentication
1. Register new user → stored in MongoDB with hashed password
2. Login → receive JWT token
3. Token stored in localStorage
4. Protected routes accessible

### Scenario 2: Create Disease Cases
1. Login required
2. Fill form with disease data
3. Include coordinates (lng, lat)
4. Submit → stored in MongoDB with geospatial index

### Scenario 3: View Aggregation
1. Navigate to Dashboard
2. See "Cases by Disease" table
3. Data grouped by disease name
4. Shows total, active, recovered, fatal counts

### Scenario 4: Geospatial Search
1. Enter coordinates on Dashboard
2. Set search radius (meters)
3. Click "Search Nearby Cases"
4. MongoDB uses 2dsphere index
5. Returns cases within radius

### Scenario 5: Trends Analysis
1. View "Recent Trends" on Dashboard
2. Toggle between 7/30/90 days
3. See disease progression over time
4. Aggregated by date and disease

---

## 📦 Dependencies

### Backend:
- `express` → Web framework
- `mongoose` → MongoDB ODM
- `bcrypt` → Password hashing
- `jsonwebtoken` → JWT authentication
- `dotenv` → Environment variables
- `cors` → Cross-origin requests
- `body-parser` → Parse request bodies

### Frontend:
- `angular@1.8.2` → Frontend framework
- `angular-route@1.8.2` → Client routing
- `bootstrap@5.3` → UI components

---

## 🚀 Quick Commands

```powershell
# Install dependencies
npm install

# Start MongoDB
net start MongoDB

# Run application
npm run dev-full

# Or use setup script
.\setup-and-run.ps1
```

---

## 📈 Expected Outcomes Verification

| Feature | How to Verify |
|---------|---------------|
| **MongoDB Storage** | Add cases via UI → Check MongoDB: `db.diseasecases.find()` |
| **Aggregation Pipeline** | View Dashboard → "Cases by Disease" table displays aggregated data |
| **Geospatial Features** | Use "Find Nearby Cases" → Returns cases within radius efficiently |
| **Real-time Trends** | View Dashboard → "Recent Trends" shows time-based analysis |
| **Authentication** | Login required for create/update/delete operations |

---

## 🎓 Learning Outcomes

After completing this project, you understand:

1. ✅ MongoDB **aggregation pipeline** for data analysis
2. ✅ MongoDB **geospatial queries** with 2dsphere indexes
3. ✅ **MEAN stack** architecture and integration
4. ✅ **JWT authentication** and authorization
5. ✅ **RESTful API** design patterns
6. ✅ **AngularJS** SPA development
7. ✅ **Real-time data trends** visualization

---

## 📞 Support

- Full Documentation: `README.md`
- Quick Start Guide: `QUICK_START.md`
- Folder Structure: `FOLDER_STRUCTURE.md`
- This Summary: `PROJECT_SUMMARY.md`

---

**Created:** October 29, 2025
**Tech Stack:** MongoDB, Express.js, AngularJS, Node.js (MEAN)
**Purpose:** Disease tracking with geospatial features and aggregation pipeline
