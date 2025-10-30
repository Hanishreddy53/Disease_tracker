# Community Disease Tracker - MEAN Stack Application

**Project Title:** How can MongoDB track trends in community disease data efficiently?

## Overview

This is a full-stack MEAN (MongoDB, Express, Angular, Node.js) application for tracking community disease data with real-time trends analysis. The application demonstrates:

- **MongoDB Aggregation Pipeline** for displaying total cases by disease name
- **Geospatial Features** for tracking nearby cases efficiently using MongoDB's 2dsphere indexes
- **Real-time Data Trends** visualization
- **JWT Authentication & Authorization** for secure data management
- **RESTful API** architecture

## Features

### 🔐 Authentication & Authorization
- User registration and login with JWT tokens
- Password hashing with bcrypt
- Protected routes requiring authentication
- Session management with localStorage

### 📊 Data Analytics
- **Aggregation Pipeline**: Total cases grouped by disease name with status breakdown
- **Trends Analysis**: Time-based trends showing disease progression over days
- **Statistics Dashboard**: Real-time counts of active, recovered, and fatal cases
- **Severity Tracking**: Monitor critical cases across all diseases

### 🗺️ Geospatial Features
- Store location data with longitude/latitude coordinates
- MongoDB 2dsphere geospatial indexing
- Find nearby cases within specified radius
- Efficient location-based queries

### 📝 CRUD Operations
- Create, Read, Update, Delete disease cases
- Filter cases by disease name, status, and severity
- Detailed case information with patient demographics

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with geospatial support
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing

### Frontend
- **AngularJS (1.8.2)** - Frontend framework
- **Bootstrap 5** - UI components and styling
- **Angular Route** - Client-side routing

## Project Structure

```
community-disease-tracker/
├── app.js                              # Main application entry point
├── package.json                        # Dependencies and scripts
├── .env                                # Environment variables
│
├── app_api/                            # Backend API
│   ├── models/
│   │   ├── db.js                       # Database connection
│   │   ├── user.js                     # User schema with authentication
│   │   └── diseaseCase.js              # Disease case schema with geospatial
│   │
│   ├── controllers/
│   │   ├── auth.js                     # Authentication logic
│   │   └── diseaseCases.js             # Disease cases CRUD + aggregation
│   │
│   ├── middleware/
│   │   └── auth.js                     # JWT verification middleware
│   │
│   └── routes/
│       ├── auth.js                     # Authentication routes
│       └── index.js                    # Main API routes
│
└── app_client/                         # Frontend Application
    ├── index.html                      # Main HTML file
    ├── app.js                          # Angular app configuration
    │
    ├── services/
    │   ├── authService.js              # Authentication service
    │   └── diseaseCasesService.js      # Disease cases API service
    │
    ├── controllers/
    │   ├── authCtrl.js                 # Auth controller
    │   ├── diseaseCasesCtrl.js         # Cases list & dashboard controller
    │   └── caseFormCtrl.js             # Case form controller
    │
    ├── views/
    │   ├── signin.html                 # Login page
    │   ├── register.html               # Registration page
    │   ├── dashboard.html              # Analytics dashboard
    │   ├── cases-list.html             # Cases listing
    │   └── case-form.html              # Add/Edit case form
    │
    └── styles/
        └── main.css                    # Custom styles
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Step 1: Install Dependencies

```powershell
npm install
```

This will install:
- express
- mongoose
- bcrypt
- jsonwebtoken
- dotenv
- cors
- body-parser
- nodemon (dev dependency)

### Step 2: Configure Environment Variables

The `.env` file is already created with default settings:

```
JWT_SECRET=my_super_secret_disease_tracker_key
MONGODB_URI=mongodb://localhost:27017/disease-tracker
PORT=3000
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

### Step 3: Start MongoDB

Make sure MongoDB is running on your system:

```powershell
# Windows - if MongoDB is installed as a service
net start MongoDB

# Or start manually
mongod
```

### Step 4: Run the Application

```powershell
npm run dev-full
```

The application will start on `http://localhost:3000`

## Usage Guide

### 1. Register a New User

1. Navigate to `http://localhost:3000/#!/register`
2. Fill in:
   - Full Name
   - Email Address
   - Password
3. Click "Register"
4. You'll be redirected to the login page

### 2. Login

1. Go to `http://localhost:3000/#!/signin`
2. Enter your email and password
3. Click "Login"
4. You'll be redirected to the dashboard

### 3. View Dashboard (Aggregation & Trends)

The dashboard displays:
- **Total Statistics**: Total, active, recovered, and fatal cases
- **Cases by Disease**: Aggregation pipeline showing breakdown by disease
- **Recent Trends**: Time-based analysis of disease progression
- **Geospatial Search**: Find nearby cases by coordinates

### 4. Add a Disease Case

1. Click "Add Case" in the navigation (requires login)
2. Fill in the form:
   - Disease Name (e.g., COVID-19, Influenza, Malaria)
   - Patient Name
   - Age & Gender
   - Severity (Mild, Moderate, Severe, Critical)
   - Status (Active, Recovered, Fatal)
   - Address
   - **Longitude & Latitude** (for geospatial tracking)
   - Symptoms (comma-separated)
   - Notes
