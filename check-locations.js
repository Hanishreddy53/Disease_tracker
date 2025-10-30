// check-locations.js - Check if cases have location coordinates
const mongoose = require('mongoose');
require('dotenv').config();

// Import models
require('./app_api/models/db');

console.log('📍 Checking Location Data in Database...\n');

setTimeout(async () => {
    try {
        const DiseaseCase = mongoose.model('DiseaseCase');
        
        // Count total cases
        const totalCases = await DiseaseCase.countDocuments();
        console.log(`📊 Total cases: ${totalCases}\n`);
        
        // Check cases with location data
        const casesWithLocation = await DiseaseCase.countDocuments({
            'location.coordinates': { $exists: true, $ne: null }
        });
        
        const casesWithoutLocation = totalCases - casesWithLocation;
        
        console.log('================================================');
        console.log('📍 LOCATION DATA STATUS:\n');
        console.log(`   ✅ Cases WITH location: ${casesWithLocation}`);
        console.log(`   ❌ Cases WITHOUT location: ${casesWithoutLocation}\n`);
        
        if (casesWithLocation > 0) {
            // Show sample cases with locations
            console.log('🗺️  Sample Cases with Locations:\n');
            const samples = await DiseaseCase.find({ 
                'location.coordinates': { $exists: true, $ne: null } 
            }).limit(10);
            
            samples.forEach((c, idx) => {
                console.log(`   ${idx + 1}. ${c.patientName} - ${c.diseaseName}`);
                console.log(`      Address: ${c.address}`);
                if (c.location && c.location.coordinates) {
                    console.log(`      Coordinates: [${c.location.coordinates[0]}, ${c.location.coordinates[1]}]`);
                    console.log(`      (Lng: ${c.location.coordinates[0]}, Lat: ${c.location.coordinates[1]})`);
                } else {
                    console.log(`      ❌ No coordinates!`);
                }
                console.log('');
            });
        }
        
        if (casesWithoutLocation > 0) {
            console.log('⚠️  WARNING: Some cases are missing location data!');
            console.log('\n💡 Solution: Run this command to reset data:');
            console.log('   node add-indian-patients.js\n');
        } else {
            console.log('✅ ALL CASES HAVE LOCATION DATA!\n');
            console.log('🎯 You can use these for geospatial search:');
            console.log('   Mumbai:    Lng: 72.8777,  Lat: 19.0760');
            console.log('   Bangalore: Lng: 77.5946,  Lat: 12.9716');
            console.log('   Delhi:     Lng: 77.1025,  Lat: 28.7041\n');
        }
        
        console.log('================================================\n');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await mongoose.connection.close();
        console.log('✅ Database connection closed\n');
        process.exit(0);
    }
}, 2000);

mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
});
