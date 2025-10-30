// check-database.js - Quick database verification
const mongoose = require('mongoose');
require('dotenv').config();

// Import models
require('./app_api/models/db');

console.log('🔍 Checking Database...\n');

setTimeout(async () => {
    try {
        const User = mongoose.model('User');
        const DiseaseCase = mongoose.model('DiseaseCase');
        
        // Count users
        const userCount = await User.countDocuments();
        console.log('👥 USERS:');
        console.log(`   Total: ${userCount}`);
        
        if (userCount > 0) {
            const users = await User.find({}, 'name email');
            users.forEach((user, idx) => {
                console.log(`   ${idx + 1}. ${user.name} (${user.email})`);
            });
        }
        
        console.log('\n================================================\n');
        
        // Count disease cases
        const caseCount = await DiseaseCase.countDocuments();
        console.log('🦠 DISEASE CASES:');
        console.log(`   Total: ${caseCount}`);
        
        if (caseCount > 0) {
            // By status
            const byStatus = await DiseaseCase.aggregate([
                { $group: { _id: '$status', count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]);
            console.log('\n   By Status:');
            byStatus.forEach(item => {
                const icon = item._id === 'Active' ? '🔴' : item._id === 'Recovered' ? '🟢' : '⚫';
                console.log(`   ${icon} ${item._id}: ${item.count}`);
            });
            
            // By disease
            const byDisease = await DiseaseCase.aggregate([
                { $group: { _id: '$diseaseName', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 5 }
            ]);
            console.log('\n   Top 5 Diseases:');
            byDisease.forEach(item => {
                console.log(`   - ${item._id}: ${item.count} cases`);
            });
            
            // Sample patients
            const samples = await DiseaseCase.find().limit(3);
            console.log('\n   Sample Cases:');
            samples.forEach((patient, idx) => {
                console.log(`   ${idx + 1}. ${patient.patientName} - ${patient.diseaseName}`);
                console.log(`      ${patient.address}`);
            });
        }
        
        console.log('\n================================================\n');
        
        if (userCount > 0 && caseCount > 0) {
            console.log('✅ DATABASE IS POPULATED!\n');
            console.log('🔐 Login Credentials:');
            console.log('   Email: test@example.com');
            console.log('   Password: password123\n');
            console.log('   OR');
            console.log('   Email: 23eg107c53@anurag.edu.in');
            console.log('   Password: <your password>\n');
        } else {
            console.log('⚠️  WARNING: Database is missing data!');
            if (userCount === 0) console.log('   - No users found');
            if (caseCount === 0) console.log('   - No disease cases found');
        }
        
    } catch (error) {
        console.error('❌ Error checking database:', error.message);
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
