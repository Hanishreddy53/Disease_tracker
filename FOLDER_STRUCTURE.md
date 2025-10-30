# Complete Folder Structure

```
wpm-lab/
│
├── app.js                                  # Main Express application entry point
├── package.json                            # NPM dependencies and scripts
├── .env                                    # Environment variables (JWT_SECRET, MongoDB URI)
├── .gitignore                              # Git ignore file
├── README.md                               # Complete documentation
├── QUICK_START.md                          # Quick start guide
├── setup-and-run.ps1                       # PowerShell setup script
│
├── app_api/                                # Backend API (Node.js + Express)
│   │
│   ├── models/                             # MongoDB/Mongoose Models
│   │   ├── db.js                           # Database connection configuration
│   │   ├── user.js                         # User model with authentication methods
│   │   └── diseaseCase.js                  # Disease case model with geospatial schema
│   │
│   ├── controllers/                        # Business Logic Controllers
│   │   ├── auth.js                         # Authentication (register, login)
│   │   └── diseaseCases.js                 # Disease cases CRUD + aggregation + geospatial
│   │
│   ├── middleware/                         # Express Middleware
│   │   └── auth.js                         # JWT verification middleware
│   │
│   └── routes/                             # API Route Definitions
│       ├── auth.js                         # Authentication routes
│       └── index.js                        # Main API router (combines all routes)
│
└── app_client/                             # Frontend (AngularJS SPA)
    │
    ├── index.html                          # Main HTML template
    ├── app.js                              # Angular app configuration & routing
    │
    ├── services/                           # Angular Services (API communication)
    │   ├── authService.js                  # Authentication service (login, register, token)
    │   └── diseaseCasesService.js          # Disease cases API service
    │
    ├── controllers/                        # Angular Controllers (UI logic)
    │   ├── authCtrl.js                     # Authentication controller
    │   ├── diseaseCasesCtrl.js             # Cases list & dashboard controller
    │   └── caseFormCtrl.js                 # Add/Edit case form controller
    │
    ├── views/                              # HTML Templates (Angular views)
    │   ├── signin.html                     # Sign in page
    │   ├── register.html                   # User registration page
    │   ├── dashboard.html                  # Analytics dashboard (stats, aggregation, trends)
    │   ├── cases-list.html                 # All cases listing with filters
    │   └── case-form.html                  # Add/Edit case form
    │
    └── styles/                             # CSS Stylesheets
        └── main.css                        # Custom application styles
```

## Files Created: 27

### Backend Files (11)
1. `app.js` - Main server
2. `app_api/models/db.js` - Database connection
3. `app_api/models/user.js` - User schema
4. `app_api/models/diseaseCase.js` - Disease case schema with geospatial
5. `app_api/controllers/auth.js` - Authentication logic
6. `app_api/controllers/diseaseCases.js` - CRUD + aggregation + geospatial
7. `app_api/middleware/auth.js` - JWT middleware
8. `app_api/routes/auth.js` - Auth routes
9. `app_api/routes/index.js` - Main routes
10. `package.json` - Dependencies
11. `.env` - Environment config

### Frontend Files (11)
12. `app_client/index.html` - Main HTML
13. `app_client/app.js` - Angular configuration
14. `app_client/services/authService.js` - Auth service
15. `app_client/services/diseaseCasesService.js` - Cases service
16. `app_client/controllers/authCtrl.js` - Auth controller
17. `app_client/controllers/diseaseCasesCtrl.js` - Cases controller
18. `app_client/controllers/caseFormCtrl.js` - Form controller
19. `app_client/views/signin.html` - Sign in view
20. `app_client/views/register.html` - Register view
21. `app_client/views/dashboard.html` - Dashboard view
22. `app_client/views/cases-list.html` - Cases list view
23. `app_client/views/case-form.html` - Form view
24. `app_client/styles/main.css` - Custom styles

### Documentation & Setup Files (5)
25. `README.md` - Complete documentation
26. `QUICK_START.md` - Quick start guide
27. `setup-and-run.ps1` - Setup script
28. `.gitignore` - Git ignore
29. `FOLDER_STRUCTURE.md` - This file

## Key Features Implemented

### 1. MongoDB Geospatial Features ✅
- **File:** `app_api/models/diseaseCase.js`
- 2dsphere index on location field
- Coordinates stored as [longitude, latitude]
- Efficient nearby case queries

### 2. Aggregation Pipeline ✅
- **File:** `app_api/controllers/diseaseCases.js`
- `casesByDisease()` function
- Groups cases by disease name
- Calculates totals, active, recovered, fatal counts

### 3. Real-time Trends ✅
- **File:** `app_api/controllers/diseaseCases.js`
- `casesTrends()` function
- Time-based aggregation
- Customizable date ranges

### 4. Authentication & Authorization ✅
- **Files:** `app_api/controllers/auth.js`, `app_api/middleware/auth.js`
- JWT-based authentication
- Bcrypt password hashing
- Protected routes for CRUD operations

### 5. MEAN Stack Integration ✅
- **MongoDB:** Data storage with indexes
- **Express:** RESTful API
- **AngularJS:** Single Page Application
- **Node.js:** Server runtime

## API Endpoints

### Public Endpoints
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/cases` - List all cases
- `GET /api/cases/stats` - Get statistics
- `GET /api/cases/by-disease` - **Aggregation pipeline**
- `GET /api/cases/trends` - **Time-based trends**
- `GET /api/cases/nearby` - **Geospatial query**

### Protected Endpoints (Require JWT)
- `POST /api/cases` - Create case
- `PUT /api/cases/:caseid` - Update case
- `DELETE /api/cases/:caseid` - Delete case

## Angular Routes

- `#!/` - Dashboard (stats, aggregation, trends, geospatial)
- `#!/cases` - Cases list
- `#!/add-case` - Add new case
- `#!/edit-case/:caseid` - Edit case
- `#!/signin` - Sign in
- `#!/register` - Register

## Database Collections

### Users Collection
```javascript
{
  name: String,
  email: String (unique),
  passwordHash: String,
  createdAt: Date
}
```

### DiseaseCases Collection
```javascript
{
  diseaseName: String (indexed),
  patientName: String,
  age: Number,
  gender: String,
  severity: String,
  status: String,
  symptoms: [String],
  location: {
    type: "Point",
    coordinates: [Number, Number] // [lng, lat] - 2dsphere indexed
  },
  address: String,
  reportedDate: Date,
  notes: String,
  createdBy: ObjectId (ref: User)
}
```

## Technologies Used

### Backend
- Node.js v14+
- Express.js v4.18
- MongoDB v4.4+
- Mongoose v7.0
- JWT (jsonwebtoken v9.0)
- bcrypt v5.1
- dotenv v16.0
- cors v2.8
- body-parser v1.20

### Frontend
- AngularJS v1.8.2
- Angular Route v1.8.2
- Bootstrap v5.3
- Vanilla JavaScript

## Next Steps

1. Install dependencies: `npm install`
2. Start MongoDB: `net start MongoDB`
3. Run application: `npm run dev-full`
4. Open browser: `http://localhost:3000`
5. Register a user
6. Add disease cases
7. Test aggregation pipeline (dashboard)
8. Test geospatial queries (dashboard)
9. View trends analysis (dashboard)

---

**Project Created:** October 29, 2025
**Purpose:** Demonstrate MongoDB geospatial features and aggregation pipeline for disease tracking using MEAN stack