3. Click "Submit Case"

**Finding Coordinates:**
- Use https://www.latlong.net/ to find longitude and latitude
- Example: New York City = Longitude: -73.935242, Latitude: 40.730610

### 5. View All Cases

1. Navigate to "Cases" in the menu
2. Filter by:
   - Disease Name
   - Status
   - Severity
3. Edit or delete cases (requires authentication)

### 6. Find Nearby Cases (Geospatial Query)

On the dashboard:
1. Enter longitude and latitude coordinates
2. Set maximum distance in meters (default: 5000m = 5km)
3. Click "Search Nearby Cases"
4. View all cases within the specified radius

### 7. Logout

Click "Logout" in the navigation to clear your session.

## API Endpoints

### Authentication (Public)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and receive JWT token

### Disease Cases (Public Read)
- `GET /api/cases` - Get all cases (with optional filters)
- `GET /api/cases/:caseid` - Get single case
- `GET /api/cases/stats` - Get statistics
- `GET /api/cases/by-disease` - **Aggregation pipeline** for disease breakdown
- `GET /api/cases/trends?days=30` - Get trends over time
- `GET /api/cases/nearby?lng=X&lat=Y&maxDistance=Z` - **Geospatial query** for nearby cases

### Disease Cases (Protected - Requires JWT)
- `POST /api/cases` - Create new case
- `PUT /api/cases/:caseid` - Update case
- `DELETE /api/cases/:caseid` - Delete case

## Testing the Application

### Test 1: Authentication System

```powershell
# Register a user
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d '{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"password\":\"password123\"}'

# Login
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{\"email\":\"john@example.com\",\"password\":\"password123\"}'
```

### Test 2: Create Disease Cases

Use the web interface or API to create multiple cases with different diseases and locations.

### Test 3: Aggregation Pipeline

Visit the dashboard to see the "Cases by Disease" table, which uses MongoDB's aggregation pipeline:

```javascript
db.diseasecases.aggregate([
  {
    $group: {
      _id: '$diseaseName',
      totalCases: { $sum: 1 },
      activeCases: { $sum: { $cond: [{ $eq: ['$status', 'Active'] }, 1, 0] } },
      recoveredCases: { $sum: { $cond: [{ $eq: ['$status', 'Recovered'] }, 1, 0] } },
      fatalCases: { $sum: { $cond: [{ $eq: ['$status', 'Fatal'] }, 1, 0] } }
    }
  }
])
```

### Test 4: Geospatial Queries

1. Add cases with different coordinates
2. Use the "Find Nearby Cases" feature on the dashboard
3. MongoDB uses 2dsphere index for efficient geospatial queries:

```javascript
db.diseasecases.find({
  location: {
    $near: {
      $geometry: { type: 'Point', coordinates: [lng, lat] },
      $maxDistance: 5000
    }
  }
})
```

### Test 5: Trends Analysis

View the "Recent Trends" section on the dashboard to see time-based disease progression.

## MongoDB Indexes

The application automatically creates the following indexes:

1. **Geospatial Index**: `location: '2dsphere'` for efficient nearby queries
2. **Compound Index**: `{ diseaseName: 1, reportedDate: -1 }` for better query performance
3. **Unique Index**: `email` on User model

## Security Features

- Passwords hashed with bcrypt (salt rounds: 10)
- JWT tokens expire after 1 hour
- Protected routes require valid JWT token
- Authorization header validation
- Environment variables for sensitive data

## Sample Data

For testing, you can add sample cases for diseases like:
- COVID-19
- Influenza
- Malaria
- Dengue Fever
- Tuberculosis

With varying:
- Severities (Mild, Moderate, Severe, Critical)
- Statuses (Active, Recovered, Fatal)
- Locations across your city/region

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution:** Make sure MongoDB is running on port 27017

### JWT Token Error
```
Invalid or expired token
```
**Solution:** Login again to get a new token

### Geospatial Query Not Working
```
Unable to find index for $geoNear query
```
**Solution:** Restart the application to ensure indexes are created

## Expected Outcomes ✅

This application successfully demonstrates:

1. ✅ **Storing community disease data in MongoDB** with comprehensive schema
2. ✅ **Aggregation pipeline displaying total cases by disease name** with detailed breakdown
3. ✅ **Geospatial features enabling tracking of nearby cases efficiently** using 2dsphere indexes
4. ✅ **Real-time data trends using the MEAN stack** with dynamic dashboard
5. ✅ **JWT authentication and authorization** for secure data management

## Future Enhancements

- Real-time updates using WebSockets
- Data visualization with charts (Chart.js, D3.js)
- Export data to CSV/PDF
- Email notifications for new cases
- Mobile responsive design improvements
- Advanced filtering and search
- User roles (Admin, Health Worker, Viewer)

## License

This project is created for educational purposes.

---

**Created for:** WPM Lab - Week 11
**Topic:** MongoDB Disease Tracking with Geospatial Features & MEAN Stack
