
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

async function resetAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL.toLowerCase();
    const admin = await Admin.findOne({ email });

    if (!admin) {
      console.log('Admin account not found.');
      return;
    }

    admin.password = process.env.ADMIN_PASSWORD;
    await admin.save();

    console.log('Admin password updated successfully!');
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

resetAdmin();
