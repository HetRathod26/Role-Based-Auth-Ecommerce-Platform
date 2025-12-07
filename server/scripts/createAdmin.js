import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

// Load environment variables
dotenv.config({ path: '.env.server' });

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'luxeadmin@gmail.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
      process.exit(0);
    }

    // Create admin user
    const admin = new User({
      email: 'luxeadmin@gmail.com',
      password: 'luxeadmin',
      role: 'admin',
      firstName: 'Admin',
      lastName: 'LUXE',
      isVerified: true,
    });

    await admin.save();
    console.log('✅ Admin user created successfully');
    console.log('📧 Email: luxeadmin@gmail.com');
    console.log('🔑 Password: luxeadmin');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
