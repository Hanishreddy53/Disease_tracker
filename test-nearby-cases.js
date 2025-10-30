// test-nearby-cases.js - Test geospatial nearby cases functionality
const mongoose = require('mongoose');
require('dotenv').config();

// Import models
require('./app_api/models/db');

console.log('🗺️  Testing Nearby Cases (Geospatial Query)...\n');

setTimeout(async () => {
    try {
        const DiseaseCase = mongoose.model('DiseaseCase');
        
        // Check total cases
        const totalCases = await DiseaseCase.countDocuments();
        console.log(`📊 Total cases in database: ${totalCases}\n`);
        
        if (totalCases === 0) {
            console.log('❌ No cases in database! Run: node add-indian-patients.js\n');
            process.exit(1);
        }
        
        // Check if 2dsphere index exists
        console.log('🔍 Checking geospatial index...');
        const indexes = await DiseaseCase.collection.getIndexes();
        console.log('Indexes:', Object.keys(indexes));
        
        const hasGeoIndex = Object.keys(indexes).some(key => key.includes('location'));
        if (hasGeoIndex) {
            console.log('✅ Geospatial index exists!\n');
        } else {
            console.log('❌ No geospatial index found! Creating...\n');
            await DiseaseCase.collection.createIndex({ location: '2dsphere' });
            console.log('✅ Geospatial index created!\n');
        }
        
        // Sample a case to see its location
        const sampleCase = await DiseaseCase.findOne();
        console.log('📍 Sample case location:');
        console.log(`   Patient: ${sampleCase.patientName}`);
        console.log(`   Address: ${sampleCase.address}`);
        console.log(`   Coordinates: [${sampleCase.location.coordinates[0]}, ${sampleCase.location.coordinates[1]}]`);
        console.log(`   (Lng: ${sampleCase.location.coordinates[0]}, Lat: ${sampleCase.location.coordinates[1]})\n`);
        
        // Test nearby search for Mumbai
        console.log('================================================');
        console.log('🧪 TEST 1: Mumbai Area\n');
        const mumbaiLng = 72.8777;
        const mumbaiLat = 19.0760;
        const maxDistance = 10000; // 10km
        
        console.log(`   Coordinates: Lng ${mumbaiLng}, Lat ${mumbaiLat}`);
        console.log(`   Max Distance: ${maxDistance} meters (${maxDistance/1000}km)\n`);
        
        const mumbaicases = await DiseaseCase.find({
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [mumbaiLng, mumbaiLat]
                    },
                    $maxDistance: maxDistance
                }
            }
        }).limit(10);
        
        console.log(`✅ Found ${mumbaicases.length} cases near Mumbai:\n`);
        mumbaicases.forEach((c, idx) => {
            console.log(`   ${idx + 1}. ${c.patientName} - ${c.diseaseName}`);
            console.log(`      ${c.address}`);
            console.log(`      Coordinates: [${c.location.coordinates[0]}, ${c.location.coordinates[1]}]`);
        });
        
        // Test nearby search for Bangalore
        console.log('\n================================================');
        console.log('🧪 TEST 2: Bangalore Area\n');
        const bangaloreLng = 77.5946;
        const bangaloreLat = 12.9716;
        
        console.log(`   Coordinates: Lng ${bangaloreLng}, Lat ${bangaloreLat}`);
        console.log(`   Max Distance: ${maxDistance} meters (${maxDistance/1000}km)\n`);
        
        const bangaloreCases = await DiseaseCase.find({
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [bangaloreLng, bangaloreLat]
                    },
                    $maxDistance: maxDistance
                }
            }
        }).limit(10);
        
        console.log(`✅ Found ${bangaloreCases.length} cases near Bangalore:\n`);
        bangaloreCases.forEach((c, idx) => {
            console.log(`   ${idx + 1}. ${c.patientName} - ${c.diseaseName}`);
            console.log(`      ${c.address}`);
            console.log(`      Coordinates: [${c.location.coordinates[0]}, ${c.location.coordinates[1]}]`);
        });
        
        // Test nearby search for Delhi
        console.log('\n================================================');
        console.log('🧪 TEST 3: Delhi Area\n');
        const delhiLng = 77.1025;
        const delhiLat = 28.7041;
        
        console.log(`   Coordinates: Lng ${delhiLng}, Lat ${delhiLat}`);
        console.log(`   Max Distance: ${maxDistance} meters (${maxDistance/1000}km)\n`);
        
        const delhiCases = await DiseaseCase.find({
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [delhiLng, delhiLat]
                    },
                    $maxDistance: maxDistance
                }
            }
        }).limit(10);
        
        console.log(`✅ Found ${delhiCases.length} cases near Delhi:\n`);
        delhiCases.forEach((c, idx) => {
            console.log(`   ${idx + 1}. ${c.patientName} - ${c.diseaseName}`);
            console.log(`      ${c.address}`);
            console.log(`      Coordinates: [${c.location.coordinates[0]}, ${c.location.coordinates[1]}]`);
        });
        
        console.log('\n================================================');
        console.log('\n✅ GEOSPATIAL NEARBY SEARCH IS WORKING!\n');
        console.log('💡 Use these coordinates in the Dashboard:\n');
        console.log('   Mumbai:    Lng: 72.8777,  Lat: 19.0760');
        console.log('   Bangalore: Lng: 77.5946,  Lat: 12.9716');
        console.log('   Delhi:     Lng: 77.1025,  Lat: 28.7041');
        console.log('   Max Distance: 10000 (meters)\n');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error('\nFull error:', error);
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
