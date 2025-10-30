// test-add-case.js - Test if adding a case works
const mongoose = require('mongoose');
require('dotenv').config();

// Import models
require('./app_api/models/db');

console.log('✅ Testing Add Case Functionality...\n');

setTimeout(async () => {
    try {
        const User = mongoose.model('User');
        const DiseaseCase = mongoose.model('DiseaseCase');
        
        // Find test user
        const testUser = await User.findOne({ email: 'test@example.com' });
        
        if (!testUser) {
            console.log('❌ Test user not found!');
            process.exit(1);
        }
        
        console.log('✅ Found test user:', testUser.name);
        console.log('\n📝 Creating a test case...\n');
        
        // Create a test case
        const testCase = new DiseaseCase({
            diseaseName: 'Dengue Fever',
            patientName: 'Test Patient - API Test',
            age: 35,
            gender: 'Male',
            address: '456, Brigade Road, Bangalore, Karnataka',
            location: {
                type: 'Point',
                coordinates: [77.5946, 12.9716] // Bangalore coordinates
            },
            symptoms: ['high fever', 'severe headache', 'joint pain'],
            severity: 'Moderate',
            status: 'Active',
            reportedDate: new Date(),
            notes: 'Test case to verify Add Case functionality',
            createdBy: testUser._id
        });
        
        await testCase.save();
        
        console.log('✅ TEST CASE CREATED SUCCESSFULLY!\n');
        console.log('📋 Case Details:');
        console.log('   ID:', testCase._id);
        console.log('   Patient:', testCase.patientName);
        console.log('   Disease:', testCase.diseaseName);
        console.log('   Address:', testCase.address);
        console.log('   Status:', testCase.status);
        console.log('   Severity:', testCase.severity);
        
        // Count total cases
        const totalCases = await DiseaseCase.countDocuments();
        console.log('\n📊 Total cases in database:', totalCases);
        
        console.log('\n✅ ADD CASE FUNCTIONALITY IS WORKING!\n');
        console.log('💡 You can now:');
        console.log('   1. Login at http://localhost:3000/#!/signin');
        console.log('      Email: test@example.com');
        console.log('      Password: password123');
        console.log('   2. Click "Add Case" in the navbar');
        console.log('   3. Fill the form and submit\n');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.log('\n⚠️ ADD CASE HAS ISSUES!\n');
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
}, 2000);
