// add-indian-patients.js - Add 100 Indian Patient Disease Cases
const mongoose = require('mongoose');
require('dotenv').config();

// Import models
require('./app_api/models/db');

console.log('🇮🇳 Adding 100 Indian Patient Disease Cases...\n');

const diseases = ['COVID-19', 'Dengue Fever', 'Malaria', 'Typhoid', 'Tuberculosis', 'Chickenpox', 'Influenza', 'Chikungunya'];

const indianFirstNames = [
    'Raj', 'Priya', 'Amit', 'Neha', 'Rahul', 'Pooja', 'Arjun', 'Anjali', 'Vikram', 'Sneha',
    'Rohan', 'Divya', 'Karan', 'Isha', 'Aditya', 'Riya', 'Sanjay', 'Kavya', 'Nikhil', 'Aditi',
    'Suresh', 'Meera', 'Ajay', 'Deepika', 'Manish', 'Simran', 'Ramesh', 'Lakshmi', 'Krishna', 'Ananya',
    'Harish', 'Swati', 'Ashok', 'Shreya', 'Ravi', 'Preeti', 'Mohan', 'Nisha', 'Arun', 'Kritika'
];

const indianLastNames = [
    'Sharma', 'Verma', 'Gupta', 'Kumar', 'Singh', 'Patel', 'Reddy', 'Rao', 'Iyer', 'Nair',
    'Agarwal', 'Joshi', 'Desai', 'Mehta', 'Shah', 'Pillai', 'Menon', 'Kulkarni', 'Jain', 'Sethi',
    'Malhotra', 'Kapoor', 'Chopra', 'Bhatia', 'Arora', 'Bansal', 'Sinha', 'Das', 'Ghosh', 'Mukherjee',
    'Pandey', 'Mishra', 'Tiwari', 'Saxena', 'Srivastava', 'Chauhan', 'Thakur', 'Bhatt', 'Yadav', 'Trivedi'
];

const genders = ['Male', 'Female'];
const severities = ['Mild', 'Moderate', 'Severe', 'Critical'];
const statuses = ['Active', 'Recovered', 'Fatal'];

const indianCities = [
    'Mumbai, Maharashtra',
    'Delhi, NCR',
    'Bangalore, Karnataka',
    'Hyderabad, Telangana',
    'Chennai, Tamil Nadu',
    'Kolkata, West Bengal',
    'Pune, Maharashtra',
    'Ahmedabad, Gujarat',
    'Jaipur, Rajasthan',
    'Lucknow, Uttar Pradesh'
];

const streets = [
    'MG Road', 'Nehru Nagar', 'Gandhi Street', 'Rajpath', 'Park Street', 
    'Brigade Road', 'Commercial Street', 'Anna Salai', 'Linking Road', 'FC Road',
    'Sardar Patel Marg', 'Residency Road', 'Mall Road', 'Station Road', 'Main Road',
    'Civil Lines', 'Connaught Place', 'Banjara Hills', 'Jubilee Hills', 'Nungambakkam'
];

// Major Indian city coordinates
const cityCoordinates = {
    'Mumbai, Maharashtra': { baseLng: 72.8777, baseLat: 19.0760 },
    'Delhi, NCR': { baseLng: 77.1025, baseLat: 28.7041 },
    'Bangalore, Karnataka': { baseLng: 77.5946, baseLat: 12.9716 },
    'Hyderabad, Telangana': { baseLng: 78.4867, baseLat: 17.3850 },
    'Chennai, Tamil Nadu': { baseLng: 80.2707, baseLat: 13.0827 },
    'Kolkata, West Bengal': { baseLng: 88.3639, baseLat: 22.5726 },
    'Pune, Maharashtra': { baseLng: 73.8567, baseLat: 18.5204 },
    'Ahmedabad, Gujarat': { baseLng: 72.5714, baseLat: 23.0225 },
    'Jaipur, Rajasthan': { baseLng: 75.7873, baseLat: 26.9124 },
    'Lucknow, Uttar Pradesh': { baseLng: 80.9462, baseLat: 26.8467 }
};

const symptomsByDisease = {
    'COVID-19': ['fever', 'dry cough', 'fatigue', 'loss of taste', 'loss of smell', 'breathing difficulty', 'body ache'],
    'Dengue Fever': ['high fever', 'severe headache', 'joint pain', 'muscle pain', 'rash', 'bleeding gums', 'nausea'],
    'Malaria': ['high fever', 'chills', 'sweating', 'headache', 'nausea', 'vomiting', 'fatigue'],
    'Typhoid': ['prolonged fever', 'weakness', 'abdominal pain', 'headache', 'loss of appetite', 'constipation'],
    'Tuberculosis': ['chronic cough', 'chest pain', 'coughing blood', 'weight loss', 'night sweats', 'fever', 'fatigue'],
    'Chickenpox': ['itchy rash', 'fever', 'tiredness', 'loss of appetite', 'headache', 'red spots'],
    'Influenza': ['fever', 'body ache', 'sore throat', 'headache', 'cough', 'runny nose', 'fatigue'],
    'Chikungunya': ['sudden fever', 'severe joint pain', 'muscle pain', 'headache', 'nausea', 'fatigue', 'rash']
};

// Generate random number in range
const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate random date in the last 90 days
const randomDate = () => {
    const days = random(0, 90);
    return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
};

// Generate random coordinates near a base location (within ~10km)
const randomCoordinates = (baseLng, baseLat) => {
    const variance = 0.08; // Approx 8-10km variance
    return [
        baseLng + (Math.random() - 0.5) * variance,
        baseLat + (Math.random() - 0.5) * variance
    ];
};

