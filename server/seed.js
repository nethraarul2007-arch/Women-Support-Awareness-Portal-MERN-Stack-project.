// Run using: npm run seed
// Creates or updates the admin account and adds sample resources.

require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Resource = require('./models/Resource');

const resources = [
  {
    title: 'Protection of Women from Domestic Violence Act, 2005',
    category: "Women's Rights",
    description: 'A law that provides protection and legal remedies for women facing domestic violence.',
    contactNumber: '',
    websiteLink: 'https://wcd.gov.in'
  },
  {
    title: 'Maternity Benefit Act, 1961',
    category: "Women's Rights",
    description: 'Provides maternity-related benefits and protections to eligible working women. Check the official labour ministry website for current rules.',
    contactNumber: '',
    websiteLink: 'https://labour.gov.in'
  },
  {
    title: 'Beti Bachao Beti Padhao',
    category: 'Government Schemes',
    description: 'A government initiative focused on the survival, protection and education of the girl child.',
    contactNumber: '',
    websiteLink: 'https://wcd.gov.in'
  },
  {
    title: 'Sukanya Samriddhi Yojana',
    category: 'Government Schemes',
    description: 'A government-backed savings scheme for eligible girl children. Check India Post for current account rules and interest rates.',
    contactNumber: '',
    websiteLink: 'https://www.indiapost.gov.in'
  },
  {
    title: 'Women Helpline (181)',
    category: 'Helplines',
    description: 'A helpline intended to connect women affected by violence with emergency and support services. Availability may vary by location.',
    contactNumber: '181',
    websiteLink: 'https://wcd.gov.in'
  },
  {
    title: 'Emergency Response Support System (112)',
    category: 'Helplines',
    description: 'India’s national emergency response number. Use it when immediate emergency assistance is needed.',
    contactNumber: '112',
    websiteLink: 'https://112.gov.in'
  },
  {
    title: 'National Commission for Women (NCW)',
    category: 'Support Organizations',
    description: 'A statutory body that addresses issues relating to women’s rights and can receive complaints.',
    contactNumber: '',
    websiteLink: 'https://ncw.nic.in'
  },
  {
    title: 'Self Employed Women’s Association (SEWA)',
    category: 'Support Organizations',
    description: 'An organization supporting women workers in the informal economy through collective representation and services.',
    contactNumber: '',
    websiteLink: 'https://www.sewa.org'
  },
  {
    title: 'National Legal Services Authority (NALSA)',
    category: 'Support Organizations',
    description: 'Provides information about legal aid and legal services for eligible people.',
    contactNumber: '15100',
    websiteLink: 'https://nalsa.gov.in'
  },
  {
    title: 'Mission Shakti',
    category: 'Government Schemes',
    description: 'A Government of India programme focused on women’s safety, security and empowerment.',
    contactNumber: '',
    websiteLink: 'https://wcd.gov.in'
  },
  {
    title: 'One Stop Centre Scheme',
    category: 'Support Organizations',
    description: 'Provides access to coordinated support services for women affected by violence, including information about medical, legal and counselling assistance.',
    contactNumber: '181',
    websiteLink: 'https://wcd.gov.in'
  },
  {
    title: 'National Cyber Crime Reporting Portal',
    category: 'Helplines',
    description: 'The official portal for reporting cybercrime, including online harassment and other cyber offences.',
    contactNumber: '1930',
    websiteLink: 'https://cybercrime.gov.in'
  },
  {
   title: 'National Commission for Women - Official Website',
    category: "Women's Rights",
    description: 'Provides information about the Commission, its activities and available complaint-related services.',
    contactNumber: '',
    websiteLink: 'https://ncw.nic.in'
  }
];

async function seed() {
  try {
    if (!process.env.MONGO_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
      throw new Error('MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
    let admin = await Admin.findOne({ email });

    if (!admin) {
      const admins = await Admin.find();

      if (admins.length === 1) {
        // Update the existing single admin account to match .env.
        admin = admins[0];
        admin.email = email;
        admin.password = process.env.ADMIN_PASSWORD;
        admin.name = process.env.ADMIN_NAME || admin.name || 'Admin';
        await admin.save();
        console.log('Existing admin account updated to match .env');
      } else if (admins.length === 0) {
        admin = await Admin.create({
          name: process.env.ADMIN_NAME || 'Admin',
          email,
          password: process.env.ADMIN_PASSWORD
        });
        console.log('Admin account created');
      } else {
        throw new Error(
          'Multiple admin accounts exist. Please check the Admin collection before changing accounts.'
        );
      }
    } else {
      // Save triggers the password-hashing hook in Admin.js.
      admin.password = process.env.ADMIN_PASSWORD;
      admin.name = process.env.ADMIN_NAME || admin.name || 'Admin';
      await admin.save();
      console.log('Admin account updated');
    }

    // Add new resources and update existing entries by title.
    const operations = resources.map(resource => ({
      updateOne: {
        filter: { title: resource.title },
        update: { $set: resource },
        upsert: true
      }
    }));

    const result = await Resource.bulkWrite(operations);

    console.log('Resources processed:', resources.length);
    console.log('New resources inserted:', result.upsertedCount);
    console.log('Existing resources updated:', result.modifiedCount);
    console.log('Seed completed successfully');
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();