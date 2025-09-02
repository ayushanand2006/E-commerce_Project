const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { UserSchema } = require('./Models/UserSchema');
require('dotenv').config();

async function createAdminUser() {
    try {
        // Connect to MongoDB
        await mongoose.connect('mongodb://127.0.0.1:27017/jwt');
        console.log('Connected to MongoDB');

        // Check if admin user already exists
        const existingAdmin = await UserSchema.findOne({ email: 'admin@quickmart.com' });
        if (existingAdmin) {
            console.log('Admin user already exists');
            console.log('Email: admin@quickmart.com');
            console.log('Password: admin123');
            return;
        }

        // Create admin user
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const adminUser = new UserSchema({
            firstName: 'Admin',
            lastName: 'User',
            email: 'admin@quickmart.com',
            password: hashedPassword,
            role: 'admin'
        });

        await adminUser.save();
        console.log('✅ Admin user created successfully!');
        console.log('📧 Email: admin@quickmart.com');
        console.log('🔑 Password: admin123');
        console.log('👤 Role: admin');

    } catch (error) {
        console.error('❌ Error creating admin user:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
}

createAdminUser();