// Generate 100 Indian patient cases
const generateIndianCases = () => {
    const cases = [];
    
    for (let i = 1; i <= 100; i++) {
        const disease = diseases[random(0, diseases.length - 1)];
        const firstName = indianFirstNames[random(0, indianFirstNames.length - 1)];
        const lastName = indianLastNames[random(0, indianLastNames.length - 1)];
        const city = indianCities[random(0, indianCities.length - 1)];
        const street = streets[random(0, streets.length - 1)];
        const cityCoords = cityCoordinates[city];
        
        // Select random symptoms for this disease
        const diseaseSymptoms = symptomsByDisease[disease];
        const numSymptoms = random(2, Math.min(5, diseaseSymptoms.length));
        const selectedSymptoms = [];
        const shuffled = [...diseaseSymptoms].sort(() => 0.5 - Math.random());
        for (let j = 0; j < numSymptoms; j++) {
            selectedSymptoms.push(shuffled[j]);
        }
        
        const caseData = {
            diseaseName: disease,
            patientName: `${firstName} ${lastName}`,
            age: random(8, 75),
            gender: genders[random(0, genders.length - 1)],
            address: `${random(1, 999)}/${random(1, 50)}, ${street}, ${city}`,
            location: {
                type: 'Point',
                coordinates: randomCoordinates(cityCoords.baseLng, cityCoords.baseLat)
            },
            symptoms: selectedSymptoms,
            severity: severities[random(0, severities.length - 1)],
            status: statuses[random(0, statuses.length - 1)],
            reportedDate: randomDate(),
            notes: `Patient ID: IND${i.toString().padStart(3, '0')} - ${disease} case reported in ${city.split(',')[0]}`
        };
        
        cases.push(caseData);
    }
    
    return cases;
};

// Wait for MongoDB connection
setTimeout(async () => {
    try {
        const DiseaseCase = mongoose.model('DiseaseCase');
        
        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await DiseaseCase.deleteMany({});
        console.log('✅ Database cleared\n');
        
        // Generate 100 Indian cases
        console.log('🔄 Generating 100 Indian patient disease cases...\n');
        const cases = generateIndianCases();
        
        console.log('💾 Inserting cases into database...\n');
        const result = await DiseaseCase.insertMany(cases);
        
        console.log(`✅ Successfully added ${result.length} Indian patient cases!\n`);
        
        // Show detailed summary
        console.log('================================================');
        console.log('📊 DETAILED SUMMARY\n');
        
        // Total cases
        const totalCases = await DiseaseCase.countDocuments();
        console.log(`📈 Total Cases in Database: ${totalCases}\n`);
        
        // By Disease
        console.log('🦠 Cases by Disease:');
        const byDisease = await DiseaseCase.aggregate([
            { $group: { _id: '$diseaseName', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        byDisease.forEach(item => {
            console.log(`   - ${item._id}: ${item.count} cases`);
        });
        
        // By Status
        console.log('\n📊 Cases by Status:');
        const byStatus = await DiseaseCase.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        byStatus.forEach(item => {
            const icon = item._id === 'Active' ? '🔴' : item._id === 'Recovered' ? '🟢' : '⚫';
            console.log(`   ${icon} ${item._id}: ${item.count} cases`);
        });
        
        // By Severity
        console.log('\n⚠️  Cases by Severity:');
        const bySeverity = await DiseaseCase.aggregate([
            { $group: { _id: '$severity', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        bySeverity.forEach(item => {
            const icon = item._id === 'Critical' ? '🚨' : 
                        item._id === 'Severe' ? '⚠️' : 
                        item._id === 'Moderate' ? '📊' : '✅';
            console.log(`   ${icon} ${item._id}: ${item.count} cases`);
        });
        
        // By City
        console.log('\n🏙️  Cases by City:');
        const byCity = await DiseaseCase.aggregate([
            { 
                $project: { 
                    city: { 
                        $arrayElemAt: [
                            { $split: ['$address', ','] }, 
                            -1
                        ] 
                    } 
                } 
            },
            { $group: { _id: '$city', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        byCity.forEach(item => {
            console.log(`   - ${item._id.trim()}: ${item.count} cases`);
        });
        
        // Sample patients
        console.log('\n👥 Sample Indian Patients:');
        const samples = await DiseaseCase.find().limit(5);
        samples.forEach((patient, idx) => {
            console.log(`   ${idx + 1}. ${patient.patientName} - ${patient.diseaseName} (${patient.status}, ${patient.severity})`);
            console.log(`      ${patient.address}`);
        });
        
        console.log('\n================================================');
        console.log('\n✅ Indian patient database populated successfully!');
        console.log('\n🌐 Now open http://localhost:3000 and explore:');
        console.log('   1. Dashboard - See aggregation and trends');
        console.log('   2. Cases - Filter through 100 Indian patient cases');
        console.log('   3. Geospatial Search - Try these coordinates:');
        console.log('      • Mumbai: Lng 72.8777, Lat 19.0760');
        console.log('      • Delhi: Lng 77.1025, Lat 28.7041');
        console.log('      • Bangalore: Lng 77.5946, Lat 12.9716');
        console.log('   4. Filter by Indian cities and diseases\n');
        
    } catch (error) {
        console.error('❌ Error adding Indian patient cases:', error.message);
        console.error('\nFull error:', error);
    } finally {
        await mongoose.connection.close();
        console.log('✅ Database connection closed\n');
        process.exit(0);
    }
}, 2000);

// Error handling
mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
});
