// create-test-user.js - Create a test user for login
const mongoose = require('mongoose');
require('dotenv').config();

// Import models
require('./app_api/models/db');

console.log('👤 Creating Test User...\n');

// Wait for MongoDB connection
setTimeout(async () => {
    try {
        const User = mongoose.model('User');
        
        // Check if test user already exists
        const existingUser = await User.findOne({ email: 'test@example.com' });
        
        if (existingUser) {
            console.log('✅ Test user already exists!\n');
            console.log('📧 Email: test@example.com');
            console.log('🔑 Password: password123\n');
        } else {
            // Create test user
            const testUser = new User({
                name: 'Test User',
                email: 'test@example.com'
            });
            
            await testUser.setPassword('password123');
            await testUser.save();
            
            console.log('✅ Test user created successfully!\n');
            console.log('📧 Email: test@example.com');
            console.log('🔑 Password: password123\n');
        }
        
        // Show all users
        const allUsers = await User.find({}, 'name email');
        console.log('================================================');
        console.log('📊 ALL USERS IN DATABASE:\n');
        
        if (allUsers.length === 0) {
            console.log('⚠️  No users found in database');
        } else {
            allUsers.forEach((user, idx) => {
                console.log(`${idx + 1}. ${user.name} (${user.email})`);
            });
        }
        
        console.log('\n================================================');
        console.log('\n💡 You can now login at http://localhost:3000/#!/signin');
        console.log('   Email: test@example.com');
        console.log('   Password: password123\n');
        
    } catch (error) {
        console.error('❌ Error creating test user:', error.message);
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
